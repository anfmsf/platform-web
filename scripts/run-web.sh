#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -d node_modules ]]; then
  echo "[run-web] Installing dependencies..."
  npm install
fi

echo "[run-web] Starting Vite dev server on http://localhost:3000"
exec npm run dev -- --host 0.0.0.0 --port 3000
