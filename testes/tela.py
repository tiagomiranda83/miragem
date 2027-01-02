# Joga pela tela com três navegadores. Precisa de: pip install playwright (e "playwright install chromium") e npm install peer.
# Uso: python3 testes/tela.py [caminho do comando peerjs]. As fotos ficam em testes/fotos (fora do git).
import json, re, subprocess, time, sys, os
from playwright.sync_api import sync_playwright
def conv(g,sel,q='onde'): # chega ao lugar e, quando há o que perguntar, escolhe a pergunta
    g.click(sel); g.wait_for_timeout(200)
    if g.locator(f'[data-k=q{q}]').count() and g.locator('.indaga:not(.depois)').count(): g.click(f'[data-k=q{q}]'); g.wait_for_timeout(150)
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F=R+'/testes/fotos'; os.makedirs(F,exist_ok=True); PEER=sys.argv[1] if len(sys.argv)>1 else 'peerjs'
ps=[subprocess.Popen(['python3','-m','http.server','8123','-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL),
    subprocess.Popen([PEER,'--port','9123','--host','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)]
time.sleep(2)
U='http://localhost:8123/?servidor=localhost:9123'
erros=[]; cenas=set()
# os números abaixo são os dos 28 capítulos de antes; aqui viram a posição de hoje
CAPS=json.loads(subprocess.check_output(['node','-e',"import('%s/js/miragem/campanha.js').then(m=>console.log(JSON.stringify(Array.from({length:28},(_,i)=>{const n=m.posicao(m.idDe(String(i)));return [n,m.CAPITULOS[n].temp]}))))"%R]))
def vai(g): # passa pelos quadrinhos, se houver, e aceita o caso
    g.wait_for_selector('.hq, .briefing'); g.locator('[data-a=hq]').count() and g.click('[data-a=hq]'); g.click('[data-k=comeca]')
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-features=WebRtcHideLocalIpsWithMdns'])
    def novo(nome,larg=390,alt=844,url=U):
        g=b.new_context(viewport={'width':larg,'height':alt}).new_page(); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)")
        g.on('pageerror',lambda e:erros.append((nome,str(e)))); g.on('console',lambda m:erros.append((nome,m.text)) if m.type=='error' else None)
        g.add_init_script("setInterval(()=>{document.querySelector('.filmeF [data-k=ffecha]')?.click()},150);"); g.on('dialog',lambda d:d.accept()); g.goto(url); return g
    def perfil(g,nome): g.fill('dialog input[name=nome]',nome); g.click('dialog .bt:not(.claro)')
    def foto(g,n,full=True): g.wait_for_timeout(350); g.screenshot(path=f'{F}/{n}.png',full_page=full)
    def larg(g,n):
        w=g.evaluate('[document.documentElement.scrollWidth,innerWidth]')
        if w[0]>w[1]: erros.append((n,'estoura largura',w))
    est=lambda g=None:(g or A).evaluate("JSON.parse(sessionStorage.getItem('miragem-dono'))")
    # entrada em varios tamanhos, sozinho, direto para a historia
    for t in (320,390,920,1280): g=novo(f'casa{t}',t,800); foto(g,f'100-casa-{t}',False); larg(g,f'casa{t}')
    g.click('[data-g=direto][data-x=campanha]'); perfil(g,'Ana'); g.click('[data-k=cont]'); vai(g); g.wait_for_selector('.lugares'); g.click('[data-g=visual]'); g.click('[data-aj=aba][data-x=visual]'); foto(g,'101-cores',False); g.locator('input[name=paleta][value=giz]').evaluate('e=>e.click()'); g.click('#visual header .bt'); foto(g,'102-giz')
    g.click('[data-g=sair]'); g.wait_for_selector('.modosM'); g.click('[data-g=direto][data-x=dia]'); g.wait_for_selector('.briefing'); assert re.search(r'\d\d?/\d\d?/20\d\d',g.inner_text('.briefing h2')); print('entrada direta ok')
    # sala com tres pessoas
    A=novo('A',1280,800); A.click('[data-g=abrir]'); perfil(A,'Pai'); A.click('[data-g=convidar]'); A.wait_for_selector('.convite strong',timeout=15000); cod=A.inner_text('.convite strong')
    B=novo('B'); B.fill('#cod',cod); B.click('.entrada .bt'); perfil(B,'Bia'); C=novo('C',url=U+'#sala='+cod); perfil(C,'<b>Léo'); A.wait_for_selector('.turma li:nth-child(3)',timeout=20000); print('sala',cod)
    LET=lambda n: len(n.replace(' ',''))
    def quadro(): return est()['e']
    def acusa(g,i): # quem não combina com as pistas fica recolhido
        g.wait_for_timeout(200)
        if not g.locator(f'[data-k=s{i}]').count() and g.locator('[data-k=verFora]').count(): g.click('[data-k=verFora]')
        g.click(f'[data-k=s{i}]')
    def passo(g):
        e=quadro(); T=e['times']['todos']; c=e['caso']; cid=T['cid']; vis=T['visto'].get(cid,[])
        if g.locator('[data-k=comeca], [data-a=hq]').count(): vai(g)
        g.wait_for_selector('.abasR',timeout=9000)
        if T.get('chefe'): g.wait_for_selector('.chefeF',timeout=9000); g.click('[data-k=chnao]'); return
        if T.get('fuga'): # alguém se soltou: um lance, e o caso acaba
            g.wait_for_selector('.ultU',timeout=9000); foto(g,'ultima',False); g.click(f"[data-k=fu{T['fuga']['certa']}]"); g.wait_for_timeout(250); return
        if T.get('sala'): # a conversa depois da prisão: ouve e escolhe
            S=T['sala']; g.wait_for_selector('.salaI',timeout=9000); foto(g,'conversa',False); g.click('[data-k=siF]' if S['r']>2 else f"[data-k=si{S['q'][S['r']]['k']}]"); g.wait_for_timeout(250); return
        if T.get('impr'): g.wait_for_selector('.imprF',timeout=9000); g.click(f"[data-k=im{T['impr']['certa']}]"); return
        def aba(k): g.click(f'[data-k=ab{k}]')
        def voa(x):
            aba('mapa'); nomes=g.locator('[data-k^=v]').evaluate_all("e=>e.filter(x=>/^v[0-9]+$/.test(x.dataset.k)).map(x=>[x.dataset.k,x.querySelector('b').innerText])")
            alvo=[k for k,n in nomes if n==NOME[x]][0]; g.click(f'[data-k={alvo}]'); g.wait_for_function("c=>JSON.parse(sessionStorage.getItem('miragem-dono')).e.times.todos.cid===c",arg=x) if g is A else g.wait_for_timeout(300); g.wait_for_timeout(3500)
        if T.get('leilao'): aba('suspeitos'); acusa(g,c['culpado']); return
        if c['obj']=='reunir':
            falta=[x for x in c['rota'] if x not in T['itens'] and not any(h[0]==x and h[1]<=T['t'] for h in c.get('hugo') or [])]
            if cid in falta: k=[i for i in range(len(c['gente'][cid])) if c['gente'][cid][i].get('peca')][0]; aba('cidade'); conv(g,f'[data-k=l{k}]'); return
            return voa(falta[0])
        i=c['rota'].index(cid); ult=i==len(c['rota'])-1
        if ult and c['obj']!='autenticar' and T['mandado'] is None:
            aba('suspeitos'); acusa(g,c['culpado']); return
        if ult: k=[j for j in range(len(c['gente'][cid])) if c['gente'][cid][j].get('fim')][0]; aba('cidade'); conv(g,f'[data-k=l{k}]'); return
        cena=(c.get('cena') or {}).get(cid); feita=(T.get('cenas') or {}).get(cid,{}).get('ok')
        if cena and not feita: # resolve a cena tocando nela, como a pessoa faria
            aba('cidade'); g.wait_for_selector('.atoC',timeout=9000); foto(g,f"cena-{cena['k']}"); larg(g,'cena')
            for y in (cena['certa'] if isinstance(cena['certa'],list) else [cena['certa']]):
                if cena['k']=='praca': g.evaluate("y=>[...document.querySelectorAll('.alguemP')].find(x=>x.dataset.m===JSON.stringify({cena:y})).dispatchEvent(new MouseEvent('click',{bubbles:true}))",y)
                elif cena['k']=='flagra': g.evaluate("y=>document.querySelector(`[data-k=pp${y}]`).dispatchEvent(new MouseEvent('click',{bubbles:true}))",y); g.click('[data-k=cliqueP]')
                else: g.click(f'[data-k=cn{y}]')
                g.wait_for_timeout(400)
            g.wait_for_selector('.fimC',timeout=9000); cenas.add(cena['k']); return
        k=([j for j in range(len(c['gente'][cid])) if c['gente'][cid][j].get('p') and not c['gente'][cid][j].get('mente')] or [j for j in range(len(c['gente'][cid])) if c['gente'][cid][j].get('p')])[0]
        if k not in vis and not feita: aba('cidade'); conv(g,f'[data-k=l{k}]'); return
        # o pedido vale em qualquer fórum do caminho que aceite aquela hora e aquelas pistas; em Ninho Alto são três balcões, e fica para a próxima
        if c['obj']=='prender' and c.get('tribunal') and T['mandado'] is None and (cid in ('altavigia','mirapasso','selene') or (cid=='portobruma' and T['t']%24<14) or (cid=='santelmo' and len({n['a'] for n in T['notas'] if n.get('a')})>=3)): aba('suspeitos'); acusa(g,c['culpado']); return
        voa(c['rota'][i+1])
    import subprocess as sp, json as js_
    NOME=js_.loads(sp.check_output(['node','--input-type=module','-e',"import {TODAS} from '"+R+"/js/miragem/imaginario.js';console.log(JSON.stringify(Object.fromEntries(TODAS.map(x=>[x.id,x.nome]))))"]))
    foto(A,'200-lobby'); A.locator('[data-k=oordemtodos]').evaluate('e=>e.click()'); A.click('[data-g=iniciar]'); B.wait_for_selector('.qg'); foto(A,'201-qg'); foto(B,'202-qg-cel'); larg(B,'qg')
    def cap(n,quem=None):
        g=quem or A; n,tt=CAPS[n]; g.click(f'[data-k=t{tt}]'); g.click(f'[data-k=cap{n}]'); [(x.wait_for_selector('.hq, .briefing'), x.locator('[data-a=hq]').count() and x.click('[data-a=hq]')) for x in (A,B)]; B.wait_for_selector('.briefing')
    def ate_o_fim(fotos={}):
        p=0
        while not A.locator('.jornal').count() and p<60:
            p+=1; passo(A if p%2 else B); A.wait_for_timeout(260)
            for q,(g,nome) in list(fotos.items()):
                if p==q: g.locator('[data-k=comeca], [data-a=hq]').count() and vai(g); g.wait_for_selector('.abasR',timeout=9000); foto(g,nome); larg(g,nome)
        assert A.locator('.jornal').count(),'nao acabou'; return A.inner_text('.final h2')
    cap(0,B); foto(B,'203-briefing-cel'); larg(B,'briefing'); foto(A,'204-briefing'); print(ate_o_fim({1:(B,'205-cidade'),4:(B,'206-segunda')})); foto(A,'207-jornal'); foto(B,'208-jornal-cel'); larg(B,'jornal')
    assert B.evaluate("JSON.parse(localStorage.getItem('miragem-carreira@'+sessionStorage.getItem('miragem-atual'))).est['primeiro']")>0; print('estrela guardada')
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); foto(A,'209-qg2'); assert A.inner_text('.heroiQ h2') in ('O cartão do olho','Outra vez o olho','Assinado: um olho')
    cap(4); vai(A); vai(B)
    c=quadro()['caso']; ci=[(x,j) for x in c['rota'][:-1] for j in range(len(c['gente'][x])) if c['gente'][x][j].get('cif')]
    print(ate_o_fim({9:(B,'210-cap5')})); A.click('[data-g=iniciar]'); A.wait_for_selector('.qg')
    # bilhete cifrado: roda no caderno
    for z in range(40):
        cap(4); c=quadro()['caso']; x0=c['rota'][0]; q=[j for j in range(len(c['gente'][x0])) if c['gente'][x0][j].get('cif',{}).get('t')=='cesar']
        if q: break
        A.click('[data-g=parar]'); A.wait_for_selector('.lobby'); A.click('[data-g=iniciar]'); A.wait_for_selector('.qg')
    vai(B); conv(B,f'[data-k=l{q[0]}]'); B.wait_for_selector('.rodaC'); 
    al=lambda t:''.join(__import__('unicodedata').normalize('NFD',t).encode('ascii','ignore').decode().upper())
    for z in range(12):
        if B.inner_text('.palco output')==al(NOME[c['rota'][1]]): break
        B.click('.palco [data-k^="r+"]')
    assert B.inner_text('.palco output')==al(NOME[c['rota'][1]]); foto(B,'211-cifra'); larg(B,'cifra'); print('roda de cifras ok')
    B.click('[data-k=abcaderno]'); B.fill('[data-k=anota]','Ninho Alto: juiz ruim!'); B.wait_for_timeout(100); assert 'Ninho Alto' in B.evaluate("localStorage.getItem('miragem-anotacoes@'+sessionStorage.getItem('miragem-atual'))"); B.click('[data-a=risca]'); assert B.locator('.riscada').count()==1; foto(B,'212-caderno'); larg(B,'caderno')
    volta=lambda:(A.click('[data-g=parar]'),A.wait_for_selector('.lobby'),A.click('[data-g=iniciar]'),A.wait_for_selector('.qg'),B.wait_for_selector('.qg'))
    volta(); cap(7); foto(B,'213-brief-leilao'); 
    r=ate_o_fim({2:(B,'214-c8')}) if False else None
    p=0
    while not quadro()['times']['todos'].get('leilao') and p<30: p+=1; passo(A); A.wait_for_timeout(200)
    A.wait_for_selector('.pecas .bt'); vai(B); B.wait_for_selector('.abasR'); B.click('[data-k=absuspeitos]'); foto(A,'215-leilao'); foto(B,'216-leilao-cel'); larg(B,'leilao'); passo(A); A.wait_for_selector('.jornal'); foto(A,'217-jornal-peca'); assert 'recuperada' in A.inner_text('.final h2'); print('leilao ok')
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); cap(8); foto(A,'218-brief-reunir'); vai(A); vai(B); A.click('[data-k=abmapa]'); B.click('[data-k=abmapa]'); foto(A,'219-reunir-mapa'); foto(B,'220-reunir-cel'); larg(B,'reunir'); r=ate_o_fim(); print(r); foto(A,'221-jornal-reunir')
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); cap(11); foto(B,'222-brief-teo'); vai(A); vai(B); conv(A,'[data-k=l0]'); A.click('[data-k=abmapa]'); A.locator('.mandaT').first.click(); A.wait_for_timeout(300); foto(A,'223-teo'); assert 'Téo' in A.inner_text('.extrasR'); B.click('[data-k=abmapa]'); foto(B,'224-teo-cel'); larg(B,'teo'); A.click('[data-k=abcidade]'); 
    for z in range(9):
        if quadro()['times']['todos']['par']['em']==0: break
        A.click('[data-k=espera]'); A.wait_for_timeout(120)
    assert quadro()['times']['todos']['notas'][-1].get('par'); foto(A,'225-teo-resposta'); print('parceiro ok'); print(ate_o_fim())
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); cap(18); foto(A,'226-brief-juiz'); foto(B,'227-brief-juiz-cel'); vai(A); A.click('[data-k=absuspeitos]'); A.locator('.ganguE article button').first.click(); A.wait_for_selector('#aviso.mostra'); foto(A,'228-tribunal'); A.click('[data-k=abmapa]'); foto(A,'229-ilhas'); A.click('[data-k=abalmanaque]'); foto(A,'230-almanaque',False)
    p=0
    while not A.locator('.jornal').count() and p<40:
        p+=1; passo(A); A.wait_for_timeout(300)
        if p==6: A.wait_for_selector('.abasR',timeout=9000); foto(A,'231-pais')
    print('tribunal:',A.inner_text('.final h2'))
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); cap(24); vai(A); vai(B); passo(A); A.wait_for_timeout(300); A.click('.assuntosP button >> nth=0'); A.wait_for_selector('.ditoA'); A.click('[data-k=absuspeitos]'); A.locator('[data-k=usa]').count() and A.click('[data-k=usa]'); assert re.search(r'Sobram? \d+ de 8',A.inner_text('.contaF')),A.inner_text('.contaF'); foto(A,'232-traidor'); B.click('[data-k=absuspeitos]'); foto(B,'233-traidor-cel'); larg(B,'traidor'); print(ate_o_fim())
    A.click('[data-g=iniciar]'); A.wait_for_selector('.qg'); cap(23); vai(A); foto(A,'234-telefone')
    b.close()
finally:
    [x.terminate() for x in ps]
if erros: print('ERROS',*erros,sep='\n'); sys.exit(1)
print('cenas tocadas:',*sorted(cenas)); print('tudo certo')
