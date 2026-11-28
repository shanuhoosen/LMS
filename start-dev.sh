#!/usr/bin/env bash
# macOS/Linux equivalent of start-dev.bat: picks a free port from 4329 upwards.
set -e
cd "$(dirname "$0")"
PORT=4329
while (exec 3<>/dev/tcp/127.0.0.1/$PORT) 2>/dev/null; do echo "Port $PORT in use, trying next"; PORT=$((PORT+1)); done
[ -f .env ] || cp .env.example .env
[ -d node_modules ] || npm install
npx prisma db push >/dev/null && npx tsx prisma/seed.ts
export APP_URL="http://localhost:$PORT"
echo "Acumen Academy → http://localhost:$PORT"
exec npx next dev -p "$PORT"
