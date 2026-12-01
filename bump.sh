#!/bin/sh
# Raise the app version everywhere: sw.js cache, the version the page knows, and version.txt (open apps reload to it).
cd "$(dirname "$0")"
n=$(grep -o 'const VERSION = "v[0-9]*"' sw.js | grep -o '[0-9]*'); m=$((n+1))
sed -i "s/const VERSION = \"v$n\"/const VERSION = \"v$m\"/" sw.js
sed -i "s/const APP_VER=\"v$n\"/const APP_VER=\"v$m\"/" index.html
echo "v$m" > version.txt
echo "v$n -> v$m"
