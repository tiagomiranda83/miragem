# O macaco: toca em tudo o que aparece, ao acaso, no tamanho de um celular, por muito tempo seguido.
# Acusa erro de código, texto quebrado, página mais larga que a tela, tela sem nada para tocar e memória que só cresce.
# Metade dos toques é de quem sabe jogar (o robô do jogo escolhe), para a história andar e passar por tudo.
# Uso: python3 testes/macaco.py [minutos] [novo|meio|cheio] [largura x altura] [pasta]
import json, os, random, subprocess, sys, time
from playwright.sync_api import sync_playwright
M=float(sys.argv[1]) if len(sys.argv)>1 else 3; QUEM=sys.argv[2] if len(sys.argv)>2 else 'cheio'; W,H=map(int,(sys.argv[3] if len(sys.argv)>3 else '384x712').split('x')); R=sys.argv[4] if len(sys.argv)>4 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=random.randrange(10**6) if not os.environ.get('S') else int(os.environ['S']); random.seed(S); porta=8200+S%700
srv=subprocess.Popen(['python3','-m','http.server',str(porta),'-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
ids=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {CAPITULOS} from '"+R+"/js/miragem/campanha.js';console.log(JSON.stringify(CAPITULOS.map(c=>c.id)))"]))
n={'novo':0,'meio':30,'cheio':len(ids)}[QUEM]; car={'casos':n,'est':{i:1 for i in ids[:n]},'escola':{str(i):1 for i in range(8)} if n else {},'selos':['paris','lima','rio','cairo','toquio','roma'] if n else [],'caixas':6 if n else 0}
aj={'cineM':random.choice(['sempre','marcos','toque']),'desafio':'muito','impr':'sempre' if n else 'pouco','cenas':'muito','plantao':'muito'}
if os.environ.get('LEVE'): aj['cenario']='leve'
achados={}; trilha=[]
def anota(t): achados.setdefault(t[:300],[]).append(' > '.join(trilha[-5:]))
VER="""()=>{const v=(e)=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4||e.disabled)return false;const x=Math.min(Math.max(r.x+r.width/2,1),innerWidth-1),y=r.y+r.height/2;const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&s.pointerEvents!=='none'};
 const d=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body;const l=[...d.querySelectorAll('button,[data-a],[data-m],[data-g],summary,input[type=range],select')].filter(v).filter(e=>!e.closest('[aria-hidden=true]')||e.dataset.k);
 window.__m=l;const t=document.body.innerText;const m=t.match(/.{0,50}(undefined|NaN|\\[object|\\{peca\\}|\\{quem\\}).{0,30}/);const larg=document.documentElement.scrollWidth-innerWidth;
 let fora='';if(larg>1){const q=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2&&!e.closest('svg')).slice(0,3).map(e=>e.tagName+'.'+e.className);fora=q.join(' ')}
 return {l:l.map(e=>[(e.dataset.k||e.dataset.g||e.dataset.a||e.tagName)+'',(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,28),e.dataset.g||'',e.dataset.x||'',e.dataset.m?(e.dataset.m.includes('voa')?2:1):0]),txt:m&&m[0],larg,fora,mem:performance.memory?performance.memory.usedJSHeapSize/1e6:0,nos:document.querySelectorAll('*').length,fase:document.querySelector('.jornal')?'jornal':document.querySelector('.qg')?'qg':document.querySelector('.rastro')?'caso':'casa'}}"""
SABE="""async()=>{try{const V=document.querySelector('script[type=module]').src.split('?')[1];const st=JSON.parse(sessionStorage.getItem('miragem-dono'));const e=st&&st.e;if(!e||e.fim)return null;const R=(await import('/js/jogos/'+(st.jogo||'rastro')+'.js?'+V)).default;if(!R.bot)return 'X sem robô '+st.jogo;if(st.jogo==='rastro'&&e.fase!=='caso')return null;const m=R.bot(e,e.js[0],'dificil');return m?JSON.stringify(m):null}catch(x){return 'X '+x.message}}"""
TOCA="""(m)=>{const b=[...document.querySelectorAll('[data-m]')].find(e=>e.dataset.m===m&&!e.disabled);if(!b)return false;b.scrollIntoView({block:'nearest'});b.click?b.click():b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true}"""
motivos={}
def joga_bem(g):
    m=g.evaluate(SABE)
    if not m: motivos['sem jogada']=motivos.get('sem jogada',0)+1; return False
    if m[:2]=='X ': motivos[m[:60]]=motivos.get(m[:60],0)+1; return False
    for aba in (None,'cidade','mapa','suspeitos'):
        if aba:
            if not g.locator(f'[data-k=ab{aba}]').count(): continue
            g.evaluate("k=>document.querySelector('[data-k=ab'+k+']').click()",aba); g.wait_for_timeout(60)
        if aba=='mapa' and '"voa"' in m and g.evaluate("i=>{const b=document.querySelector('[data-k=v'+i+']');if(!b)return false;b.click?b.click():b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true}",json.loads(m)['voa']): trilha.append('VOA '+m[:30]); g.wait_for_timeout(120); g.evaluate(TOCA,m); return True
        if g.evaluate(TOCA,m): trilha.append('BEM '+m[:40]); return True
    motivos['sem botão '+m[:30]]=motivos.get('sem botão '+m[:30],0)+1; return False
NAO=('apagaPerfil','apagar','limpa','sairPerfil')
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info','--js-flags=--expose-gc']); c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<900,device_scale_factor=1)
    c.add_init_script("if(!localStorage.getItem('miragem-perfis')){const P='@aaaaaaaaaa';localStorage.setItem('miragem-perfis',JSON.stringify([{id:'aaaaaaaaaa',nome:'Tiago',avatar:'🐼'}]));localStorage.setItem('miragem-carreira'+P,JSON.stringify("+json.dumps(car)+"));localStorage.setItem('miragem-ajustes'+P,JSON.stringify("+json.dumps(aj)+"))}" if n else "")
    # toda vez que o jogo escreve na página, confere o código: etiquetas que não fecham e aspas de texto no lugar errado
    regra=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'etiquetas.mjs')).read().split('// embrulha')[0].replace('export function','function')
    c.add_init_script("(()=>{"+regra+";const P=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{get:P.get,set(h){const p=problema(String(h));if(p)console.error('ETIQUETA '+p);P.set.call(this,h)}})})()")
    def nova():
        g=c.new_page(); g.set_default_timeout(4000); g.on('pageerror',lambda e:anota('ERRO '+str(e)+' '+str(getattr(e,'stack','') or '').replace('\n',' ')[:260])); g.on('console',lambda m:anota('CONSOLE '+m.text) if m.type=='error' and not any(z in m.text for z in ('ERR_INTERNET','net::','WebSocket','peerjs')) else None); g.on('dialog',lambda d:d.accept()); g.goto(f'http://localhost:{porta}/'); g.wait_for_timeout(1500); return g
    g=nova(); ini=time.time(); k=0; fases={}; jornais=0; antes=''; parado=0; mem=[]; recar=0; vazio=0; preso=0
    while time.time()-ini<M*60:
        k+=1
        try: x=g.evaluate(VER)
        except Exception as e: anota('não respondeu: '+str(e)[:160]); g.close(); g=nova(); continue
        fases[x['fase']]=fases.get(x['fase'],0)+1
        if x['fase']=='jornal' and antes!='jornal': jornais+=1
        antes=x['fase']
        if x['txt']: anota('TEXTO '+x['txt'])
        if x['larg']>1: g.wait_for_timeout(1600); x['larg']=g.evaluate('document.documentElement.scrollWidth-innerWidth') # o jornal chega girando: só conta o que fica
        if x['larg']>1: anota(f"LARGURA +{x['larg']} {x['fora']}"); g.screenshot(path=f'/tmp/mac-larg-{S}.png')
        if k%60==0: g.evaluate('window.gc&&gc()'); m=g.evaluate('performance.memory.usedJSHeapSize/1e6'); mem.append(round(m)); 
        l=[(i,e) for i,e in enumerate(x['l']) if not any(z in e[0]+e[2] for z in NAO) and not (e[0].startswith('A') and e[0]=='A')]
        if not l:
            vazio+=1
            if vazio>12: anota('TELA SEM NADA PARA TOCAR'); g.screenshot(path=f'/tmp/mac-vazio-{S}.png'); g.reload(); g.wait_for_timeout(1200); vazio=0
            g.wait_for_timeout(300); continue
        vazio=0
        if g.locator('dialog[open] input[name=nome]').count() and random.random()<.5: # pessoa nova: escreve o apelido
            g.fill('dialog[open] input[name=nome]','Bia'); g.evaluate("document.querySelector('dialog[open] .bt:not(.claro)')?.click()"); trilha.append('APELIDO'); g.wait_for_timeout(300); continue
        if x['fase']=='caso' and random.random()<.7 and not g.locator('dialog[open]').count():
            if joga_bem(g): preso=0; g.wait_for_timeout(random.choice([60,120,350])); continue
            preso+=1
            if preso in (20,60): g.screenshot(path=f'/tmp/mac-preso-{S}-{preso}.png'); print('preso',preso,trilha[-6:],list(motivos)[-1:])
        jogo=[y for y in l if x['fase']=='caso' and not y[1][2] and y[1][0] not in ('abalmanaque','jeitoQ')]; l=[y for y in l if y[1][4]!=2 or random.random()<.06] or l; jogo=[y for y in jogo if y in l]; vale=[y for y in l if y[1][4]]; y=random.choice(vale if vale and random.random()<.3 else jogo if jogo and random.random()<.85 else l)
        if y[1][2] in ('sair','desiste','desistir') and random.random()<.9: continue
        trilha.append(f"{y[1][0]}«{y[1][1]}»")
        try: g.evaluate("i=>{const e=window.__m[i];if(!e||!e.isConnected)return;if(e.tagName==='INPUT'){e.value=Math.random()*100;e.dispatchEvent(new Event('input',{bubbles:true}));return}if(e.tagName==='SELECT')return;e.scrollIntoView({block:'nearest'});e.click?e.click():e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}",y[0])
        except Exception as e: anota('toque: '+str(e)[:200])
        g.wait_for_timeout(random.choice([50,90,160,380]))
        if len(c.pages)>1: [q.close() for q in c.pages if q!=g]
        if 'localhost' not in g.url: g.goto(f'http://localhost:{porta}/')
        if random.random()<.004: recar+=1; trilha.append('RECARGA'); g.reload(); g.wait_for_timeout(1200) # fecha e abre de novo, no meio de qualquer coisa
    fim=json.loads(g.evaluate("localStorage.getItem('miragem-carreira@'+JSON.parse(localStorage.getItem('miragem-perfis')||'[{\"id\":\"\"}]')[0].id)") or '{}')
    print(f"semente {S}, {QUEM}, {W}x{H}: {k} toques em {M} min, {jornais} casos até o fim, {recar} recargas, telas {fases}; memória (MB) {mem[:3]}…{mem[-3:]}; casos na carreira {fim.get('casos')}; jogadas boas {sum(t[:3] in ('BEM','VOA') for t in trilha)}")
    b.close()
finally: srv.terminate()
if os.environ.get('V'): print(motivos)
for t,l in achados.items(): print('ACHADO',len(l),t,'\n    ',l[0])
print('tudo certo' if not achados else f'{len(achados)} achados'); sys.exit(1 if achados else 0)
