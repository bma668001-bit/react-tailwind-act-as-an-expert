#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/ma-bin-portfolio/current"
SHARED_DIR="/var/www/ma-bin-portfolio/shared"

cd "$APP_DIR"

if [ ! -f ".env.production" ]; then
  cp .env.example .env.production
  echo "Created .env.production. Please edit it before production launch."
fi

mkdir -p "$SHARED_DIR" /var/www/ma-bin-portfolio/logs
if [ ! -f "$SHARED_DIR/admin-items.json" ]; then
  echo '{"items":[]}' > "$SHARED_DIR/admin-items.json"
fi

if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

npm run build
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

echo "Deployment finished. App is running on 127.0.0.1:3000 behind Nginx."
