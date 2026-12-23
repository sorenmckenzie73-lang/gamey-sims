set -e; cd /home/claude/fac; python3 drive/page.py; npx esbuild drive/main.js --bundle --format=esm --minify --loader:.json=json --outfile=../site/engine/drive.js --log-level=warning
