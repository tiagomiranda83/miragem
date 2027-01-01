# Casos especiais no navegador: dois aparelhos na praça em dupla e em Miragem contra Avesso, e um aparelho só nos outros.
# Uso: python3 testes/especiais.py [caminho do comando peerjs]
import json, subprocess, sys, time, os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PEER=sys.argv[1] if len(sys.argv)>1 else 'peerjs'
ps=[subprocess.Popen(['python3','-m','http.server','8127','-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL),subprocess.Popen([PEER,'--port','9127','--host','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)]
time.sleep(2); U='http://localhost:8127/?servidor=localhost:9127'; erros=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-gpu','--disable-webgl','--disable-webgl2','--disable-3d-apis','--disable-features=WebRtcHideLocalIpsWithMdns'])
    def novo(nome,larg=390,alt=780,url=U):
        g=b.new_context(viewport={'width':larg,'height':alt}).new_page(); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)"); g.on('pageerror',lambda e:erros.append((nome,str(e)))); g.on('console',lambda m:erros.append((nome,m.text)) if m.type=='error' else None); g.on('dialog',lambda d:d.accept()); g.goto(url); g.wait_for_timeout(1500); return g
    def perfil(g,nome): g.fill('dialog input[name=nome]',nome); g.click('dialog .bt:not(.claro)')
    def larg(g,n):
        w=g.evaluate('[document.documentElement.scrollWidth,innerWidth]')
        if w[0]>w[1]: erros.append((n,'estoura largura',w))
    dono=lambda g:g.evaluate("JSON.parse(sessionStorage.getItem('miragem-dono'))")['e']
    def toca(g,sel): g.wait_for_selector(sel,timeout=12000); g.evaluate("s=>document.querySelector(s).dispatchEvent(new MouseEvent('click',{bubbles:true}))",sel); g.wait_for_timeout(250)
    # dois aparelhos na praça
    A=novo('A',1180,820); A.click('[data-g=dupla]'); perfil(A,'Pai'); A.click('[data-g=convidar]'); A.wait_for_selector('.convite strong',timeout=15000); cod=A.inner_text('.convite strong')
    B=novo('B'); B.fill('#cod',cod); B.click('.entrada .bt'); perfil(B,'Bia'); A.wait_for_selector('.turma li:nth-child(2)',timeout=20000); A.click('[data-g=iniciar]'); A.wait_for_selector('.duplaD',timeout=20000); B.wait_for_selector('.duplaD',timeout=20000)
    for n in range(6):
        e=dono(A); le,ve=(A,B) if 'p1' in e['le'] else (B,A); le.wait_for_selector('.charadaD',timeout=9000); assert ve.locator('.charadaD').count()==0 and le.locator('.pracaS').count()==0
        t=le.inner_text('.charadaD blockquote'); le.click('[data-k=ma0]'); ve.wait_for_selector('.recadosD',timeout=9000); assert t in ve.inner_text('.recadosD'); larg(A,'dupla A'); larg(B,'dupla B')
        i=[k for k,v in enumerate(e['vagas']) if v[0]=='v' and v[3]==e['alvos'][n]][0]; toca(ve,f'[data-k=pp{i}]'); ve.click('[data-k=esse]'); ve.wait_for_timeout(400)
    A.wait_for_selector('.quemD',timeout=9000); B.wait_for_selector('.quemD',timeout=9000); print('praça em dupla ok')
    # os mesmos dois, cada um na sua equipe
    A.click('[data-g=lobby]'); A.click('[data-k=morastro]'); A.wait_for_timeout(500); A.locator('[data-k=otipolivre]').check(force=True); A.locator('[data-k=omodoequipes]').check(force=True); A.click('[data-g=iniciar]')
    for g in (A,B): g.wait_for_selector('.timeB',timeout=20000)
    tA=dono(A)['lado']['p1']; tB='avesso' if tA=='miragem' else 'miragem'; assert ('da Miragem' in A.inner_text('.timeB'))==(tA=='miragem') and A.inner_text('.timeB')!=B.inner_text('.timeB'); A.click('[data-k=comeca]'); B.click('[data-k=comeca]')
    e=dono(A); certo=e['caso']['rota'][1]; A.click('[data-k=abmapa]'); A.wait_for_timeout(400); i=e['caso']['voos'][e['caso']['rota'][0]].index(certo); A.locator('.voos').locator(f'[data-m*=\'"voa":{i}}}\'], [data-x="{i}"]').first.click(); A.wait_for_timeout(1800)
    e=dono(A); assert e['times'][tA]['cid']==certo and e['times'][tB]['cid']==e['caso']['rota'][0]; B.wait_for_selector('.timeR',timeout=9000); assert 'cidade 2' in B.inner_text('.timeR')
    if A.locator('[data-k=imesp]').count(): A.click('[data-k=imesp]'); A.wait_for_timeout(400)
    A.click('[data-k=abcidade]'); A.wait_for_selector('[data-k=prega]',timeout=9000); A.click('[data-k=prega]'); B.wait_for_selector('.alerta:has-text("horas")',timeout=9000); larg(A,'times A'); larg(B,'times B'); print('miragem contra avesso ok')
    # sozinho: memória e de trás para a frente, no celular do dono (384 x 712)
    C=novo('C',384,712); C.evaluate("localStorage.setItem('miragem-perfis',JSON.stringify([{id:'aaaaaaaaaa',nome:'Vó',avatar:'🐼'}]))"); C.goto(U); 
    if C.locator('[data-g=usar]').count(): C.click('[data-g=usar]')
    for q in ('lapso','inverso'):
        C.wait_for_selector(f'[data-g=especial][data-x={q}]',timeout=9000); C.click(f'[data-g=especial][data-x={q}]'); C.wait_for_selector('.especialE',timeout=15000); larg(C,q); C.click('[data-k=fabre]'); C.wait_for_selector('.filmeF'); C.click('[data-k=fprox]'); C.click('[data-k=ffecha]')
        for _ in range(40):
            e=dono(C)
            if e.get('fim'): break
            if q=='lapso': C.click(f"[data-k=o{e['mala']}]") if e['fase']=='mala' else C.click('[data-k=confere]') if None not in e['ordem'] else C.click(f"[data-k=b{e['pos'].index(e['ordem'].index(None))}]")
            elif e['fase']=='volta': C.click(f"[data-k=v{e['i']}{e['passos'][str(e['i'])]['certa']}]")
            else: t=[x for x in ('onde','quem','porque') if x not in e['fez']][0]; C.click(f"[data-k=r{t}{e['como'][t]['certa']}]")
            C.wait_for_timeout(120)
        C.wait_for_selector('[data-k=ffim]'); larg(C,q+' fim'); C.click('[data-k=ffim]'); C.wait_for_selector('.filmeF'); C.click('[data-k=ffecha]'); C.click('[data-g=sair]'); print(q,'ok')
    car=C.evaluate("JSON.parse(localStorage.getItem('miragem-carreira@aaaaaaaaaa'))"); assert car['conta']['lapso']==1 and car['conta']['inverso']==1 and len(car['museu'])>0
    b.close()
  assert not erros, erros
  print('tudo certo')
finally:
  for x in ps: x.terminate()
