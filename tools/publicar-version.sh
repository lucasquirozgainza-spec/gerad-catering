#!/bin/sh
# Marca una versión nueva antes de publicar: la escribe en portal.html (meta y ?v= de cada archivo),
# en los ?v= de la web pública y en version.json, que es lo que consulta el portal para actualizarse solo.
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
sed -i -E "s#\?v=[0-9]+#?v=$V#g" portal.html
sed -i -E "s#(<meta name=\"gerad-version\" content=\")[0-9]+#\1$V#" portal.html
sed -i -E "s#(web\.css|tokens\.css|sitio\.js)\?v=[0-9]+#\1?v=$V#g" index.html
# Los logos que pide el código usan la misma versión (así se aprovecha lo que ya se precargó)
sed -i -E "s#(assets/logo[a-z-]*\.(png|webp))\?v=[0-9]+#\1?v=$V#g" script.js
# El trabajador de la app guarda los archivos de esta versión y borra los de la anterior
sed -i -E "s#^const V = '[0-9]+';#const V = '$V';#" sw.js
printf '{ "v": "%s" }\n' "$V" > version.json
echo "Versión $V"
