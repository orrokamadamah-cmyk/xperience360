#!/bin/sh
# Vite needs a supported Node runtime before it can start its HTTPS server.
supports_vite() {
  node -e 'const [major, minor] = process.versions.node.split(".").map(Number);
    process.exit((major === 20 && minor >= 19) || (major === 22 && minor >= 12) || major > 22 ? 0 : 1)'
}

if ! supports_vite; then
  nvm_script="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
  if [ -s "$nvm_script" ]; then
    . "$nvm_script" --no-use
    nvm use --silent 22 >/dev/null 2>&1 || true
  fi
  if ! supports_vite; then
    echo "Xperience360 needs Node 22.12+ or 20.19.x. Current version: $(node -v)." >&2
    echo "With nvm, run: nvm install 22 && nvm use 22 && npm run https" >&2
    exit 1
  fi
fi
exec node scripts/https.mjs
