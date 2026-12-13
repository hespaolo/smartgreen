#!/usr/bin/env bash
# Espone il sito su un quick tunnel Cloudflare, in modalita' anteprima.
#
# I quick tunnel scadono lato server senza preavviso: il processo resta vivo e
# ritenta all'infinito contro un tunnel che non esiste piu' ("Unauthorized:
# Tunnel not found"), quindi sembra acceso mentre il link e' gia' morto.
# Questo script riparte pulito e rifa' tutto il giro, URL nuovo compreso.
#
#   ./scripts/tunnel.sh           avvia o riavvia
#   ./scripts/tunnel.sh --stop    spegne tunnel e server e torna in produzione
set -euo pipefail
cd "$(dirname "$0")/.."
PORT=3000

stop_all() {
  pkill -f "cloudflared tunnel" 2>/dev/null || true
  lsof -ti tcp:$PORT 2>/dev/null | xargs -r kill -9 2>/dev/null || true
}

if [[ "${1:-}" == "--stop" ]]; then
  stop_all
  rm -f .env.local
  echo "Tunnel e server fermi. .env.local rimosso: configurazione di produzione ripristinata."
  exit 0
fi

echo "==> fermo quello che gira"
stop_all
sleep 1

echo "==> avvio il tunnel"
rm -f /tmp/cf.log
nohup cloudflared tunnel --url "http://localhost:$PORT" --no-autoupdate > /tmp/cf.log 2>&1 &

URL=""
for _ in $(seq 1 40); do
  URL=$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' /tmp/cf.log 2>/dev/null | head -1 || true)
  [[ -n "$URL" ]] && break
  sleep 1
done
if [[ -z "$URL" ]]; then
  echo "Nessun URL assegnato dopo 40s. Ultime righe del log:" >&2
  tail -8 /tmp/cf.log >&2
  exit 1
fi
echo "    $URL"

echo "==> ricostruisco in modalita' anteprima"
cat > .env.local <<EOF
# Anteprima su tunnel. Cancellare per tornare alla configurazione di produzione.
NEXT_PUBLIC_SITE_URL=$URL
NEXT_PUBLIC_PREVIEW=1
EOF
npx next build > /tmp/sg-build.log 2>&1 || { echo "Build fallita:" >&2; tail -20 /tmp/sg-build.log >&2; exit 1; }

echo "==> riavvio il server"
nohup env PORT="$PORT" node scripts/serve-out.mjs > /tmp/sg-phone.log 2>&1 &
for _ in $(seq 1 30); do
  curl -sf -o /dev/null "http://localhost:$PORT/" && break
  sleep 1
done

echo "==> verifico dall'esterno"
CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$URL/" || echo 000)
NOIDX=$(curl -s --max-time 30 "$URL/" | grep -c 'content="noindex' || true)
echo "    home: $CODE   noindex: $([[ "$NOIDX" -ge 1 ]] && echo si || echo NO)"
[[ "$CODE" == "200" ]] || { echo "Il tunnel non risponde." >&2; exit 1; }

echo "$URL" > /tmp/cf-url.txt
echo
echo "$URL"
