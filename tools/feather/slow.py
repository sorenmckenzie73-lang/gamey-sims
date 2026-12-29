import sys;sys.path.insert(0,'/home/claude/wv');import bench;bench.NOSW=True
def a(g):g.wait_for_function('window.town||window.fp');g.keyboard.down('d' if False else 'w');g.wait_for_timeout(9000)
def c(g):
    g.wait_for_function('window.town||window.fp');g.evaluate("window.town&&(()=>{const c=town.cars.find(c=>c.parked);town.getIn(c)})()");g.keyboard.down('w');g.wait_for_timeout(9000)
for n,u in(('city','http://127.0.0.1:8162/index.html'),('castle','http://127.0.0.1:8163/index.html')):
    for t in(1,4,6):print(n,'processor /',t,bench.run(u,1366,768,t,c,2),flush=True)
print('today: top-floor /4',bench.run('http://127.0.0.1:8155/top-floor.html',1366,768,1,None,2))
