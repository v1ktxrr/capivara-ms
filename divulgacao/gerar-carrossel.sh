#!/bin/sh
# Gera o PDF do carrossel (LinkedIn) e um PNG por lâmina, a partir de carrossel/index.html.
# Precisa do Google Chrome e do PyMuPDF (pip install pymupdf) para os PNGs.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 \
  --allow-file-access-from-files --print-to-pdf="$PWD/carrossel-linkedin.pdf" "file://$PWD/carrossel/index.html" 2>/dev/null
mkdir -p carrossel/png
python3 - <<'EOF'
import fitz
doc = fitz.open("carrossel-linkedin.pdf")
assert doc.page_count == 7, f"esperava 7 lâminas, veio {doc.page_count}"
for i, p in enumerate(doc, 1):
    p.get_pixmap(dpi=96).save(f"carrossel/png/lamina-{i}.png")
print("ok:", doc.page_count, "lâminas,", round(doc[0].rect.width), "x", round(doc[0].rect.height), "pt")
EOF
