import http.server,threading,functools,json,base64,glob
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='/tmp/bk',**k)
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8766),H);threading.Thread(target=s.serve_forever,daemon=True).start()
B=['castle','tower_A','tower_B','tower_base','tower_catapult','barracks','archeryrange','blacksmith','home_A','home_B','market','mine','lumbermill','tavern','well','windmill','church','watermill']
ST=[f'building_{b}_{c}' for b in B for c in('blue','red')]+['building_destroyed','building_scaffolding','building_grain','building_dirt','building_stage_A','building_stage_B','hex_grass','hex_grass_bottom','hex_water','hex_road_A','hex_road_B','hex_road_M','wall_straight','wall_straight_gate','wall_corner_A_outside','wall_corner_A_inside','fence_wood_straight','fence_stone_straight','tree_single_A','tree_single_B','trees_A_large','trees_A_medium','trees_B_large','trees_B_medium','rock_single_A','rock_single_B','rock_single_C','rock_single_D','mountain_A','mountain_B','mountain_C','mountain_A_grass_trees','mountain_B_grass_trees','hills_A_trees','hills_B_trees','hills_C','cloud_big','cloud_small','barrel','crate_A_big','crate_B_small','crate_open','flag_blue','flag_red','tent','weaponrack','sack','wheelbarrow','target','pallet','resource_lumber','resource_stone','projectile_catapult','waterlily_A','waterplant_A','waterplant_B','bucket_arrows']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('console',lambda m:'404' in m.text or print(m.text[:160]));g.goto('http://127.0.0.1:8766/bake.html');g.wait_for_function('!!window.bakeAll');j=json.loads(g.evaluate('s=>bakeAll(s)',ST));n=g.evaluate('BIN.length');d=b''.join(base64.b64decode(g.evaluate('([a,b])=>part(a,b)',[i,min(n,i+3000000)])) for i in range(0,n,3000000))
    open('/home/claude/fac/bone/bone.bin','wb').write(d);import os;os.makedirs('/home/claude/fac/bone/tex',exist_ok=True)
    for k,v in j.pop('tex').items():open(f'/home/claude/fac/bone/tex/{k}.png','wb').write(base64.b64decode(v.split(',')[1]))
    json.dump(j,open('/home/claude/fac/bone/bone.json','w'),separators=(',',':'));print(len(d)//1024,'KB',{k:(v['n'],v['rows'],v['clips']) for k,v in j['kinds'].items()});print(len(j['st']),'static');b.close()
