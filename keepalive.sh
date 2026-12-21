#!/bin/bash
# Jaga bot tetap nyala: kalau crash/berhenti, nyalakan lagi otomatis.
cd "$(dirname "$0")"
while true; do
  git pull
  npm install --no-audit --no-fund
  NODE_OPTIONS="--require ./pairing-fix.js" node index.js
  echo "Bot berhenti, nyalakan lagi dalam 5 detik..."
  sleep 5
done
