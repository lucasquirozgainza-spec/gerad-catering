#!/bin/sh
# Marca una versión nueva antes de publicar: la escribe en portal.html (meta y ?v= de cada archivo),
# en los ?v= de la web pública y en version.json, que es lo que consulta el portal para actualizarse solo.
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
sed -i -E "s#\?v=[0-9]+#?v=$V#g" portal.html
sed -i -E "s#(<meta name=\"gerad-version\" content=\")[0-9]+#\1$V#" portal.html
sed -i -E "s#(web\.css|tokens\.css|sitio\.js)\?v=[0-9]+#\1?v=$V#g" index.html
printf '{ "v": "%s" }\n' "$V" > version.json
echo "Versión $V"
