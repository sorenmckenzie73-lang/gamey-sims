echo "== driving like a maniac"; python3 glitch.py http://127.0.0.1:8162/index.html 100 "$D" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== castle"; python3 glitch.py http://127.0.0.1:8163/index.html 40 "fp.go(12);fp.P.hp=5;setInterval(()=>fp.P.hp=5,50);fp.E.forEach(e=>e.seen=1)" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
