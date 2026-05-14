#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://127.0.0.1:3000}"
TOKEN="${ADMIN_TOKEN:-}"

echo "Checking website..."
curl -I "$BASE_URL"

echo
echo "Checking admin status..."
if [ -n "$TOKEN" ]; then
  curl -H "Authorization: Bearer $TOKEN" "$BASE_URL/api/admin/status"
else
  curl "$BASE_URL/api/admin/status"
fi

echo
