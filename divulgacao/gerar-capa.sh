#!/bin/sh
# Gera capa-projeto.png (1200×627), a arte da mídia do projeto no LinkedIn.
set -e
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1200,627 --virtual-time-budget=8000 --allow-file-access-from-files \
  --screenshot="$PWD/capa-projeto.png" "file://$PWD/capa-projeto/index.html" 2>/dev/null
sips -g pixelWidth -g pixelHeight capa-projeto.png | grep pixel
