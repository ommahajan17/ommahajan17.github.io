#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then
  echo "Starting Om Mahajan Portfolio at http://localhost:5173"
  python3 -m http.server 5173 --bind 127.0.0.1
elif command -v python >/dev/null 2>&1; then
  echo "Starting Om Mahajan Portfolio at http://localhost:5173"
  python -m http.server 5173 --bind 127.0.0.1
else
  echo "Python 3 was not found. Install Python or use a static file server."
  exit 1
fi
