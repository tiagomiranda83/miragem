#!/bin/bash
# Carimba a versão nos endereços dos arquivos (para o cache não misturar versões) e envia.
# Uso: bash testes/publicar.sh "mensagem do commit"
set -e
cd "$(dirname "$0")/.."
node testes/tamanho.mjs
V=$(cat $(find js css vendor -type f | sort) | sed -E 's/\?v=[0-9a-f]{8}//g' | sha1sum | cut -c1-8)
find js -name '*.js' | xargs sed -i -E "s#(from '\.[^'?]*\.js)(\?v=[0-9a-f]+)?'#\1?v=$V'#g"
find js -name '*.js' | xargs sed -i -E "s#(import\('\.[^'?]*\.js)(\?v=[0-9a-f]+)?'#\1?v=$V'#g"
find js -name '*.js' | xargs sed -i -E "s#(new URL\('\./oficina\.js)(\?v=[0-9a-f]+)?'#\1?v=$V'#g"
sed -i -E "s#(href=\"css/estilo\.css|src=\"(vendor|js)/[^\"?]+\.js)(\?v=[0-9a-f]+)?\"#\1?v=$V\"#" index.html
sed -i -E "s#\.woff2(\?v=[0-9a-f]+)?'\)#.woff2?v=$V')#g" css/estilo.css
# o que o aparelho guarda para jogar sem internet
LISTA=$( (echo "'./'"; for f in $(find js css -type f | sort) $(find vendor -name '*.js' -o -name '*.woff2' | sort); do echo "'$f?v=$V'"; done; for f in icone.svg manifest.webmanifest $(find img -type f ! -name 'capa.jpg' | sort); do echo "'$f'"; done) | paste -sd, )
sed -i -E "s#^const V = .*#const V = '$V';#; s#^const LISTA = .*#const LISTA = [$LISTA];#" sw.js
[ -n "$SO_CARIMBO" ] && exit 0
git add -A
git commit -m "${1:?Diga o que mudou}"
[ -z "$SEM_ENVIO" ] && git push origin HEAD:main
