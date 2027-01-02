"""Plays the whole story by itself, from "Start" to the credits, following the goals of the game.
It walks at three times the speed. The bus, MAIA's message, the choir, Minos, the labyrinth and the games of chapters 3 and 4 are really played;
the other small games are opened, drawn for a while and closed as won. It stops if nothing changes for 70 seconds, and prints errors and missing files.

  pip install playwright    (Chrome in /usr/bin/google-chrome, or set CHROME)
  python3 -m http.server 8123 -d docs &
  python3 tests/play-through.py d            # d: 1280 x 720, p: 390 x 800. About 20 minutes
  python3 tests/play-through.py d OUT/d/cap3.json   # from a saved state: one is written at the start of every chapter, and now.json at every step
"""
import asyncio,sys,json,time,os
from playwright.async_api import async_playwright
K=sys.argv[1];V={'d':(1280,720),'p':(390,800)}[K];ST=sys.argv[2] if len(sys.argv)>2 and sys.argv[2]!='-' else None;MAX=int(sys.argv[3]) if len(sys.argv)>3 else 3000;OUT=os.environ.get('OUT','/tmp/sd-tridentum/')+(sys.argv[4] if len(sys.argv)>4 else K);os.makedirs(OUT,exist_ok=True)
JS="""(()=>{const names=['Bowl','Bell','Chain','Unmask','Pull','Dial','Ride','Scoop','Solder','Listen','Decode','Bus','Boot','Bugs','Drops','Clash','Wheel','Duet','Choir','Minos','Maze','Fires','Pact','Sign','Twin','Nest','Lens','Shelf','Undo','Months','Books','Pen','Paper','Mad','Echo','Round','Hill'];const on=n=>{try{return !!eval(n).on}catch(e){return false}};const games=names.filter(on);let a=null;try{a=aim()}catch(e){a=null}
return {place:G.place,goal:t(goal())||goal(),aim:a&&a.id,games,ch:UI.choice?[...document.querySelectorAll('#options button')].map(b=>b.textContent):null,q:UI.queue.length,line:UI.queue[0]&&UI.queue[0][1]+'',panel:UI.panel,mov:!!scene.moving,busy:UI.busy(),tgt:!!scene.target,open,opening,cl:!!scene.closeup,full:!!scene.full,chap:CHAPTER_OF(G),ch2:G.ch2,ch4:G.ch4,months:G.months}})()"""
SOLVE=dict(Bugs="Bugs.leave('win')",Clash="Clash.win()",Dial="Dial.step='back';Dial.mud=0;Dial.typed='7187';Dial.step='keys';Dial.press('5')",Chain="Chain.foes=[];Chain.links.forEach(l=>{l.s=0;l.open=0});Chain.next=1e9;Chain.t=Chain.LAST",Bowl="Bowl.tilt=0;Bowl.t=Bowl.LAST",Bell="Bell.good=true;Bell.r=40;Bell.tries=0;Bell.ring()",Pull="Pull.p=1")
GEN="(n=>{const g=eval(n);if(!g.listen)return Hands.shut(g,100);g.on=false;g.listen(false);scene.closeup=null;UI.panel=false;if(g.end)g.end(true);else console.log('NOEND '+n)})('%s')"
REAL=dict(Unmask="Unmask.cue&&!Unmask.out&&Unmask.use(Unmask.TOOLS.indexOf(Unmask.cue))",Bus="Bus.mode==='tap'&&Bus.tap(Song.B[Bus.typed.length])",Decode="!Decode.done&&scene.time-Decode.at>.7&&Decode.tap(Song.A[Decode.n])",Minos="Minos.mode==='play'&&(Minos.soul().n?(Minos.p=Minos.soul().n,Minos.wait=1):(Minos.idle=5.9))",Maze="Maze.mode==='pick'&&Maze.go(Maze.flow(G.maze.at))",Hill="Hill.fast=8",Choir="Choir.mode==='you'&&Choir.tap(Song.C[Choir.i])")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--mute-audio']);c=await b.new_context(viewport=dict(width=V[0],height=V[1]));pg=await c.new_page();bad=[];t0=time.time();ev=pg.evaluate
    say=lambda *a:print(int(time.time()-t0),*a,flush=True)
    pg.on('pageerror',lambda e:(bad.append(str(e)[:200]),say('ERRORE',str(e)[:300],(e.stack or '')[:300].replace('\n',' '))));pg.on('response',lambda r:r.status>399 and (bad.append(r.url),say('404',r.url)));pg.on('console',lambda m:'NOEND' in m.text and say(m.text))
    if ST: await c.add_init_script("if(!sessionStorage.w){sessionStorage.w=1;const s=%s;for(const k in s)localStorage.setItem(k,s[k])}"%open(ST).read())
    await pg.goto('http://127.0.0.1:8123/');await pg.wait_for_selector('#panel button');await pg.wait_for_timeout(500);await ev("document.querySelector('#panel button').click()")
    await ev("(()=>{const u=scene.update;scene.update=function(dt){for(let i=0;i<3;i++)u.call(this,dt)}})()")
    last=None;since=time.time();gs={};picks={};chap=None;held=False;nshot=0
    while time.time()-t0<MAX:
      try:s=await ev(JS)
      except Exception as e:say('JS',str(e)[:200]);await pg.wait_for_timeout(500);continue
      k=(s['chap'],s['place'],s['goal'],tuple(s['games']),s['ch2'],s['ch4'],s['opening'])
      if k!=last:
        say(*k,'->',s['aim']);last=k;since=time.time();json.dump(await ev("(()=>{save();return {...localStorage}})()"),open(OUT+'/now.json','w'))
        if s['chap']!=chap and s['opening']<0: chap=s['chap'];json.dump(await ev("({...localStorage})"),open(f'{OUT}/cap{chap}.json','w'));say('=== CAPITOLO',chap)
      if s['line'] and s['line']!=getattr(main,'l',None): main.l=s['line'];since=max(since,time.time()-20)
      if time.time()-since>70: say('BLOCCO',s);await pg.screenshot(path=OUT+'/blocco.png');break
      g=s['games'][0] if s['games'] else ''
      if s['open']=='end':
        B=await ev("[...document.querySelectorAll('#panel button')].map(b=>b.textContent)");await pg.screenshot(path=f'{OUT}/fine{nshot}.png');nshot+=1;say('PANNELLO',B)
        if (s['ch4'] or 0)>=9: say('FINE DEL GIOCO',bad);break
        await ev("document.querySelector('#panel button').click()");await pg.wait_for_timeout(900);since=time.time();continue
      if s['open']: await ev("panel(null);0")
      if held and (s['q'] or s['ch']): await pg.keyboard.up(held);held=False
      if s['q'] and not s['ch']: await ev("UI.shown=UI.text.length;UI.advance();0");await pg.wait_for_timeout(60);continue
      if s['ch']:
        o=sorted(range(len(s['ch'])),key=lambda i:picks.get(s['ch'][i],0))[0];picks[s['ch'][o]]=picks.get(s['ch'][o],0)+1;say('scelta:',s['ch'][o])
        try:await pg.locator('#options button').nth(o).click(timeout=2500)
        except Exception:pass
        await pg.wait_for_timeout(150);continue
      if g in('Sign','Undo','Lens','Months','Twin','Nest','Shelf','Pen','Mad','Echo','Round'):
        if g in('Sign','Undo','Lens','Months','Pen'):
          if not held: await pg.keyboard.down(' ');held=' '
        elif g=='Twin':
          k='ArrowLeft' if await ev("Twin.off")>0 else 'ArrowRight'
          if held!=k:
            if held: await pg.keyboard.up(held)
            await pg.keyboard.down(k);held=k
        elif g=='Nest': await ev("Nest.take(Nest.marks.indexOf('E.C.'));0")
        elif g=='Shelf': await ev("Shelf.choose(3);Shelf.take();0")
        elif g=='Echo': await ev("window.auto||(window.auto=setInterval(()=>{if(Echo.on&&!Echo.hit&&!Echo.done&&(Math.abs(Echo.r-1)<.03||(!window.ms&&Echo.r>.6&&(window.ms=1))))Echo.shout()},8));0")
        elif g=='Round': await ev("window.au||(window.au=setInterval(()=>{if(Round.on)Round.held=Round.held?Round.wave<.8:Round.wave<.25},30));0")
        elif g=='Mad': await ev("(Mad.now()==='rain')!==Mad.shade&&Mad.t>.3&&Mad.toggle();0")
        await pg.wait_for_timeout(120);since=max(since,time.time()-(60 if g not in('Echo','Round','Mad') else 0));continue
      if g in REAL:
        try: await ev(REAL[g]+";0")
        except Exception as e: say(g,str(e)[:200])
        await pg.wait_for_timeout(250);since=max(since,time.time()-50) if g in('Hill','Maze','Minos') else since;continue
      if g:
        if g not in gs: gs[g]=time.time()
        if time.time()-gs[g]>2.5 and g not in ('Ride','Boot','Fires'):
          if g!='Bell': await pg.screenshot(path=f'{OUT}/gioco-{g}.png')
          say('risolvo',g)
          try: await ev(SOLVE.get(g,GEN%g)+";0")
          except Exception as e: say('SOLVE',g,str(e)[:200])
          gs[g]=time.time()-(0 if g=='Bell' else -1)
        await pg.wait_for_timeout(150);continue
      gs={}
      if not s['busy'] and not s['mov'] and not s['tgt']:
        r=await ev('''(()=>{const g=goal();window.tries=window.tries||{};if(g!==window.gl){window.gl=g;window.gn=0}if(++window.gn%7===0&&G.friend){look(!scene.eyes);return 'occhi '+scene.eyes}if(g==='oFork'&&!scene.eyes){look(true);return 'occhi'}if(EYED.includes(g)&&G.friend&&!scene.eyes){look(true);return 'occhi'}
          const a=aim();const key=q=>G.place+':'+q.id+':'+(q.stand?q.stand.join():'')+g;if(a&&!a.use)return '';if(a&&(tries[key(a)]||0)<4){tries[key(a)]=(tries[key(a)]||0)+1;scene.target={actor:a};return ''}
          const L=scene.actors.filter(q=>scene.shown(q)&&q.use&&!q.info&&!q.pair).map(q=>[tries[key(q)]||0,q.auto?0:1,q]).sort((u,v)=>(u[0]+u[1]*.9+(u[1]?0:0))-(v[0]+v[1]*.9));if(!L.length)return 'niente';const q=L[0][2];tries[key(q)]=(tries[key(q)]||0)+1;scene.target={actor:q};return 'provo '+q.id+' '+(q.point||'')})()''')
        if r and not r.startswith('provo'): say('   ',r);await pg.wait_for_timeout(250)
      await pg.wait_for_timeout(100)
    say('errori',bad);await b.close()
asyncio.run(main())
