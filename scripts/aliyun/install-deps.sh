#!/usr/bin/env bash
set -euo pipefail

if command -v apt >/dev/null 2>&1; then
  sudo apt update
  sudo apt install -y nginx curl git rsync
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt install -y nodejs
elif command -v yum >/dev/null 2>&1; then
  sudo yum install -y nginx curl git rsync
  curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
  sudo yum install -y nodejs
else
  echo "Unsupported Linux distribution. Install Node.js 20, Nginx, Git, and rsync manually."
  exit 1
fi

sudo npm install -g pm2
sudo mkdir -p /var/www/ma-bin-portfolio/{current,shared,logs}
sudo chown -R "$USER:$USER" /var/www/ma-bin-portfolio

echo "Aliyun ECS dependencies are ready."
