# Em casa e por link: criar um caso e mandar, torneio, passa e joga, o ladrão e o duelo do dia.
# Uso: python3 testes/casa.py
import json, os, re, subprocess, time
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F=R+'/testes/fotos'; os.makedirs(F,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8127','-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.5)
U='http://localhost:8127/'; erros=[]
CLIP="Object.defineProperty(navigator,'clipboard',{value:{writeText:async(t)=>{window.__clip=t}}});Object.defineProperty(navigator,'share',{value:undefined});"
FECHA="setInterval(()=>{document.querySelector('.filmeF [data-k=ffecha]')?.click()},150);" # os filmes abrem sozinhos: aqui, fecham sozinhos
def perfil(nome,id): return "if(!localStorage.getItem('miragem-perfis')){localStorage.setItem('miragem-perfis',JSON.stringify([{id:'%s',nome:'%s',avatar:'🐼'}]));localStorage.setItem('miragem-carreira@%s',JSON.stringify({casos:9,est:{primeiro:3,cartao:2},viu:['pergunta','foto','frente','desafio','frota','impr']}))}"%(id,nome,id)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def novo(nome,id,url=U,w=384,h=853):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True); c.add_init_script(FECHA+CLIP+(perfil(nome,id) if nome else '')); g=c.new_page(); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)"); g.on('pageerror',lambda e:erros.append((nome,str(e)))); g.on('console',lambda m:erros.append((nome,m.text[:200])) if m.type=='error' else None); g.on('dialog',lambda d:d.accept()); g.goto(url); g.wait_for_timeout(700); return g
    def foto(g,n,full=True):
        g.wait_for_timeout(350); g.screenshot(path=f'{F}/{n}.png',full_page=full); w=g.evaluate('[document.documentElement.scrollWidth,innerWidth]')
        if w[0]>w[1]: erros.append((n,'estoura largura',w))
    est=lambda g: json.loads(g.evaluate("sessionStorage.getItem('miragem-dono')"))['e']
    def ate_o_fim(g,errar=False): # resolve pelo caminho mais curto, tocando na tela
        for k in range(60):
            e=est(g); T=e['times']['todos']; c=e['caso']
            if e.get('fim'): return e
            if g.locator('[data-k=comeca]').count(): g.click('[data-k=comeca]'); g.wait_for_timeout(250); continue
            if T.get('impr'): g.click(f"[data-k=im{T['impr']['certa']}]"); g.wait_for_timeout(250); continue
            if T.get('chefe'): g.click('[data-k=chnao]'); g.wait_for_timeout(300); continue
            if T.get('leilao'): g.click(f"[data-k=s{c['culpado']}]"); g.wait_for_timeout(400); continue
            cid=T['cid']; ult=c['obj']!='reunir' and cid==c['rota'][-1]
            if c['obj']=='reunir':
                falta=[x for x in c['rota'] if x not in T['itens']]
                if cid in falta: j=[i for i,w in enumerate(c['gente'][cid]) if w.get('peca')][0]; g.click('[data-k=abcidade]'); g.click(f'[data-k=l{j}]'); g.wait_for_timeout(300); continue
                alvo=falta[0]; i=[x for x in c['nos'] if x!=cid]; i=c['voos'][cid].index(alvo)
            else:
                pode=c['obj'] in('prender','traidor') and T['mandado']!=c['culpado'] and not c.get('tribunal') and not c.get('pane')
                if pode:
                    g.click('[data-k=absuspeitos]'); g.wait_for_timeout(150)
                    if g.locator('[data-a=manual]').count() and not g.locator('[data-a=limpa]').is_visible(): g.click('[data-a=manual]')
                    if g.locator('[data-a=limpa]').count(): g.click('[data-a=limpa]')
                    g.wait_for_timeout(120); g.click(f"[data-k=s{c['culpado']}]"); g.wait_for_timeout(300); continue
                if ult:
                    j=[i for i,w in enumerate(c['gente'][cid]) if w.get('fim')][0]; g.click('[data-k=abcidade]'); g.click(f'[data-k=l{j}]'); g.wait_for_timeout(250)
                    if g.locator('.indaga:not(.depois) [data-k=qonde]').count(): g.click('[data-k=qonde]')
                    g.wait_for_timeout(350); continue
                i=c['voos'][cid].index(c['rota'][c['rota'].index(cid)+1])
            g.click('[data-k=abmapa]'); g.wait_for_timeout(150); g.click(f'[data-k=v{i}]'); g.wait_for_timeout(950)
            if g.locator('[data-k=pula]').count(): g.click('[data-k=pula]'); g.wait_for_timeout(200)
        raise Exception('não acabou')
    # criar um caso, provar e mandar por link
    A=novo('Tiago','aaaaaaaaaa'); foto(A,'300-casa'); A.click('[data-g=criarCaso]'); A.wait_for_selector('.caseiro'); assert A.locator('[data-c=mandaCaso]').count()==0
    A.fill('[data-ed=t]','O mistério do <bolo>'); A.fill('[data-ed=tes]','a receita do bolo de cenoura'); A.fill('[data-ed=abre]','Sumiu ontem, na hora do café.'); A.fill('[data-ed=fecha]','O bolo está salvo!'); A.fill('[data-ed=niver]','Duda'); A.fill('[data-ed=nomes]','Vó Lina, Tio Beto')
    A.click('[data-k=ac]'); A.click('.listaC button >> nth=3'); [A.click('[data-k=sc]') for _ in range(3)]; A.click('[data-k=cu4]'); A.click('[data-k=exmentira]'); A.click('[data-k=excena]'); foto(A,'301-criar'); assert A.locator('[data-k=exblefe]').count()==0
    A.click('[data-k=mc]'); A.wait_for_timeout(300); link=re.search(r'http\S+#caso=\S+',A.evaluate('window.__clip')).group(0); print('link do caso com',len(link),'letras')
    A.click('[data-k=vc]'); A.wait_for_selector('.briefing',timeout=5000); assert 'Vó Lina' not in A.inner_text('.briefing'); foto(A,'302-prova'); e1=est(A)
    B=novo('Bia','bbbbbbbbbb',link); B.wait_for_selector('.recado'); assert 'Tiago criou um caso' in B.inner_text('.recado') and 'aniversário de Duda' in B.inner_text('.recado') and B.locator('.recado bolo').count()==0; foto(B,'303-convite',False)
    B.click('[data-g=aceitaCaso]'); B.wait_for_selector('.briefing'); e2=est(B); assert e1['caso']['rota']==e2['caso']['rota'] and e2['caso']['culpado']==4 and len(e2['caso']['rota'])==4, (e1['caso']['rota'],e2['caso']['rota']); assert e1['caso']['reg']==e2['caso']['reg'] and json.dumps(e1['caso'])!=json.dumps(e2['caso']), 'a mesma viagem, com gente e pistas de cada um'; B.click('[data-k=comeca]'); B.click('[data-k=l0]'); assert re.search('Vó Lina|Tio Beto',B.inner_html('.corpoR')), B.inner_text('.corpoR')
    fim=ate_o_fim(B); assert fim['fim']['venceu'] and 'O bolo está salvo!' in B.inner_text('.jornal'); foto(B,'304-jornal-criado'); assert B.evaluate("JSON.parse(localStorage.getItem('miragem-carreira@bbbbbbbbbb')).casos")==10; print('caso criado ok')
    # link estragado não derruba nada
    X=novo('Eva','eeeeeeeeee',U+'#caso=abc'); assert 'não funcionou' in X.inner_text('.recado'); X=novo('Eva','eeeeeeeeee',U+'#torneio=%7B'); assert 'não funcionou' in X.inner_text('.recado'); X=novo('Eva','eeeeeeeeee',U+'#dia=ontem'); assert X.locator('.entradaM').count()
    # torneio
    A.goto(U); A.wait_for_timeout(600); A.click('[data-g=torneio]'); A.wait_for_selector('.caseiro'); A.fill('[data-ed=torneio]','Copa dos primos'); A.click('[data-k=ctrecruta]'); A.click('[data-k=jt0]'); A.wait_for_selector('.briefing'); s1=est(A)['caso']; ate_o_fim(A); A.click('[data-g=torneio]'); A.wait_for_selector('.cincoT'); assert A.locator('.cincoT [disabled]').count()==1; foto(A,'305-torneio'); A.click('[data-k=mt]'); A.wait_for_timeout(200)
    B2=B.context.new_page(); B2.on('pageerror',lambda e:erros.append(('B2',str(e)))); B.close(); B=B2; B.goto(re.search(r'http\S+#torneio=\S+',A.evaluate('window.__clip')).group(0)); B.wait_for_selector('.cincoT',timeout=9000); assert 'Tiago' in B.inner_text('.quadro') and 'Copa dos primos' in B.inner_text('h1'); B.click('[data-k=jt0]'); B.wait_for_selector('.briefing'); s2=est(B)['caso']; assert (s2['obj'],s2['reg'],len(s2['rota']))==(s1['obj'],s1['reg'],len(s1['rota'])) and s2['rota']!=s1['rota'], (s1['rota'],s2['rota']); print('torneio ok')
    # passa e joga
    A.goto(U); A.wait_for_timeout(600); A.click('[data-g=passa]'); A.fill('[data-roda="0"]','Ana'); A.fill('[data-roda="1"]','Beto'); A.check('[data-pequeno="1"]'); foto(A,'306-passa'); A.click('[data-k=crcampanha]'); A.wait_for_selector('.qg'); A.click('[data-k=cont]'); A.wait_for_timeout(500)
    if A.locator('.hq').count(): A.click('[data-a=hq]')
    A.click('[data-k=comeca]'); A.wait_for_selector('.rodaR'); t1=A.inner_text('.rodaR'); A.click('[data-k=abmapa]'); t2=A.inner_text('.rodaR'); assert t1!=t2; foto(A,'307-roda',False)
    T=est(A); c=T['caso']; i=c['voos'][c['rota'][0]].index(c['rota'][1]); A.click(f'[data-k=v{i}]'); A.wait_for_timeout(950)
    if A.locator('[data-k=pula]').count(): A.click('[data-k=pula]')
    A.click('[data-k=absuspeitos]'); A.wait_for_timeout(200); A.locator('.apostaB').first.click(); A.wait_for_timeout(200); assert 'Beto' in A.locator('.apostaB').first.inner_text(); foto(A,'308-apostas'); ate_o_fim(A); assert 'Apostas da mesa' in A.inner_text('.jornal'); print('passa e joga ok:',t1,'/',t2)
    # duelo do dia
    A.goto(U); A.wait_for_timeout(600); A.click('[data-g=direto][data-x=dia]'); A.wait_for_selector('.briefing'); ate_o_fim(A); A.click('[data-a=copia]'); A.wait_for_timeout(200); txt=A.evaluate('window.__clip'); D=novo('Caio','cccccccccc',re.search(r'http\S+#dia=\S+',txt).group(0)); assert 'Tiago' in D.inner_text('.recado'); foto(D,'309-duelo',False); D.click('[data-g=diaDe]'); D.wait_for_selector('.briefing'); ate_o_fim(D); assert 'Quem já jogou este dia' in D.inner_text('.jornal'); print('duelo ok:',txt.split('\n')[0])
    # o ladrão, com dois robôs
    for w,h,n in ((384,853,'cel'),(1180,820,'tab')):
        L=novo('Lia','dddddddddd',U,w,h); L.click('[data-g=ladrao]'); L.wait_for_selector('.lobby'); foto(L,f'310-sala-{n}'); L.click('[data-g=iniciar]'); L.wait_for_selector('.ladraoJ')
        for k in range(80):
            if L.locator('.final').count(): break
            if L.locator('.passoL [data-k=v0]').count() and L.locator('[data-k=foge]').count()==0:
                L.click(f'[data-k=v{k%4}]'); L.wait_for_timeout(100); L.click('[data-k=t0]'); L.click('[data-k=t2]'); L.click('[data-k=t2]') if k%2 else None; L.wait_for_timeout(100)
                if k<3: foto(L,f'311-foge-{n}')
                if L.locator('[data-k=foge][disabled]').count():
                    while L.locator('.falsaL').count(): L.locator('.falsaL button').first.click(); L.wait_for_timeout(60)
                L.click('[data-k=foge]'); L.wait_for_timeout(250); foto(L,f'312-caca-{n}') if k<3 else None
            L.wait_for_timeout(500)
        assert L.locator('.final').count(); foto(L,f'313-fim-{n}'); print('ladrão',n,L.inner_text('.final h2'))
    print('erros:',erros) if erros else print('tudo certo')
except Exception: print('erros até aqui:',erros); raise
finally: srv.terminate()
