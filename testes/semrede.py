# O jogo abre e joga sem internet depois da primeira visita. Uso: python3 testes/semrede.py
import os, shutil, tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=tempfile.mkdtemp(); COPIA=D+'/c'; shutil.copytree(R,COPIA,ignore=shutil.ignore_patterns('.git','fotos'))
import subprocess,time
from playwright.sync_api import sync_playwright
subprocess.run(['bash',COPIA+'/testes/publicar.sh','x'],env={**os.environ,'SO_CARIMBO':'1'},check=True,stdout=subprocess.DEVNULL)
srv=subprocess.Popen(['python3','-m','http.server','8139','-d',COPIA],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':740}); g=c.new_page(); g.add_init_script("setInterval(()=>document.querySelector('.filmeF [data-k=ffecha]')?.click(),150)"); g.add_init_script("setInterval(()=>document.querySelector('.maisM')?.setAttribute('open',''),60)"); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://localhost:8139/?sw'); g.wait_for_timeout(2500)
    print(g.evaluate("navigator.serviceWorker.ready.then(async()=>{for(let i=0;i<30;i++){const k=await caches.keys();const n=(await (await caches.open(k[0])).keys()).length;if(n>150)break;await new Promise(r=>setTimeout(r,300))}const k=await caches.keys();return [k,(await (await caches.open(k[0])).keys()).length]})"))
    srv.terminate(); time.sleep(.5); c.set_offline(True); g.goto('http://localhost:8139/?sw'); g.wait_for_selector('.entradaM',timeout=9000); g.fill('dialog input[name=nome]','Ana') if g.locator('dialog[open]').count() else None
    g.click('[data-g=direto][data-x=dia]'); g.fill('dialog input[name=nome]','Ana'); g.click('dialog .bt:not(.claro)'); g.wait_for_selector('.briefing',timeout=9000); g.click('[data-k=comeca]'); g.wait_for_selector('.lugares'); print('sem internet:', g.inner_text('.placaC')); g.goto('http://localhost:8139/?sw'); g.click('[data-g=criarCaso]'); g.wait_for_selector('.caseiro',timeout=9000); print('editor sem internet ok', er); b.close()
finally: srv.terminate(); shutil.rmtree(D,ignore_errors=True)
