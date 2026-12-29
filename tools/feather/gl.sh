D='(()=>{const T=town;T.getIn(T.cars.find(c=>c.parked));let n=0;const p=T.I.poll;T.I.poll=()=>{n++;const k=Math.floor(n/70);T.I.x=[0,0,1,0,-1,0,0,1][k%8]*.9;T.I.y=(k%11===10)?1:-1;T.I.anal=false;};})()'
F='grep -E -v -i proxy\|allow\|accounts\|Settings\|README'
echo "== quiet watch"; python3 glitch.py http://127.0.0.1:8162/index.html ${1:-100} 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== stood in the road"; python3 glitch.py http://127.0.0.1:8162/index.html 60 "town.P.x=31;town.P.y=21.35" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== driving like a maniac"; python3 glitch.py http://127.0.0.1:8162/index.html ${1:-100} "$D" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== castle"; python3 glitch.py http://127.0.0.1:8163/index.html 40 "fp.go(12);fp.P.hp=5;setInterval(()=>fp.P.hp=5,50);fp.E.forEach(e=>e.seen=1)" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== sat in a car in the road"; python3 glitch.py http://127.0.0.1:8162/index.html ${1:-100} "(()=>{const T=town,c=T.cars.find(c=>c.parked);c.x=26;c.y=21.35;c.a=0;T.P.x=26;T.P.y=20.9;T.getIn(c)})()" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
echo "== left a car in the road"; python3 glitch.py http://127.0.0.1:8162/index.html ${1:-100} "(()=>{const T=town,c=T.cars.find(c=>c.parked);c.x=26;c.y=21.35;c.a=0;c.bought=1;T.P.x=26;T.P.y=20.2})()" 2>&1 | grep -E " [1-9][0-9]* +\{|GLIT|slow"
