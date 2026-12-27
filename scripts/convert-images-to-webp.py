from __future__ import annotations

import base64
import io
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"
ASSETS = ROOT / "assets"
ORIGINALS = ROOT / "originals"
ASSETS.mkdir(exist_ok=True)
ORIGINALS.mkdir(exist_ok=True)

html = HTML.read_text(encoding="utf-8")
pattern = re.compile(r"data:image/([^;]+);base64,([A-Za-z0-9+/=]+)")
seen: dict[str, dict[str, str]] = {}

for match in pattern.finditer(html):
    mime_ext = match.group(1).lower()
    encoded = match.group(2)
    if encoded in seen:
        continue
    raw = base64.b64decode(encoded)
    # Use the first surrounding context to assign a stable, human-readable filename.
    context = html[max(0, match.start() - 240): match.end() + 320]
    alt = re.search(r'alt="([^"]*)"', context)
    alt_text = alt.group(1) if alt else ""
    if "linear-gradient" in context and "url(" in context:
        name = "hero"
    elif "PACONS Construção civil" in context:
        name = "logo-header"
    elif "Cofragem de um pilar escorada" in alt_text:
        name = "obra-pilar"
    elif "Paredes de tijolo" in alt_text:
        name = "obra-alvenaria"
    elif "Tecto falso" in alt_text:
        name = "obra-tecto-falso"
    elif "Pintura decorativa" in alt_text:
        name = "obra-pintura"
    elif "Abertura de valas" in alt_text:
        name = "obra-valas"
    elif "Execução de fundação" in alt_text:
        name = "obra-fundacao"
    elif "Revestimento de fachada" in alt_text:
        name = "obra-fachada"
    elif "Corte técnico de madeira" in alt_text:
        name = "obra-madeira"
    elif "Estrutura em betão" in alt_text:
        name = "obra-betao"
    elif "Equipa PACONS" in alt_text:
        name = "obra-equipa"
    elif "Envolvente pavimentada" in alt_text:
        name = "obra-envolvente"
    elif "Alvenaria de blocos" in alt_text:
        name = "obra-blocos"
    elif mime_ext == "png":
        name = "qr-code"
    else:
        name = f"imagem-{len(seen)+1}"
    ext = "png" if mime_ext == "png" else "jpg"
    original = ORIGINALS / f"{name}.{ext}"
    original.write_bytes(raw)
    info = {"name": name, "ext": ext, "encoded": encoded, "raw": raw, "mime": mime_ext}
    if mime_ext in {"jpeg", "jpg"}:
        im = Image.open(io.BytesIO(raw))
        # Keep dimensions, aspect ratio, colours and alpha semantics; only re-encode.
        if im.mode not in {"RGB", "RGBA"}:
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        out = ASSETS / f"{name}.webp"
        im.save(out, "WEBP", quality=90, method=6)
        info["replacement"] = f"assets/{name}.webp"
    else:
        # Explicitly preserve the QR Code PNG and leave its inline reference unchanged.
        info["replacement"] = None
    seen[encoded] = info

# Replace every repeated JPEG data URI once the unique output is known.
def replace(match: re.Match[str]) -> str:
    item = seen[match.group(2)]
    return item["replacement"] or match.group(0)

updated = pattern.sub(replace, html)
HTML.write_text(updated, encoding="utf-8")

print(f"unique images: {len(seen)}")
for item in seen.values():
    print(item["name"], item["ext"], "->", item["replacement"] or "preserved inline")
