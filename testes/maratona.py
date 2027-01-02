# A maratona pela tela: joga a história em sequência, com toques de verdade (o que estiver coberto não aceita o toque), no
# tamanho de um celular. Conta o tempo de cada caso, a memória, e acusa erro, texto quebrado, largura e botão coberto.
# Uso: python3 testes/maratona.py [casos] [capítulo inicial] [largura x altura] [pasta]
import json, os, random, subprocess, sys, time
from playwright.sync_api import sync_playwright, TimeoutError as Demorou
N=int(sys.argv[1]) if len(sys.argv)>1 else 6; CAP=int(sys.argv[2]) if len(sys.argv)>2 else 0; W,H=map(int,(sys.argv[3] if len(sys.argv)>3 else '384x712').split('x')); R=sys.argv[4] if len(sys.argv)>4 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
porta=8900+random.randrange(90); srv=subprocess.Popen(['python3','-m','http.server',str(porta),'-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); F='/tmp/maratona'; os.makedirs(F,exist_ok=True)
ids=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {CAPITULOS} from '"+R+"/js/miragem/campanha.js';console.log(JSON.stringify(CAPITULOS.map(c=>c.id)))"]))
car={'casos':CAP,'est':{i:1 for i in ids[:CAP]},'escola':{str(i):1 for i in range(8)},'selos':[]}
BOT="""async()=>{const st=JSON.parse(sessionStorage.getItem('miragem-dono'));const e=st&&st.e;if(!e||e.fim||e.fase!=='caso')return null;const V=document.querySelector('script[type=module]').src.split('?')[1];const R=(await import('/js/jogos/rastro.js?'+V)).default;try{const s=Math.random;Math.random=()=>.5;let m;try{m=R.bot(e,e.js[0],'dificil')}finally{Math.random=s}
 const T=Object.values(e.times)[0],c=T.rede&&T.rede.et?null:e.caso;return JSON.stringify(m)}catch(x){return 'X '+x.message}}"""
erros=[]; cobertos={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info','--js-flags=--expose-gc']); c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<900)
    P='@aaaaaaaaaa'; c.add_init_script("if(!localStorage.getItem('miragem-perfis')){localStorage.setItem('miragem-perfis',JSON.stringify([{id:'aaaaaaaaaa',nome:'Tiago',avatar:'🐼'}]));localStorage.setItem('miragem-carreira"+P+"',JSON.stringify("+json.dumps(car)+"))}")
    g=c.new_page(); g.set_default_timeout(3500); g.on('pageerror',lambda e:erros.append('ERRO '+str(e)[:300])); g.on('console',lambda m:erros.append('CONSOLE '+m.text[:300]) if m.type=='error' and not any(z in m.text for z in ('net::','WebSocket','peerjs')) else None); g.on('dialog',lambda d:d.accept())
    g.goto(f'http://localhost:{porta}/'); g.wait_for_timeout(1500); g.click('.principalM')
    def toca(sel,nome=None):
        q=g.locator(sel).first
        if not q.count() or not q.is_visible() or not q.is_enabled(): return False
        try: q.click(timeout=2500); return True
        except Demorou as x:
            t=str(x); k=f"{nome or sel}: {t[t.find('intercepts')-90:t.find('intercepts')+28] if 'intercepts' in t else 'não aceitou o toque'}"; cobertos[k]=cobertos.get(k,0)+1
            if cobertos[k]==1: g.screenshot(path=f'{F}/coberto-{len(cobertos)}.png')
            return False
    def olha(onde):
        t=g.evaluate("()=>{const t=document.body.innerText.match(/.{0,50}(undefined|NaN|\\[object|\\{peca\\}|\\{quem\\}).{0,30}/);return [t&&t[0],document.documentElement.scrollWidth-innerWidth]}")
        if t[0]: erros.append(f'TEXTO {onde}: {t[0]}')
        return t[1]
    feitos=0; passos=0; t0=time.time(); ini=time.time(); parado=0; mem=[]
    while feitos<N and time.time()-ini<60*float(os.environ.get('MIN','8')):
        passos+=1; olha(feitos)
        if g.locator('.jornal').count():
            g.wait_for_timeout(1500)
            for f in range(3):
                if g.locator('[data-k=ffecha]').count(): toca('[data-k=ffecha]'); g.wait_for_timeout(250)
            larg=olha('jornal'); 
            if larg>1: erros.append(f'LARGURA no jornal: {larg}')
            g.evaluate('window.gc&&gc()'); mem.append(round(g.evaluate('performance.memory.usedJSHeapSize/1e6'))); t=g.locator('.jornal h2, .jornal h1').first.inner_text(); g.screenshot(path=f'{F}/caso{feitos}.png',full_page=True)
            print(f'{feitos+1}. {t[:50]} | {passos} passos, {time.time()-t0:.0f} s, {mem[-1]} MB',flush=True); feitos+=1; passos=0; t0=time.time()
            ant=g.evaluate("sessionStorage.getItem('miragem-dono')")
            if not (toca('.jornal [data-g=iniciar]') or toca('[data-g=iniciar]')): toca('[data-g=denovo]')
            g.wait_for_timeout(900); continue
        if any(toca(s) for s in ('[data-k=ffecha]','[data-k=comeca]','[data-a=hq]','[data-k=cont]')): g.wait_for_timeout(250); continue
        m=g.evaluate(BOT); ok=False
        if m and m[:2]!='X ':
            J=json.loads(m)
            for aba in (None,'cidade','mapa','suspeitos'):
                if aba and not toca(f'[data-k=ab{aba}]'): continue
                if aba=='mapa' and 'voa' in J and toca(f"[data-k=v{J['voa']}]"): g.wait_for_timeout(200); toca(f"[data-m='{m}']"); ok=True; break
                if toca(f"[data-m='{m}']",'jogada '+list(J)[0]): ok=True; break
        if ok: parado=0; g.wait_for_timeout(450); continue
        if g.locator('[data-k=abcidade][aria-selected=false]').count() and random.random()<.5: toca('[data-k=abcidade]')
        if parado>12 and toca('[data-k=semcena]'): g.wait_for_timeout(200)
        parado+=1 # o robô não sabe ou o botão não está à vista: uma pessoa tocaria no que a tela oferece
        q=g.locator('.corpoR button:visible:enabled, .rastro button[data-m]:visible:enabled, dialog[open] button:visible'); n=q.count()
        if n:
            try: q.nth(random.randrange(n)).click(timeout=1500)
            except Demorou: pass
        g.wait_for_timeout(200)
        if parado==40: g.screenshot(path=f'{F}/parado-{feitos}.png'); print('   demorou a sair daqui:',(m or '')[:80],g.evaluate("()=>{const e=JSON.parse(sessionStorage.getItem('miragem-dono')).e,T=Object.values(e.times)[0];return JSON.stringify({cap:e.cap,cid:T.cid,rota:e.caso.rota,i:e.caso.rota.indexOf(T.cid),visto:T.visto[T.cid],cena:!!e.caso.cena?.[T.cid],chaves:Object.keys(T).join(),bot:[...document.querySelectorAll('.corpoR [data-m]')].map(x=>x.dataset.m).slice(0,8)})}"))
    print(f'{feitos} casos; memória {mem}')
    b.close()
srv.terminate()
for x in sorted(set(erros)): print('ACHADO',erros.count(x),x)
for k,v in cobertos.items(): print('COBERTO',v,k.replace('\n',' ')[:260])
print('tudo certo' if not erros else 'tem erro'); sys.exit(1 if erros else 0)
