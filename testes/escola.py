# Escola de Agentes, perfis e casos guardados, pela tela. Precisa de: pip install playwright. Uso: python3 testes/escola.py
import subprocess, time, sys, os, json
from playwright.sync_api import sync_playwright
def conv(g,sel,q='onde'): # chega ao lugar e, quando há o que perguntar, escolhe a pergunta
    g.click(sel); g.wait_for_timeout(200)
    if g.locator(f'[data-k=q{q}]').count() and g.locator('.indaga:not(.depois)').count(): g.click(f'[data-k=q{q}]'); g.wait_for_timeout(150)
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F=R+'/testes/fotos'; os.makedirs(F,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8124','-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.5)
U='http://localhost:8124/'; erros=[]
NOME=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {TODAS} from '"+R+"/js/miragem/imaginario.js';console.log(JSON.stringify(Object.fromEntries(TODAS.map(x=>[x.id,x.nome]))))"]))
try:
  with sync_playwright() as p:
    b=p.chromium.launch()
    def aba(c,url=U):
        g=c.new_page(); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)"); g.on('pageerror',lambda e:erros.append(str(e))); g.on('console',lambda m:erros.append(m.text) if m.type=='error' else None); g.on('dialog',lambda d:d.accept()); g.goto(url); return g
    def foto(g,n):
        g.wait_for_timeout(900); g.screenshot(path=f'{F}/{n}.png',full_page=True); w=g.evaluate('[document.documentElement.scrollWidth,innerWidth]')
        if w[0]>w[1]: erros.append((n,'estoura largura',w))
    def perfil(g,nome): g.fill('dialog input[name=nome]',nome); g.click('dialog .bt:not(.claro)')
    quadro=lambda g:g.evaluate("JSON.parse(sessionStorage.getItem('miragem-dono')).e")
    def passo(g,ate_voo=False):
        e=quadro(g); T=e['times']['todos']; c=e['caso']; cid=T['cid']; ir=lambda k:g.click(f'[data-k=ab{k}]')
        def voa(x):
            ir('mapa'); ks=g.locator('[data-k^=v]').evaluate_all("e=>e.filter(x=>/^v[0-9]+$/.test(x.dataset.k)).map(x=>[x.dataset.k,x.querySelector('b').innerText])"); g.click('[data-k=%s]'%[k for k,n in ks if n==NOME[x]][0]); g.wait_for_timeout(3500)
        if c['obj']=='reunir':
            falta=[x for x in c['rota'] if x not in T['itens']]
            if cid in falta: ir('cidade'); return conv(g,'[data-k=l%d]'%[i for i in range(3) if c['gente'][cid][i].get('peca')][0])
            return voa(falta[0])
        i=c['rota'].index(cid); ult=i==len(c['rota'])-1
        if ult and T['mandado'] is None: ir('suspeitos'); return g.click(f"[data-k=s{c['culpado']}]")
        if ult: ir('cidade'); return conv(g,'[data-k=l%d]'%[j for j in range(3) if c['gente'][cid][j].get('fim')][0])
        k=([j for j in range(3) if c['gente'][cid][j].get('p')] or [0])[0]
        if k not in T['visto'].get(cid,[]): ir('cidade'); return conv(g,f'[data-k=l{k}]')
        voa(c['rota'][i+1])
    def joga(g):
        for _ in range(40):
            if g.locator('.jornal').count(): return
            passo(g); g.wait_for_timeout(120)
        raise AssertionError('não acabou')
    # quem já jogava antes dos perfis não perde nada
    v=b.new_context(viewport={'width':390,'height':844}); v.add_init_script("if(!localStorage.getItem('miragem-perfis')){localStorage.setItem('miragem-perfil',JSON.stringify({nome:'Antiga',avatar:'🐼'}));localStorage.setItem('miragem-carreira',JSON.stringify({casos:7,selos:['paris'],presos:[1],est:{0:3,1:2,2:3},leis:[]}));localStorage.setItem('miragem-anotacoes',JSON.stringify('lembrar'))}")
    g=aba(v); assert 'Antiga' in g.inner_text('.eu') and 'capítulo 4' in g.inner_text('.eu'), g.inner_text('.eu'); assert g.inner_text('.principalM b') in ('A noite dos sinos','O roubo das três da manhã','Cinco cidades e um bocejo'); foto(g,'300-casa-antiga'); print('perfil antigo mantido')
    # pessoa nova: a escola vem primeiro
    c=b.new_context(viewport={'width':390,'height':844}); c.grant_permissions(['clipboard-read','clipboard-write']); g=aba(c); foto(g,'301-casa-nova'); g.click('.principalM'); perfil(g,'Bia')
    for n in range(8):
        g.wait_for_selector('.briefing'); foto(g,f'31{n}a-abertura'); g.click('[data-k=comeca]'); g.wait_for_selector('.abasR'); foto(g,f'31{n}b-cidade')
        esperado=[2,3,5,5,5,5,5,5][n]; assert g.locator('.abasR button').count()==esperado
        if n==7: assert not g.locator('.guia').count(); g.click('[data-k=ajuda]'); assert g.locator('.guia').count(); g.click('.guia .discreto')
        passo(g); foto(g,f'31{n}c-conversa'); g.click('[data-k=abmapa]'); foto(g,f'31{n}d-mapa')
        if n==2: g.click('[data-k=absuspeitos]'); foto(g,'312e-suspeitos')
        if n==3: # sai no meio, fecha a aba e continua noutra
            antes=quadro(g)['times']['todos']; g.click('.marca-site'); g.wait_for_selector('.modosM'); foto(g,'313e-casa-continuar'); g.close(); g=aba(c); assert 'Continuar' in g.inner_text('.principalM'); g.click('.principalM'); g.wait_for_selector('.briefing'); assert quadro(g)['times']['todos']==antes; assert 'Continuar' in g.inner_text('[data-k=comeca]'); g.click('[data-k=comeca]'); print('caso retomado')
        joga(g); g.wait_for_timeout(1500); foto(g,f'31{n}f-jornal'); g.click('[data-g=iniciar]')
    g.wait_for_selector('.qg'); foto(g,'320-qg'); g.click('[data-k=tE]'); foto(g,'321-qg-escola'); assert '8' not in g.inner_text('[data-k=tE] span') and 'completa' in g.inner_text('[data-k=tE]'); print('formatura ok')
    # segundo perfil começa do zero e não mexe no primeiro
    g.click('[data-g=sair]'); g.wait_for_selector('.modosM'); foto(g,'322-casa-formada'); assert g.locator('[data-x=escola]').count()==0
    g.click('.eu'); g.click('[data-g=novoPerfil]'); perfil(g,'Léo'); g.wait_for_selector('.modosM'); assert 'Comece aqui' in g.inner_text('.principalM')
    g.click('[data-x=dia]'); g.click('[data-k=comeca]'); g.click('.marca-site'); g.wait_for_selector('.modosM'); assert 'Continuar' in g.inner_text('.modosM')
    g.click('.eu'); foto(g,'323-perfis'); g.click('.usaP:has-text("Bia")'); assert 'Continuar' not in g.inner_text('.modosM'); print('perfis separados')
    # nova visita com dois perfis: pergunta quem é
    h=aba(c); h.wait_for_selector('.perfisT'); h.set_viewport_size({'width':1280,'height':800}); foto(h,'324-quem-joga'); h.click('.usaP:has-text("Bia")'); foto(h,'325-casa-larga'); h.click('[data-x=campanha]'); h.wait_for_selector('.qg'); foto(h,'326-qg-largo'); h.close()
    # levar para outro aparelho
    g.click('.eu'); g.click('li:has-text("Bia") [data-g=levar]'); g.wait_for_timeout(300); link=g.evaluate('navigator.clipboard.readText()'); print('link com',len(link),'letras')
    d=b.new_context(viewport={'width':390,'height':844}); g2=aba(d,link); g2.wait_for_selector('[data-g=trazer]'); foto(g2,'327-trazer'); g2.click('[data-g=trazer]'); assert 'Bia' in g2.inner_text('.eu') and g2.locator('[data-x=escola]').count()==0
    x=aba(d,U+'#perfil=xx'); assert 'não funcionou' in x.inner_text('h1'); print('perfil levado')
    # apagar
    g.click('li:has-text("Léo") [data-g=apagar]'); assert g.locator('.usaP').count()==2 and not g.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('miragem-salvo@')).length>1"); print('perfil apagado')
    b.close()
finally: srv.terminate()
if erros: print('ERROS',*erros,sep='\n'); sys.exit(1)
print('tudo certo')
