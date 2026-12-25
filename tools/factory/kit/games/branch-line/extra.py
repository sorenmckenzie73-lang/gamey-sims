# a real mouse or finger must change the board, undo must put it back, and the answer button must cost the stars
def extra(g,J,fail,note):
    J("game.K.start(5)");g.wait_for_timeout(200);a=J("puz.snap()");n=0;import random;random.seed(9)
    for i in range(60):
        b=J("({x:puz.B.x,y:puz.B.y,w:puz.B.w,h:puz.B.h})");x=b['x']+b['w']*random.uniform(.12,.88);y=b['y']+b['h']*random.uniform(.12,.88);g.mouse.move(x,y);g.mouse.down()
        if i%2:g.mouse.move(x+b['w']*random.choice([-.2,.2,0]),y+b['h']*random.choice([-.2,.2,0]),steps=6)
        g.mouse.up();g.wait_for_timeout(30)
        if J("puz.E._g_undo()"):n=i+1;break
    note.append(f'a real hand changed the board on try {n}');n or fail.append('mouse does nothing')
    if J("game.K.cardOpen()"):g.locator('#card .col button').first.click()
    else:g.keyboard.press('u')
    g.wait_for_timeout(500);J("puz.E._g_undo()") and fail.append('undo does not go back')
    J("game.K.start(-1)");g.wait_for_timeout(200);J("game.K.level")==-1 or fail.append('no daily puzzle');note.append("today's puzzle opens")
    g.click('#tray [data-t=eye]');g.wait_for_timeout(100);g.locator('#card .col button').last.click();g.wait_for_timeout(4200);J("game.mode")=='end' or fail.append('answer does not end the go');J("game.K.meta.stars[-1]") and fail.append('daily gave stars');J("game.K.start(0)")
