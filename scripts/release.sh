#!/usr/bin/env bash
# Stamp a new version so every open copy of the app updates itself once.
# Usage: scripts/release.sh   (run from the repository root before committing)
set -e
V=$(date -u +%Y%m%d.%H%M%S)
sed -i "s/^const APP_VERSION = '.*';/const APP_VERSION = '$V';/" app.js
sed -i -E "s/(app\.js|app\.css|data\.js|data-pt\.js|data-es\.js|data-fr\.js|countries\.js|baby\.js|i18n\.js|i18n-pt\.js|i18n-es\.js)\?v=[^\"]*/\1?v=$V/g" index.html
printf '{ "version": "%s" }\n' "$V" > version.json
echo "Version $V"
