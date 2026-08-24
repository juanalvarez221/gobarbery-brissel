"""Extract official GoBarbery logo (white line art) to transparent PNGs."""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SRC = Path(
    r"C:\Users\juani\.cursor\projects\c-Users-juani-Desktop-REPOSITORIOS-gobarbery-brissel"
    r"\assets\c__Users_juani_AppData_Roaming_Cursor_User_workspaceStorage_"
    r"713707c78213d8ff0f239da69ae6c8d6_images_image-9c3c7aff-81f4-4376-93c1-79bda1990ff2.png"
)
OUT_DIR = Path(
    r"C:\Users\juani\Desktop\REPOSITORIOS\gobarbery-brissel\apps\gobarbery\public\branding"
)


def to_square(rgba: Image.Image, pad_ratio: float = 0.12, target: int = 1024) -> Image.Image:
    bbox = rgba.getbbox()
    if not bbox:
        raise SystemExit("No logo content found")
    cropped = rgba.crop(bbox)
    cw, ch = cropped.size
    pad = int(max(cw, ch) * pad_ratio)
    side = max(cw, ch) + pad * 2
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(cropped, ((side - cw) // 2, (side - ch) // 2), cropped)
    return square.resize((target, target), Image.Resampling.LANCZOS)


def extract_light_mark(rgb: np.ndarray) -> Image.Image:
    lum = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    alpha = np.clip((lum - 16) / (255 - 16) * 255, 0, 255)
    alpha_img = Image.fromarray(alpha.astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=0.3)
    )
    alpha = np.asarray(alpha_img).astype(np.float32)
    alpha = np.where(lum > 205, 255, alpha)
    alpha = np.where(lum < 20, 0, alpha)

    out = np.zeros((rgb.shape[0], rgb.shape[1], 4), dtype=np.uint8)
    out[:, :, 0] = 250
    out[:, :, 1] = 250
    out[:, :, 2] = 252
    out[:, :, 3] = alpha.astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def extract_dark_mark(light: Image.Image) -> Image.Image:
    arr = np.asarray(light).copy()
    out = np.zeros_like(arr)
    out[:, :, 0] = 8
    out[:, :, 1] = 8
    out[:, :, 2] = 10
    out[:, :, 3] = arr[:, :, 3]
    return Image.fromarray(out, "RGBA")


def main() -> None:
    src = Image.open(SRC).convert("RGB")
    rgb = np.asarray(src).astype(np.float32)
    light = to_square(extract_light_mark(rgb), pad_ratio=0.13, target=1024)
    dark = extract_dark_mark(light)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    exports = {
        "logo-gobarbery.png": (light, 1024),
        "logo-full.png": (light, 1024),
        "logo-mark-hero.png": (light, 512),
        "logo-mark-silver.png": (light, 256),
        "logo-mark-black.png": (dark, 256),
        "logo-gobarbery-on-light.png": (dark, 1024),
    }
    for name, (asset, size) in exports.items():
        asset.resize((size, size), Image.Resampling.LANCZOS).save(
            OUT_DIR / name, "PNG", optimize=True
        )
        print("saved", name, size)

    qa = np.asarray(light)
    print(
        "corners",
        int(qa[0, 0, 3]),
        "opaque%",
        round(100 * (qa[:, :, 3] > 200).mean(), 2),
    )


if __name__ == "__main__":
    main()
