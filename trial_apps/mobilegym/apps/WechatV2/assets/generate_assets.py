"""
微信 V2 — 素材生成脚本
使用 GPT Image 2 API 批量生成头像和朋友圈图片。
运行：python generate_assets.py
"""

import base64
import time
from pathlib import Path
from openai import OpenAI

client = OpenAI(
    base_url="https://tokenhub.sensetime.com/v1",
    api_key="sk-vIX3RnrQ8A5xxbaoXiqYLRNHsmR9oumfanWparEnkfohDk4Q"
)

AVATARS_DIR = Path(__file__).parent / "avatars"
MOMENTS_DIR = Path(__file__).parent / "moments"

# ─── 生成任务清单 ──────────────────────────────────────────────

AVATAR_TASKS = [
    {
        "filename": "xiaoming.jpg",
        "prompt": "Portrait photo of a young Chinese man in his mid-20s, casual style, friendly smile, wearing a simple T-shirt, soft indoor lighting, photorealistic, square format, close-up face shot",
    },
    {
        "filename": "boss.jpg",
        "prompt": "Portrait photo of a Chinese businessman in his 40s, professional look, wearing a suit, confident expression, office background slightly blurred, photorealistic, square format",
    },
    {
        "filename": "zhangwei.jpg",
        "prompt": "Portrait photo of a young Chinese man in his late 20s, sporty and energetic, wearing a basketball jersey, wide smile, photorealistic, square format",
    },
    {
        "filename": "wangfang.jpg",
        "prompt": "Portrait photo of a young Chinese woman in her mid-20s, cheerful and bubbly expression, casual modern outfit, slight makeup, natural lighting, photorealistic, square format",
    },
    {
        "filename": "lina.jpg",
        "prompt": "Portrait photo of a young Chinese woman in her late 20s, athletic and healthy looking, workout clothes, energetic smile, gym background, photorealistic, square format",
    },
    {
        "filename": "zhaomin.jpg",
        "prompt": "Portrait photo of a young Chinese woman in her late 20s, creative designer aesthetic, stylish glasses, artistic casual outfit, calm and thoughtful expression, photorealistic, square format",
    },
    {
        "filename": "chenjing.jpg",
        "prompt": "Portrait photo of a young Chinese woman in her late 20s, professional and ambitious, business casual attire, modern office environment, photorealistic, square format",
    },
    {
        "filename": "yangjie.jpg",
        "prompt": "Portrait photo of a young Chinese man in his late 20s, programmer/tech worker look, wearing hoodie, casual relaxed, slight smirk, home office background, photorealistic, square format",
    },
]

MOMENT_TASKS = [
    {
        "filename": "hotpot_1.jpg",
        "prompt": "Close-up photo of authentic Sichuan Chinese hot pot, red spicy broth bubbling, various ingredients like sliced meat, vegetables and tofu visible, steam rising, vibrant food photography, appetizing, warm lighting",
        "size": "1024x1024",
    },
    {
        "filename": "hotpot_2.jpg",
        "prompt": "Overhead shot of a Chinese hot pot restaurant table, full spread with multiple dishes of raw ingredients around the pot, chopsticks, dipping sauces, authentic Chinese dining atmosphere",
        "size": "1024x1024",
    },
    {
        "filename": "hotpot_3.jpg",
        "prompt": "Cooked ingredients in Sichuan hot pot, glistening spicy broth, tripe and beef slices, mala flavor, vibrant red color, food photography style",
        "size": "1024x1024",
    },
    {
        "filename": "sunset_hangzhou_1.jpg",
        "prompt": "Beautiful golden sunset over West Lake in Hangzhou China, silhouettes of willow trees, reflections on calm water, warm orange and pink sky, serene and breathtaking landscape photography",
        "size": "1024x1536",
    },
    {
        "filename": "sunset_hangzhou_2.jpg",
        "prompt": "Sunset sky over Hangzhou China with dramatic orange clouds, traditional Chinese pagoda silhouette in distance, golden hour photography, cinematic quality",
        "size": "1024x1536",
    },
    {
        "filename": "cake_1.jpg",
        "prompt": "Freshly baked chiffon cake on a wooden plate, light and fluffy texture, slightly golden top, homemade feel, warm natural lighting, food photography",
        "size": "1024x1024",
    },
    {
        "filename": "cake_2.jpg",
        "prompt": "Slice of homemade chiffon cake showing soft spongy interior, on a white ceramic plate with a fork, cozy kitchen background, warm tones",
        "size": "1024x1024",
    },
    {
        "filename": "guangzhou_dimsum_1.jpg",
        "prompt": "Cantonese dim sum spread on a round table: har gow shrimp dumplings in bamboo steamer, cheung fun rice noodle rolls, turnip cake, traditional Guangzhou yum cha setting",
        "size": "1024x1024",
    },
    {
        "filename": "guangzhou_dimsum_2.jpg",
        "prompt": "Close-up of har gow shrimp dumplings in bamboo steamer, translucent wrapper showing pink shrimp inside, authentic Cantonese dim sum, food photography",
        "size": "1024x1024",
    },
    {
        "filename": "guangzhou_dimsum_3.jpg",
        "prompt": "Various Cantonese dim sum dishes on a table: siu mai, custard buns, egg tarts, cheung fun, traditional Chinese teahouse atmosphere",
        "size": "1024x1024",
    },
    {
        "filename": "guangzhou_dimsum_4.jpg",
        "prompt": "Chinese egg tarts (dan tat) fresh from oven, golden flaky pastry shells with smooth custard filling, Hong Kong bakery style",
        "size": "1024x1024",
    },
]

# ─── 生成函数 ──────────────────────────────────────────────────

def generate_image(prompt: str, output_path: Path, size: str = "1024x1024", max_retries: int = 5) -> bool:
    print(f"  Generating: {output_path.name} ...")
    import re
    import urllib.request

    for attempt in range(max_retries):
        try:
            result = client.images.generate(
                model="gpt-image-2",
                prompt=prompt,
                n=1,
                size=size,
                timeout=120,
            )
            item = result.data[0]
            if hasattr(item, 'b64_json') and item.b64_json:
                image_bytes = base64.b64decode(item.b64_json)
            elif hasattr(item, 'url') and item.url:
                with urllib.request.urlopen(item.url, timeout=60) as resp:
                    image_bytes = resp.read()
            else:
                print("  FAIL: no image data returned")
                return False
            output_path.write_bytes(image_bytes)
            print(f"  OK: {output_path.name} ({len(image_bytes) // 1024} KB)")
            return True
        except Exception as e:
            err = str(e)
            if "429" in err or "RateLimit" in err:
                wait = 10 + attempt * 5
                m = re.search(r"retry after (\d+)", err, re.I)
                if m:
                    wait = int(m.group(1)) + 2
                print(f"  Rate limited, retry in {wait}s ({attempt + 1}/{max_retries})")
                time.sleep(wait)
                continue
            print(f"  FAIL: {e}")
            return False
    print(f"  FAIL: max retries exceeded for {output_path.name}")
    return False

# ─── 主流程 ───────────────────────────────────────────────────

def main():
    print("=== WechatV2 Asset Generation ===\n")

    print(f"[1/2] Avatars ({len(AVATAR_TASKS)} images)")
    for task in AVATAR_TASKS:
        out = AVATARS_DIR / task["filename"]
        if out.exists():
            print(f"  Skip (exists): {task['filename']}")
            continue
        generate_image(task["prompt"], out, size="1024x1024")
        time.sleep(8)

    print(f"\n[2/2] Moment photos ({len(MOMENT_TASKS)} images)")
    for task in MOMENT_TASKS:
        out = MOMENTS_DIR / task["filename"]
        if out.exists():
            print(f"  Skip (exists): {task['filename']}")
            continue
        generate_image(task["prompt"], out, size=task.get("size", "1024x1024"))
        time.sleep(8)

    avatar_count = len(list(AVATARS_DIR.glob("*.jpg")))
    moment_count = len(list(MOMENTS_DIR.glob("*.jpg")))
    print(f"\nDone! Avatars: {avatar_count}, Moment photos: {moment_count}")
    print("Next: run update_defaults.py to update image paths in defaults.json")

if __name__ == "__main__":
    main()
