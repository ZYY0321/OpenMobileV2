"""
合照风格化 v2 — 更非写实、更有风格差异
并发运行，跳过已生成文件

用法:
  python tools/style_edit_photo_v2.py
  python tools/style_edit_photo_v2.py --workers 6
"""

from __future__ import annotations

import argparse
import base64
import re
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from openai import OpenAI

SOURCE = Path(r"C:\zhangyingying\桌面\合照.jpg")
OUT_DIR = Path(__file__).resolve().parent.parent / "outputs" / "style-edit" / "v2"
OUT_DIR.mkdir(parents=True, exist_ok=True)

API_BASE = "https://tokenhub.sensetime.com/v1"
API_KEY = "sk-vIX3RnrQ8A5xxbaoXiqYLRNHsmR9oumfanWparEnkfohDk4Q"

SCENE = (
    "Mirror selfie of two young East Asian people in a bathroom. "
    "Foreground: short dark hair, brown ribbed tank top, black cord necklace with pendant. "
    "Background: long dark hair, cream lace long-sleeve top, holding phone for mirror selfie, "
    "hand resting gently on the other's head. Intimate tender moment."
)

# 明确禁止写实/滤镜感
ANTI_REAL = (
    "NOT a photograph, NOT photorealistic, NOT a photo filter, NOT semi-realistic, "
    "NOT cinematic photography, no camera lens effects, no skin pores, no HDR, "
    "clearly hand-made illustration art."
)

# 修表情：线稿/扁平类专用
FACE_GOOD = (
    "Soft gentle expressions, warm affectionate eyes, subtle relaxed smile, "
    "charming stylized facial features, beautiful simplified faces, "
    "no droopy eyes, no ugly distortion, no uncanny valley."
)

STYLES = [
    {
        "id": "01_ink_watercolor",
        "name": "水墨水彩速写（Higgsfield风）",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Loose ink outline with transparent watercolor wash on cold-press paper, "
            "wet-on-wet color bleeding, visible paper texture, sketchbook aesthetic, "
            "soft muted sage green and warm brown palette, loose expressive brushstrokes, "
            "Instagram romantic illustration style, dreamy emotional atmosphere. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "02_gouache_storybook",
        "name": "水粉童书插画",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Gouache picture book illustration on textured paper, matte opaque paint, "
            "rounded soft shapes, warm muted pastel palette, gentle cel shading, "
            "mid-century children's book aesthetic, cozy nostalgic mood, visible paint strokes. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "03_flat_poster",
        "name": "扁平海报插画（改良线稿）",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Flat graphic poster illustration, clean bold outlines, 3-color palette "
            "(warm brown, cream, terracotta), no gradients, no shadows, no textures, "
            "modern editorial poster design, elegant negative space, 2D vector art look. "
            f"{FACE_GOOD} Beautiful stylized portrait proportions."
        ),
    },
    {
        "id": "04_risograph",
        "name": "Riso 孔版印刷风",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Risograph print illustration, limited 3-color palette (brown, cream, dusty pink), "
            "visible print grain and misregistration, indie zine aesthetic, "
            "bold graphic shapes, retro print texture, artistic not photographic. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "05_colored_pencil",
        "name": "彩铅手绘",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Colored pencil drawing on warm toned paper, visible pencil strokes and hatching, "
            "soft layered shading, hand-drawn sketch quality, intimate diary illustration, "
            "warm brown and cream tones, artistic sketch not photo. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "06_mid_century_poster",
        "name": "中古旅行海报（Matisse风）",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Mid-century modern travel poster illustration, Matisse-inspired flat cutout shapes, "
            "bold simplified forms, limited warm palette, decorative composition, "
            "screen print poster aesthetic, elegant and graphic, zero realism. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "07_clay_stopmotion",
        "name": "黏土定格动画风",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Claymation stop-motion character style, soft sculpted clay figures, "
            "rounded forms, warm studio lighting, handmade tactile texture, "
            "Wallace and Gromit meets indie animation, cute charming NOT creepy. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "08_ligne_claire",
        "name": "清线漫画（Tintin风）",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Ligne claire comic book illustration, clean uniform black outlines, "
            "flat solid color fills, European comic aesthetic, clear readable composition, "
            "Hergé Tintin style, charming adventure comic art. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "09_paper_cut",
        "name": "剪纸层叠拼贴",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Paper cut collage illustration, layered paper shapes with subtle drop shadows, "
            "craft handmade aesthetic, warm earth tone paper textures, "
            "whimsical romantic mood, artistic craft not photo. "
            f"{FACE_GOOD}"
        ),
    },
    {
        "id": "10_anime_cel",
        "name": "赛璐璐动画（非厚涂）",
        "prompt": (
            f"{SCENE} {ANTI_REAL} "
            "Classic anime cel animation style, flat color fills with hard cel shading, "
            "clean anime linework, soft pastel background, slice-of-life anime aesthetic, "
            "NOT 3D, NOT semi-realistic painting, 2D animated film still look. "
            f"{FACE_GOOD} Expressive anime eyes, warm gentle mood."
        ),
    },
]


def make_client() -> OpenAI:
    return OpenAI(base_url=API_BASE, api_key=API_KEY)


def extract_image_bytes(item) -> bytes | None:
    if getattr(item, "b64_json", None):
        return base64.b64decode(item.b64_json)
    if getattr(item, "url", None):
        with urllib.request.urlopen(item.url, timeout=120) as resp:
            return resp.read()
    return None


def generate_one(style: dict, use_edit: bool, max_retries: int = 5) -> tuple[str, bool, str]:
    style_id = style["id"]
    out = OUT_DIR / f"{style_id}.png"
    if out.exists() and out.stat().st_size > 50_000:
        return style_id, True, "skipped (exists)"

    client = make_client()
    prompt = style["prompt"]

    for attempt in range(max_retries):
        try:
            if use_edit:
                with SOURCE.open("rb") as f:
                    result = client.images.edit(
                        model="gpt-image-2",
                        image=f,
                        prompt=prompt,
                        n=1,
                        size="1024x1536",
                        timeout=180,
                    )
            else:
                result = client.images.generate(
                    model="gpt-image-2",
                    prompt=prompt,
                    n=1,
                    size="1024x1536",
                    timeout=180,
                )

            image_bytes = extract_image_bytes(result.data[0])
            if not image_bytes:
                return style_id, False, "no image data"

            out.write_bytes(image_bytes)
            kb = len(image_bytes) // 1024
            return style_id, True, f"ok ({kb} KB)"

        except Exception as e:
            err = str(e)
            if "429" in err or "RateLimit" in err:
                wait = 8 + attempt * 4
                m = re.search(r"retry after (\d+)", err, re.I)
                if m:
                    wait = int(m.group(1)) + 2
                time.sleep(wait)
                continue
            return style_id, False, err[:120]

    return style_id, False, "max retries exceeded"


def detect_mode() -> bool:
    """Return True if images.edit works."""
    probe = OUT_DIR / "_probe.png"
    style = STYLES[0]
    ok, msg = generate_one(style, use_edit=True)
    if ok and msg != "skipped (exists)":
        probe.unlink(missing_ok=True)
        return True
    if probe.exists():
        probe.unlink(missing_ok=True)
    return False


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=4, help="concurrent workers (default 4)")
    args = parser.parse_args()

    if not SOURCE.exists():
        raise FileNotFoundError(f"source not found: {SOURCE}")

    print(f"source : {SOURCE}")
    print(f"output : {OUT_DIR}")
    print(f"styles : {len(STYLES)}")
    print(f"workers: {args.workers}\n")

    # quick probe for edit support
    print("probing images.edit ...")
    use_edit = False
    try:
        client = make_client()
        with SOURCE.open("rb") as f:
            client.images.edit(
                model="gpt-image-2",
                image=f,
                prompt=STYLES[0]["prompt"][:200],
                n=1,
                size="1024x1536",
                timeout=60,
            )
        use_edit = True
        print("mode   : images.edit (image-to-image)\n")
    except Exception as e:
        print(f"mode   : images.generate (edit unavailable: {str(e)[:80]})\n")

    ok = 0
    fail = 0
    skip = 0

    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = {
            pool.submit(generate_one, style, use_edit): style
            for style in STYLES
        }
        for fut in as_completed(futures):
            style = futures[fut]
            style_id, success, msg = fut.result()
            label = style["name"]
            if success:
                if msg.startswith("skipped"):
                    skip += 1
                    print(f"  SKIP  [{style_id}] {label}")
                else:
                    ok += 1
                    print(f"  OK    [{style_id}] {label} — {msg}")
            else:
                fail += 1
                print(f"  FAIL  [{style_id}] {label} — {msg}")

    print(f"\ndone: {ok} new, {skip} skipped, {fail} failed → {OUT_DIR}")


if __name__ == "__main__":
    main()
