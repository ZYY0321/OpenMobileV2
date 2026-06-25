"""
合照风格化 — GPT Image 2
用法: python tools/style_edit_photo.py
"""

import base64
import re
import time
import urllib.request
from pathlib import Path

from openai import OpenAI

SOURCE = Path(r"C:\zhangyingying\桌面\合照.jpg")
OUT_DIR = Path(__file__).resolve().parent.parent / "outputs" / "style-edit"
OUT_DIR.mkdir(parents=True, exist_ok=True)

client = OpenAI(
    base_url="https://tokenhub.sensetime.com/v1",
    api_key="sk-vIX3RnrQ8A5xxbaoXiqYLRNHsmR9oumfanWparEnkfohDk4Q",
)

# 原图关键信息，帮助模型保持构图
SCENE = (
    "Mirror selfie of two young people in a bathroom. "
    "Foreground person: short dark hair, brown ribbed tank top, black cord necklace with pendant, calm expression. "
    "Background person: long dark hair, cream lace long-sleeve top, holding a phone for mirror selfie, hand resting on the other's head. "
    "Intimate couple pose, warm indoor lighting, white tiled wall background."
)

STYLES = [
    {
        "id": "01_ghibli",
        "name": "吉卜力 / 宫崎骏风",
        "prompt": (
            f"{SCENE} "
            "Studio Ghibli style illustration, warm hand-painted textures, soft natural lighting, "
            "muted earthy colors, delicate background blur, nostalgic cozy atmosphere, anime film aesthetic."
        ),
    },
    {
        "id": "02_korean_semi_real",
        "name": "韩系厚涂半写实",
        "prompt": (
            f"{SCENE} "
            "Korean webtoon semi-realistic painting style, soft thick-paint rendering, warm cinematic lighting, "
            "delicate skin tones, detailed hair strands, dreamy soft focus background, intimate couple portrait, "
            "high-quality digital illustration."
        ),
    },
    {
        "id": "03_korean_premium",
        "name": "韩系高级精致版（主推）",
        "prompt": (
            f"{SCENE} "
            "Semi-realistic Korean illustration style, intimate couple portrait. "
            "Soft thick-paint digital rendering, cinematic side lighting with warm golden tones, "
            "delicate skin shading, individually detailed hair strands catching light. "
            "Muted sophisticated color palette — warm browns, cream, soft shadow. "
            "One person in a brown ribbed tank top with a pendant necklace, calm refined expression; "
            "another behind taking a mirror selfie. Shallow depth of field, soft blurred background, "
            "editorial magazine quality, elegant and understated mood. High detail, professional digital painting."
        ),
    },
    {
        "id": "04_editorial",
        "name": "时尚大片 editorial",
        "prompt": (
            f"{SCENE} "
            "High-end editorial illustration, semi-realistic painterly style. "
            "Moody cinematic lighting, refined muted tones, soft matte finish. "
            "Couple in an intimate candid pose, sophisticated and minimal, fashion magazine aesthetic. "
            "Detailed fabric texture on the brown knit tank top, subtle rim light on hair, "
            "clean elegant composition, premium digital art quality."
        ),
    },
    {
        "id": "05_vintage_film",
        "name": "复古胶片插画",
        "prompt": (
            f"{SCENE} "
            "Vintage film-grain illustration, warm faded tones, soft grain texture, retro 90s aesthetic, "
            "nostalgic couple portrait, gentle analog color palette, hand-drawn lines with painterly fill."
        ),
    },
    {
        "id": "06_minimal_line",
        "name": "极简线稿 + 单色块",
        "prompt": (
            f"{SCENE} "
            "Minimalist line art portrait, single continuous clean lines, one warm accent color, "
            "elegant negative space, modern editorial illustration style, intimate couple pose, "
            "sophisticated and simple."
        ),
    },
]


def save_image_bytes(image_bytes: bytes, output_path: Path) -> None:
    output_path.write_bytes(image_bytes)
    print(f"  saved: {output_path} ({len(image_bytes) // 1024} KB)")


def extract_image_bytes(item) -> bytes | None:
    if getattr(item, "b64_json", None):
        return base64.b64decode(item.b64_json)
    if getattr(item, "url", None):
        with urllib.request.urlopen(item.url, timeout=120) as resp:
            return resp.read()
    return None


def try_edit(prompt: str, output_path: Path) -> bool:
    try:
        with SOURCE.open("rb") as f:
            result = client.images.edit(
                model="gpt-image-2",
                image=f,
                prompt=prompt,
                n=1,
                size="1024x1536",
                timeout=180,
            )
        image_bytes = extract_image_bytes(result.data[0])
        if not image_bytes:
            return False
        save_image_bytes(image_bytes, output_path)
        return True
    except Exception as e:
        print(f"  edit failed: {e}")
        return False


def try_generate(prompt: str, output_path: Path, max_retries: int = 4) -> bool:
    for attempt in range(max_retries):
        try:
            result = client.images.generate(
                model="gpt-image-2",
                prompt=prompt,
                n=1,
                size="1024x1536",
                timeout=180,
            )
            image_bytes = extract_image_bytes(result.data[0])
            if not image_bytes:
                print("  generate failed: no image data")
                return False
            save_image_bytes(image_bytes, output_path)
            return True
        except Exception as e:
            err = str(e)
            if "429" in err or "RateLimit" in err:
                wait = 10 + attempt * 5
                m = re.search(r"retry after (\d+)", err, re.I)
                if m:
                    wait = int(m.group(1)) + 2
                print(f"  rate limited, wait {wait}s ...")
                time.sleep(wait)
                continue
            print(f"  generate failed: {e}")
            return False
    return False


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(f"source not found: {SOURCE}")

    print(f"source: {SOURCE}")
    print(f"output: {OUT_DIR}\n")

    mode = "edit"
    probe = OUT_DIR / "_probe_edit.png"
    if not try_edit(STYLES[2]["prompt"], probe):
        print("\nimages.edit not available, fallback to images.generate\n")
        mode = "generate"
    else:
        probe.unlink(missing_ok=True)
        print("images.edit works\n")

    ok = 0
    for style in STYLES:
        print(f"[{style['id']}] {style['name']}")
        out = OUT_DIR / f"{style['id']}.png"
        success = try_edit(style["prompt"], out) if mode == "edit" else try_generate(style["prompt"], out)
        if success:
            ok += 1
        time.sleep(3)

    print(f"\ndone: {ok}/{len(STYLES)} saved to {OUT_DIR}")


if __name__ == "__main__":
    main()
