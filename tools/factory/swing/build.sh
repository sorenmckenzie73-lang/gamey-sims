set -e; cd /home/claude/fac; python3 swing/page.py; npx esbuild swing/main.js --bundle --format=esm --minify --loader:.json=json --outfile=../site/engine/swing.js --log-level=warning
