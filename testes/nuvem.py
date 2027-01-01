# Progresso na nuvem, com um banco de mentira que segue as regras de testes/nuvem-regras.json. Uso: python3 testes/nuvem.py
import json, os, re, subprocess, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); banco={}; cont={'PUT':0,'GET':0}
class H(BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def fim(self,n,x=None):
        self.send_response(n); [self.send_header(*h) for h in (('Access-Control-Allow-Origin','*'),('Access-Control-Allow-Methods','GET,PUT,DELETE'),('Access-Control-Allow-Headers','content-type'),('Content-Type','application/json'))]; self.end_headers(); self.wfile.write(json.dumps(x).encode())
    def cod(self): m=re.fullmatch(r'/perfis/([^/]+)\.json',self.path); return m and len(m[1])==26 and m[1]
    def do_OPTIONS(self): self.fim(200)
    def do_GET(self): cont['GET']+=1; c=self.cod(); self.fim(200,banco.get(c)) if c else self.fim(401,{'error':'Permission denied'})
    def do_DELETE(self): c=self.cod(); banco.pop(c,None); self.fim(200) if c else self.fim(401)
    def do_PUT(self):
        cont['PUT']+=1; c=self.cod(); x=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        ok=c and set(x)=={'em','d','s'} and isinstance(x['em'],(int,float)) and len(x['d'])<60000 and len(x['s'])<200000
        if ok: banco[c]=x
        self.fim(200 if ok else 401,x if ok else {'error':'Permission denied'})
srv=ThreadingHTTPServer(('127.0.0.1',8171),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
web=subprocess.Popen(['python3','-m','http.server','8170','-d',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); U='http://localhost:8170/?nuvem=http://localhost:8171'; er=[]
CAR={'casos':9,'selos':['paris'],'est':{'primeiro':3},'viu':['assunto'],'presos':[1]}
def aba(b,perfil=True):
    c=b.new_context(viewport={'width':384,'height':712}); 
    if perfil: c.add_init_script("if(!localStorage.getItem('miragem-perfis')){localStorage.setItem('miragem-perfis',JSON.stringify([{id:'aaaaaaaaaa',nome:'Bia',avatar:'🐼'}]));localStorage.setItem('miragem-atual','aaaaaaaaaa');localStorage.setItem('miragem-carreira@aaaaaaaaaa',JSON.stringify("+json.dumps(CAR)+"))}")
    g=c.new_page(); g.add_init_script("setInterval(()=>document.querySelector('.filmeF [data-k=ffecha]')?.click(),150)"); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)"); g.on('pageerror',lambda e:er.append(str(e))); g.on('dialog',lambda d:d.accept()); return c,g
car=lambda g:g.evaluate("JSON.parse(localStorage.getItem('miragem-carreira@aaaaaaaaaa'))")
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); cA,A=aba(b); A.goto('http://localhost:8170/'); A.wait_for_selector('.entradaM'); A.click('.eu'); assert A.locator('.nuvemP').count()==0; print('sem endereço, a nuvem não aparece')
    A.goto(U); A.wait_for_selector('.entradaM'); A.wait_for_timeout(300); assert not banco and cont['GET']==0; A.click('.eu'); A.click('.nuvemP'); A.wait_for_selector('.nuvemP[aria-pressed=true]'); assert len(banco)==1; cod=list(banco)[0]; print('perfil guardado')
    os.makedirs(R+'/testes/fotos',exist_ok=True); A.screenshot(path=R+'/testes/fotos/400-nuvem.png')
    # outro aparelho abre o link
    cB,B=aba(b,False); B.goto(U+'#nuvem='+cod); B.wait_for_selector('[data-g=trazer]'); assert 'Bia' in B.inner_text('h1'); B.screenshot(path=R+'/testes/fotos/401-nuvem-trazer.png'); B.click('[data-g=trazer]'); B.wait_for_selector('.entradaM'); assert car(B)['casos']==9 and car(B)['est']=={'primeiro':3}; print('perfil no outro aparelho')
    # começa um caso no primeiro, sai, e o segundo continua de onde parou
    A.click('[data-g=casa]') if A.locator('[data-g=casa]').count() else None; A.click('[data-g=direto][data-x=campanha]'); A.wait_for_selector('.qg'); A.click('[data-k=cont]'); A.wait_for_selector('.hq, .briefing'); A.locator('[data-a=hq]').count() and A.click('[data-a=hq]'); A.click('[data-k=comeca]'); A.click('[data-k=l0]'); A.wait_for_timeout(500); onde=A.inner_text('.placaC b'); A.click('.marca-site'); A.wait_for_selector('.entradaM'); A.wait_for_timeout(5200)
    B.reload(); B.wait_for_timeout(1500); assert 'Continuar' in B.inner_text('.modosM'),B.inner_text('.modosM'); B.click('[data-g=retoma]'); B.wait_for_timeout(1200); B.screenshot(path='/tmp/nb.png'); B.locator('[data-k=comeca]').count() and B.click('[data-k=comeca]'); B.wait_for_selector('.placaC',timeout=5000); assert B.inner_text('.placaC b')==onde; assert B.locator('.lugares .ja').count() or B.locator('[data-a=reve]').count(); print('caso continuado em',onde)
    # cada um avança num lado, sem internet no meio: fica o melhor dos dois
    B.click('.marca-site'); B.wait_for_selector('.entradaM'); B.wait_for_timeout(500); cB.set_offline(True)
    B.evaluate("(async()=>{const {guarda}=await import(document.querySelector('script[type=module]').src.replace('app.js','perfis.js'));})()")
    for g,x in ((A,{'casos':12,'est':{'primeiro':3,'olho':2}}),(B,{'casos':10,'est':{'primeiro':3,'balao':1}})): g.evaluate("x=>{const k='miragem-carreira@aaaaaaaaaa';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),...x}))}",x)
    A.reload(); A.wait_for_timeout(1500); cB.set_offline(False); B.reload(); B.wait_for_timeout(1500); A.reload(); A.wait_for_timeout(1500)
    for g in (A,B): c=car(g); assert c['casos']==12 and c['est']=={'primeiro':3,'olho':2,'balao':1},c
    print('juntou os dois lados'); n=cont['PUT']
    for g in (A,B,A,B): g.reload(); g.wait_for_timeout(700)
    assert cont['PUT']==n,(n,cont['PUT']); print('sem novidade, ninguém escreve')
    # desistir do caso num aparelho tira do outro
    A.evaluate("localStorage.setItem('miragem-salvo@aaaaaaaaaa','{}')"); A.reload(); A.wait_for_timeout(1500); B.reload(); B.wait_for_timeout(1500); assert B.evaluate("localStorage.getItem('miragem-salvo@aaaaaaaaaa')")=='{}'; print('caso encerrado some dos dois')
    # link errado e sair da nuvem
    cC,C=aba(b,False); C.goto(U+'#nuvem='+'a'*26); C.wait_for_selector('h1'); C.wait_for_timeout(500); assert 'Não achei' in C.inner_text('h1')
    A.click('.eu'); A.click('.nuvemP'); A.wait_for_selector('.nuvemP[aria-pressed=false]'); assert not banco and car(A)['casos']==12; print('fora da nuvem, com o progresso aqui'); b.close()
finally: web.terminate(); srv.shutdown()
assert not er,er; print('tudo certo')
