#!/usr/bin/env bash
# Monta fonte/a/ com as imagens e fontes que pecas.html usa.
# Uso: ./montar-assets.sh [caminho do feira-viva] [caminho do LerBrincando]
# Padrão: este repositório e o LerBrincando ao lado dele.
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
FV="${1:-$(cd "$AQUI/../../../../.." && pwd)}"
LB="${2:-$FV/../LerBrincando}"
[ -d "$LB" ] || LB="$FV/../lerbrincando"
A="$AQUI/a"; mkdir -p "$A/lili" "$A/mundos" "$A/cap"
cp "$FV"/docs/marketing/instagram/bentevi-apps/fonte/assets/fontes/* "$A/"
cp "$FV"/docs/marketing/instagram/bentevi-apps/fonte/assets/pousado-limpo.png "$A/"
cp "$FV"/docs/marketing/instagram/fonte/selo-google-play-pt.png "$A/selo.png"
cp "$FV"/docs/loja-play/quitanda-zen/icone-512.png "$A/qz-icone.png"
cp -r "$FV"/versao-b-quitanda-zen/itens "$FV"/versao-b-quitanda-zen/personagens "$FV"/versao-b-quitanda-zen/mercados "$A/"
cp "$FV"/docs/loja-play/quitanda-zen/pt-BR/capturas/*.png "$A/cap/"
cp "$LB"/icones/icone-512.png "$A/lb-icone.png"
cp "$LB"/figuras/lili/* "$A/lili/"
cp "$LB"/figuras/mundos/* "$A/mundos/"
cp "$LB"/loja/capturas/celular-*.png "$A/cap/"
echo "Pronto: $A"
