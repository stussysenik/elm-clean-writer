#!/bin/bash
set -e

echo "=== Clean Writer Repro Script ==="

echo "[1/4] Type checking..."
npx tsc --noEmit

echo "[2/4] Building..."
npm run build

echo "[3/4] Starting dev server..."
nohup npm run dev > /dev/null 2>&1 &
PID=$!
sleep 3

echo "[4/4] Smoke test..."
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3002)
kill $PID 2>/dev/null || true

if [ "$STATUS" = "200" ]; then
  echo "✓ All checks passed"
  exit 0
else
  echo "✗ Smoke test failed (HTTP $STATUS)"
  exit 1
fi
