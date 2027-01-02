// Motor das cenas: ilumina em WebGL os mesmos desenhos de cenario.js. O céu, as nuvens, a água, a chuva
// e o globo dos voos são calculados aqui. Quem não tem WebGL 2 (ou escolhe "Leves") vê a cena em SVG.
import { clima, ehNoite, partes, vistaDe } from './cenario.js?v=9b893730';
import { LUGAR } from './miragem/imaginario.js?v=9b893730';
import { TERRA, absoluto, volta } from './dados/mapa.js?v=9b893730';

const menosMov = matchMedia('(prefers-reduced-motion: reduce)'), calmo = { get matches() { return menosMov.matches || document.documentElement.classList.contains('calmo'); } };
let gl = null, tela = null, prog = {}, ruido = null, mundo = null, escala = 1, lentos = 0, ultimo = 0, quebrou = false, sofre = 0, semDesistir = false;
export const podeGL = () => { if (quebrou) return false; if (gl) return !gl.isContextLost(); try { liga(); } catch (e) { console.warn('cenas leves:', e.message); gl = null; quebrou = true; } return !!gl; };

const VERT = '#version 300 es\nin vec2 a;out vec2 q;void main(){q=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const COMUM = `#version 300 es
precision highp float;in vec2 q;out vec4 cor;uniform sampler2D N;uniform float T;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){return textureLod(N,p,0.).r;}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+.17;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.57;for(int i=0;i<3;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+.17;a*=.5;}return s;}
`;
const CENA = COMUM + `
uniform sampler2D L,M,F,E;uniform vec4 V;uniform vec2 par,sol,lua;uniform vec3 cz,cm,ch,cs,ca,solo;uniform float forca,noite,nub,chuva,neve,nevoa,agua,poeira,aurora,rua,baixo,nit,dentro,topo,acesa;
vec4 tx(sampler2D s,vec2 p,float l){if(p.y<0.)return vec4(0.);return textureLod(s,clamp(p/vec2(800.,400.),.0008,.9992),max(l,nit));}
vec2 nuv(vec2 p){float z=1./(max(.0,292.-p.y)*.0042+.16);return vec2((p.x-400.)*.0011*z,z*.30)+vec2(T*.0011,T*.0004);}
float dens(vec2 u){float d=fbm(u+.09*vec2(n2(u*1.7),n2(u*1.3+.4)));return smoothstep(.62-nub*.30,.86-nub*.22,d);}
vec3 ceu(vec2 p){
  float y=clamp(p.y/300.,-1.6,1.);vec3 c=y<.5?mix(cz,cm,smoothstep(-.45,.5,y)):mix(cm,ch,smoothstep(.5,1.,y));
  if(noite>.01){vec2 g=p*.17;vec2 id=floor(g);float r=h1(id);vec2 o=vec2(h1(id+7.),h1(id+3.))*.7+.15;float d=length(fract(g)-o);float br=step(.86,r)*(.35+.65*fract(r*57.));
    float via=smoothstep(.42,.75,fb3(p*.0016+vec2(.3)))*smoothstep(150.,20.,abs(p.y+p.x*.32-190.));
    c+=noite*(br*smoothstep(.13,.0,d)*(.65+.35*sin(T*(1.+r*3.)+r*90.))*vec3(.95,.97,1.)+via*vec3(.10,.11,.19));c*=1.;
    float ld=length(p-lua);float disco=smoothstep(20.6,19.4,ld);float vl=smoothstep(.5,.95,noite);vec3 lc=vec3(1.,.96,.84)*(.82+.25*fb3(p*.012));c=mix(c,lc,disco*vl);c+=vl*vec3(.55,.6,.85)*(exp(-ld*.022)*.38+exp(-ld*.09)*.3);}
  float sd=length(p-sol);float dia=1.-noite;c+=dia*cs*(exp(-sd*.011)*.34+exp(-sd*.035)*.38);c=mix(c,vec3(1.,.985,.93)*mix(vec3(1.),cs,.35)*1.12,dia*smoothstep(26.,23.5,sd));
  if(aurora*noite>.01){float s=0.;for(int i=0;i<3;i++){float k=float(i);float w=p.x*.0032+k*.37;float base=95.+k*26.+70.*(n2(vec2(w*.35+T*.004,k*.2))-.5)*2.;float d=(base-p.y);float r=.55+.9*n2(vec2(w*2.6+T*.012,.5+k*.1));s+=smoothstep(-6.,8.,d)*exp(-max(d,0.)*.017)*r*(1.-.25*k);}
    c+=aurora*noite*s*mix(vec3(.12,.85,.55),vec3(.45,.3,.95),clamp((150.-p.y)/190.,0.,1.))*.62;}
  float hz=smoothstep(296.,215.,p.y);vec2 u=nuv(p);float d=dens(u);
  if(d*hz>.003){vec2 ls=mix(sol,lua,noite);vec2 dir=normalize(ls-p+.001)*vec2(1.,-1.);float s=(dens(u+dir*.018)+dens(u+dir*.045))*.5;float lum=exp(-s*1.5);
    vec3 base=mix(cm*.72+ca*.16,cs*1.04+.05,lum)*mix(1.,.36,noite);base=mix(base,mix(ch,cm,.4),.28*(1.-noite));base=mix(base,base*vec3(.62,.66,.74),chuva*.8);
    float orla=pow(1.-d,3.)*exp(-length(p-ls)*.012);c=mix(c,base+cs*orla*.7*(1.-noite*.6),d*hz*.95);}
  return c;}
// relevo: a borda borrada do desenho vira volume; o brilho da tinta vira textura
vec3 luz(sampler2D s,vec4 t,vec2 p,float vol){
  vec2 ls=mix(sol,lua,noite),dir=normalize(ls-p);float a=t.a;
  vec2 g=vec2(tx(s,p+vec2(5.,0.),3.2).a-tx(s,p-vec2(5.,0.),3.2).a,tx(s,p+vec2(0.,5.),3.2).a-tx(s,p-vec2(0.,5.),3.2).a);
  float l0=dot(t.rgb,vec3(.4)),lb=dot(tx(s,p+dir*2.2,1.).rgb,vec3(.4));
  float k=.60+vol*dot(-g,dir)*1.5+(l0-lb)*.55;float gr=n2(p*.013)*.5+n2(p*.041+.3)*.5;
  vec3 c=t.rgb*(ca*(.74+.18*(1.-p.y/400.))+cs*forca*max(k,0.)*.82);c*=.90+.2*gr;
  float aro=smoothstep(.10,.55,dot(-g,dir));c+=t.rgb*aro*cs*forca*mix(.34,.75,noite)*vol+a*aro*cs*.06*vol;return c;}
vec3 fundoL(vec3 c,vec2 p){vec4 t=tx(L,p+par*2.,0.);vec3 l=luz(L,t,p+par*2.,.5);float br=smoothstep(130.,320.,p.y);vec3 hv=mix(ch,ca,.25);l=mix(l,hv*t.a,.36+.34*br+.25*nevoa);
  return c*(1.-t.a)+l;}
vec3 janelas(vec2 p,float acende){vec2 c=floor(p/vec2(4.6,6.3));float r=h1(c+3.1);float on=step(.30,r)*(.6+.55*fract(r*31.))*(.94+.06*sin(T*2.+r*70.)*step(.93,r));return acende*on*mix(vec3(1.,.70,.32),vec3(1.,.88,.62),fract(r*17.));}
vec3 cena(vec2 p,bool refl){
  vec3 c=ceu(p);c=fundoL(c,p);
  float nv=(1.-smoothstep(0.,120.,abs(p.y-300.)))*(.18+.8*nevoa);nv*=.65+.7*fb3(p*vec2(.0014,.004)+vec2(T*.0016,0.));c=mix(c,mix(ch,ca,.35),clamp(nv,0.,.92));
  vec2 pm=p+par*6.;
  if(p.y>311.){float d=(p.y-311.)/89.;float gg=n2(vec2(p.x*.004/(d+.35),d*1.4))*.55+n2(vec2(p.x*.013/(d+.3),d*4.))*.45;vec3 sc=solo*(ca*.85+cs*forca*.62)*(.72+.5*gg);sc*=1.-.30*exp(-d*22.);c=mix(sc,mix(ch,ca,.3),(.30*exp(-d*7.)));
    float st=(p.y-316.);vec2 ls=mix(sol,lua,noite);float baix=clamp((ls.y-40.)/190.,.0,1.);float dx=(400.-ls.x)/330.;vec2 sp=vec2(pm.x-dx*st*(1.4+2.6*baix),318.-st*(1.1+7.*(1.-baix)));if(st>0.&&sp.y<317.){float sa=tx(M,sp,2.+st*.03).a;c*=1.-sa*.42*forca*exp(-st*.012);}}
  vec4 m=tx(M,pm,0.);vec4 e=tx(E,pm,0.);float ac=smoothstep(.25,.8,noite+baixo*.55);
  if(m.a>.003){vec3 l=luz(M,m,pm,1.);float ao=smoothstep(322.,268.,p.y);l*=.66+.34*ao;
    l+=m.rgb*noite*vec3(1.25,.80,.46)*(exp(-(318.-p.y)*.0125)*.95+.10)*(.8+.2*n2(pm*.006));
    l=mix(l,mix(ch,ca,.3)*m.a,.05+.30*nevoa*smoothstep(120.,320.,p.y));c=c*(1.-m.a)+l;}
  if(p.y>agua&&!refl){}
  vec3 jj=janelas(pm,ac);c=mix(c,jj*1.25,e.r*step(.05,ac)*min(1.,ac*1.3)*step(.02,jj.r));
  vec3 bl=vec3(1.,.66,.32)*(tx(E,pm,3.).r*.55+tx(E,pm,4.5).r*.75+tx(E,pm,6.).r*1.1)*ac;c+=bl*(refl?.5:.85);
  return c;}
void main(){
  vec2 p=V.xy+vec2(q.x,1.-q.y)*V.zw;vec3 c;
  if(p.y>agua){float d=(p.y-agua)/(400.-agua);float per=1./(d*1.7+.16);vec2 w=vec2(p.x*.0022*per*1.5,per*.62);
    float a1=n2(w+vec2(T*.010,T*.016)),a2=n2(w*2.3-vec2(T*.013,-T*.02)),o=(a1-.5)*.65+(a2-.5)*.45;
    vec2 r=vec2(p.x+o*34.*(d+.25),agua-4.-(p.y-agua)*2.5+o*36.*(d+.15));c=cena(r,true);
    vec3 fun=mix(cm,cz,.55)*mix(vec3(.30,.62,.66),vec3(.42,.5,.8),noite);float fr=mix(.80,.42,smoothstep(0.,1.,d));c=mix(fun*(.62+.5*a2),c*.94,fr);
    vec2 ls=mix(sol,lua,noite);float col=exp(-pow((p.x-ls.x)/(34.+d*90.),2.));float gl=smoothstep(.60,.74,a1*.5+a2*.5+.06*col);c+=gl*(col*1.5+.10)*cs*forca*(noite>.5?.8:.95);
    float esp=smoothstep(.09,0.,d+.05*(a2-.5))*.55;c=mix(c,vec3(.95,.98,1.)*(ca+cs*forca*.4),esp*(.35+.65*step(.45,a1)));
  }else c=cena(p,false);
  // primeiro plano
  vec2 pf=p+par*mix(16.,9.,dentro);if(topo>.5)pf.y=max(pf.y,7.);vec4 f=tx(F,pf,0.);float fora=1.-f.a*dentro;if(f.a>.003){vec3 l=luz(F,f,pf,.8);float mo=clamp(chuva+noite*.35*rua,0.,1.)*rua;
    if(mo>.01&&p.y>353.){float o=(n2(vec2(p.x*.01,p.y*.05))-.5)*10.;vec3 rf=cena(vec2(p.x+o,350.-(p.y-353.)*3.1),true);l=mix(l,rf,mo*(.34+.22*n2(p*.006))*f.a);}
    l+=f.rgb*noite*vec3(.95,.62,.34)*(.22*rua+(.34+.5*dentro)*acesa);c=c*(1.-f.a)+l;}
  {vec4 e=tx(E,pf+vec2(0.),0.);float ac=smoothstep(.25,.8,noite+baixo*.55);c=mix(c,vec3(1.,.88,.6)*1.3,e.g*ac);c+=vec3(1.,.72,.38)*(tx(E,pf,3.5).g*.7+tx(E,pf,5.).g*1.6+tx(E,pf,6.5).g*1.5)*ac;}
  // raios de sol passando pelo monumento
  if(baixo>.02&&noite<.9){vec2 d=(sol-p)/11.;float s=0.;vec2 r=p+d*h1(p+T*.01);for(int i=0;i<10;i++){s+=1.-max(tx(M,r+par*6.,2.).a,tx(L,r,2.).a*.7);r+=d;}s/=10.;c+=cs*baixo*(1.-noite)*pow(s,2.2)*exp(-length(sol-p)*.0052)*.42*(1.-nub*.45);}
  if(poeira>.01){float z=fb3(p*vec2(.0018,.007)+vec2(-T*.012,T*.001));c=mix(c,vec3(.95,.76,.52)*(ca*.6+cs*forca*.5),poeira*smoothstep(.38,.8,z)*smoothstep(90.,330.,p.y)*.55);}
  if(chuva>.01){float s=0.;for(int i=0;i<3;i++){float k=float(i);float z=1.+k*.75;vec2 u=vec2((p.x+p.y*.16)*.11*z,p.y*.0065*z-T*(2.3+k*.3));float r=h1(vec2(floor(u.x),k));u.y+=r*13.;float g=h1(vec2(floor(u.x),floor(u.y)));s+=step(.52,g)*smoothstep(.10,.0,abs(fract(u.x)-.5))*smoothstep(.0,.5,fract(u.y))*smoothstep(1.,.92,fract(u.y))*(.42-.1*k);}c=mix(c,mix(ch,vec3(.8,.87,.95),.5)*(.45+.6*(1.-noite)),s*chuva*.62*fora);}
  if(neve>.01){float s=0.;for(int i=0;i<4;i++){float k=float(i);float z=(.020+k*.012);vec2 u=p*z+vec2(T*(.10+.03*k)+sin(T*.6+p.y*.02+k)*.12+k*3.7,-T*(.42-.05*k));vec2 id=floor(u);float r=h1(id+k*9.);vec2 o=vec2(r,fract(r*37.))*.6+.2;s+=step(.45,r)*smoothstep(.13,.03,length(fract(u)-o))*(.95-.17*k);}c=mix(c,vec3(1.)*(ca*.6+cs*forca*.6+.12),min(1.,s)*neve*fora);}
  c=max(c,0.);c=mix(c,1.-.28*exp(-(c-.72)/.28),step(.72,c));c=mix(c,c*c*(3.-2.*c),.25);vec2 v=q-.5;c*=1.-dot(v,v)*.42;c+=(h1(q*913.+fract(T))-.5)*.014;cor=vec4(c,1.);}`;
const GLOBO = COMUM + `
uniform sampler2D W;uniform vec3 olho,dir,cima,lado,solD;uniform float asp,foco;
void main(){vec2 s=(q*2.-1.)*vec2(asp,1.);vec3 rd=normalize(dir*foco+lado*s.x+cima*s.y),ro=olho;float b=dot(ro,rd),k=b*b-dot(ro,ro)+1.;
  vec2 g=rd.xy*90./(abs(rd.z)+.6);vec2 id=floor(g);float r=h1(id);vec3 c=vec3(.018,.024,.075)+vec3(.03,.02,.07)*fb3(rd.xy*.4+.3)+step(.93,r)*smoothstep(.12,0.,length(fract(g)-.5))*vec3(.8,.86,1.)*fract(r*91.);
  float mais=dot(ro,ro)-b*b;float halo=exp(-max(sqrt(mais)-1.,0.)*17.);vec3 pt=normalize(ro-rd*b);float dh=smoothstep(-.35,.5,dot(pt,solD));if(b<0.)c+=vec3(.25,.55,1.)*halo*(.18+.9*dh);
  if(k>0.&&b<0.){vec3 n=ro+rd*(-b-sqrt(k));float lat=asin(clamp(n.y,-1.,1.)),lon=atan(n.x,n.z);vec2 u=vec2(lon/6.28318+.5,.5-lat/3.14159);
    float t=textureLod(W,u,.0).r,tb=textureLod(W,u,2.5).r;float al=abs(lat);float n1=fbm(u*vec2(5.,2.5)),n3=fbm(u*vec2(14.,7.)+.3);
    vec3 mata=mix(vec3(.16,.40,.20),vec3(.38,.52,.24),n1),areia=vec3(.86,.70,.43),frio=vec3(.44,.52,.38);
    float ds=smoothstep(.16,.10,abs(al-.40))*smoothstep(.40,.56,n1+.16*step(-.35,lon)*step(lon,1.1));vec3 terra=mix(mata,areia,ds);terra=mix(terra,frio,smoothstep(.75,1.0,al));terra=mix(terra,vec3(.94,.97,1.),smoothstep(1.05,1.22,al+.25*(n3-.5)));
    float hx=fbm(u*vec2(14.,7.)+.3+vec2(.004,0.)),hy=fbm(u*vec2(14.,7.)+.3+vec2(0.,.004));terra*=1.+((hx-n3)*8.-(hy-n3)*8.);
    vec3 mar=mix(vec3(.02,.13,.30),vec3(.05,.34,.50),smoothstep(.0,.6,tb)+.25*n1);vec3 sf=mix(mar,terra,smoothstep(.35,.65,t));
    float nl=dot(n,solD),dia=smoothstep(-.14,.24,nl);vec3 l=sf*(vec3(.20,.24,.40)*(1.-dia*.6)+1.18*max(nl,0.)+.16*dia);vec3 hv=normalize(solD-rd);l+=(1.-t)*pow(max(dot(n,hv),0.),60.)*vec3(1.,.9,.7)*.7*dia;
    float lz=smoothstep(.60,.80,n2(u*vec2(26.,13.)))*smoothstep(.45,.62,n1)*t;l+=(1.-dia)*lz*vec3(1.,.74,.38)*1.5;
    vec2 cu=u*vec2(4.,2.)+vec2(T*.0016,0.);float cd=smoothstep(.50,.78,fbm(cu+.12*vec2(n2(cu*1.4),n2(cu*1.1+.5))));float cs2=smoothstep(.50,.78,fbm(cu+vec2(.012,.012)));l*=1.-cs2*.28*dia;l=mix(l,vec3(1.)*(.05+1.02*max(nl+.06,0.)),cd*.80);
    float fr=pow(1.-max(dot(n,-rd),0.),2.6);l+=vec3(.28,.58,1.)*fr*(.12+1.05*dia);l=mix(l,l*vec3(1.25,.85,.62),smoothstep(.2,.0,abs(nl))*.35);c=l;}
  c=c/(1.+max(c-.8,0.));c+=(h1(q*713.)-.5)*.012;cor=vec4(c,1.);}`;

function compila(fr) {
  const p = gl.createProgram(); for (const [t, f] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fr]]) { const s = gl.createShader(t); gl.shaderSource(s, f); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); gl.attachShader(p, s); }
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); } return { p, u };
}
function textura(fonte, repete) {
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !repete);
  if (fonte.data) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fonte.w, fonte.w, 0, gl.RGBA, gl.UNSIGNED_BYTE, fonte.data); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fonte);
  gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const w = repete ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); return t;
}
function liga() {
  tela = document.createElement('canvas'); gl = tela.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) throw new Error('sem WebGL 2');
  tela.addEventListener('webglcontextlost', (e) => { e.preventDefault(); }); tela.addEventListener('webglcontextrestored', () => { cidades.clear(); mundo = null; monta(); });
  monta(); requestAnimationFrame(quadro);
}
function monta() {
  prog = { cena: compila(CENA), globo: compila(GLOBO) };
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  // ruído suave que se repete sem emenda: várias grades somadas
  const w = 256, d = new Uint8Array(w * w * 4); let s = 7; const al = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const gr = [8, 16, 32].map((n) => ({ n, v: Float32Array.from({ length: n * n }, al) })), pes = [0.58, 0.28, 0.14];
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { let v = 0; gr.forEach(({ n, v: g }, i) => { const fx = (x / w) * n, fy = (y / w) * n, a = Math.floor(fx), c = Math.floor(fy); let tx = fx - a, ty = fy - c; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty); const G = (i2, j) => g[((c + j) % n) * n + ((a + i2) % n)]; v += pes[i] * ((G(0, 0) * (1 - tx) + G(1, 0) * tx) * (1 - ty) + (G(0, 1) * (1 - tx) + G(1, 1) * tx) * ty); }); const k = (y * w + x) * 4, z = Math.max(0, Math.min(255, (v - 0.5) * 330 + 128)); d[k] = d[k + 1] = d[k + 2] = z; d[k + 3] = 255; }
  ruido = textura({ data: d, w }, true);
}
const imagem = (svg) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('desenho')); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
const LARG = Math.min(2048, Math.max(1200, Math.round(Math.max(screen.width, screen.height) * Math.min(2, devicePixelRatio)))) || 1600;
const embrulha = (x) => `<svg xmlns="http://www.w3.org/2000/svg" width="${LARG}" height="${LARG / 2}" viewBox="0 0 800 400">${x}</svg>`;
const cidades = new Map();
function texturas(id, fundo, vista = '') {
  const ch = id + vista; let c = cidades.get(ch); if (c) { cidades.delete(ch); cidades.set(ch, c); return c; }
  c = { pronta: false }; cidades.set(ch, c);
  if (cidades.size > 4) { const [k, v] = cidades.entries().next().value; cidades.delete(k); v.t?.forEach((t) => gl.deleteTexture(t)); v.fora = true; }
  const x = partes({ id, fundo }, false, vista);
  Promise.all([x.longe, x.monumento, x.frente, x.brilho].map((s) => imagem(embrulha(s)))).then((im) => { if (!c.fora) { c.t = im.map((i) => textura(i)); c.pronta = true; } }).catch((e) => { console.error('cena', id, e); quebrou = true; });
  return c;
}

export const aquece = (id, vista) => { if (gl && !quebrou && LUGAR[id]) texturas(id, LUGAR[id].fundo, vista); };

// ---------- cor e luz de cada hora ----------
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
//            hora  alto      meio      horizonte luz       ambiente  força noite baixo
const HORAS = [[0, '#050a22', '#0f1a47', '#2c3a74', '#a9c0f2', '#2b3a70', 0.34, 1, 0], [4.4, '#0a1233', '#25306a', '#5c5792', '#a9b6ea', '#3a4378', 0.32, 1, 0.1], [5.6, '#2a3b78', '#8f6fa3', '#f3a486', '#ff9c70', '#7d739f', 0.7, 0.35, 1], [6.8, '#4a7cc6', '#b7b6da', '#ffd3a4', '#ffcb94', '#a9a9c8', 0.95, 0, 0.75], [9, '#2b7fcf', '#79bdea', '#d6eef2', '#fff0d2', '#b4c5d8', 1, 0, 0.12], [12, '#1a78d2', '#66b8ef', '#d3f0f6', '#fffaf0', '#bccddd', 1.02, 0, 0], [15.4, '#2a80cd', '#86c2e6', '#eeead2', '#fff0cc', '#b8c4d2', 1, 0, 0.12], [17.2, '#4672b8', '#d7a799', '#ffc27a', '#ffb560', '#a797a8', 1.02, 0, 0.75], [18.4, '#3b3b88', '#c45a88', '#ff8c56', '#ff7d46', '#7f6592', 0.95, 0.12, 1], [19.4, '#1d2459', '#5b3f86', '#d3718a', '#d58aa8', '#554c86', 0.5, 0.65, 0.6], [20.6, '#0a1034', '#1b275f', '#40498a', '#a9bcf0', '#313f78', 0.36, 1, 0.05], [24, '#050a22', '#0f1a47', '#2c3a74', '#a9c0f2', '#2b3a70', 0.34, 1, 0]].map(([h, ...r]) => [h, ...r.map((x) => (typeof x === 'string' ? hex(x) : x))]);
const mix = (a, b, t) => (Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * t) : a + (b - a) * t);
function paleta(h) { h = ((h % 24) + 24) % 24; let i = 0; while (i < HORAS.length - 2 && HORAS[i + 1][0] <= h) i++; const A = HORAS[i], B = HORAS[i + 1], t = (h - A[0]) / (B[0] - A[0]); return A.slice(1).map((x, k) => mix(x, B[k + 1], t)); }
const SOLO = { mar: '#d8c39a', serra: '#9bb07c', cidade: '#b3acb6', deserto: '#e8b97a', floresta: '#7fa86c', gelo: '#eef4fa', savana: '#d9a552' };
const cinza = (c, t) => { const l = c[0] * 0.3 + c[1] * 0.5 + c[2] * 0.2; return c.map((x) => x + (l * 0.96 - x) * t); };

// ---------- quadro a quadro ----------
const vivas = document.getElementsByClassName('cenaV'), mem = new WeakMap(); let mx = 0, my = 0;
addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
addEventListener('deviceorientation', (e) => { if (e.gamma != null) { mx = Math.max(-0.5, Math.min(0.5, e.gamma / 50)); my = 0; } }, { passive: true });
function usa(P, w, h) { if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; } gl.viewport(0, 0, w, h); gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, ruido); gl.uniform1i(P.u.N, 4); }
const janela = (a) => { let w = a >= 2 ? 780 : Math.max(a < 0.75 ? 400 : 500, 400 * a), h = w / a; if (a < 2 && w > 780) { w = 780; h = w / a; } return [400 - w / 2, 400 - h, w, h]; };
function desenhaCena(el, m, agora, dt) {
  const [cid, fundo, hora, cl, parada, vista = ''] = el.dataset.cena.split('|'), id = cid + vista, alvo = +hora, parado = parada === '1' || calmo.matches;
  if (m.id !== id) { m.id = id; m.W = vista ? vistaDe(cid, fundo, vista) : null; m.h = alvo; m.vivo = null; m.feito = ''; }
  const c = texturas(cid, fundo, vista); if (!c.pronta) return false;
  let falta = (alvo - m.h + 48) % 24; if (falta > 20) falta -= 24; // o tempo só anda para a frente, como um filme acelerado
  m.h = parado || Math.abs(falta) < 0.02 ? alvo : m.h + falta * Math.min(1, dt * 1.7); m.corre = (m.corre || 0) + dt * (1 + Math.min(14, Math.abs(falta) * 5));
  const r = el.getBoundingClientRect(); if (!r.width || r.bottom < -40 || r.top > innerHeight + 40) return false;
  const marca = `${id}${alvo}${cl}${Math.round(r.width)}${Math.round(r.height)}`; if (parado && m.feito === marca) return false;
  const dpr = Math.min(devicePixelRatio || 1, 2), teto = Math.sqrt(1.5e6 / (r.width * r.height * dpr * dpr)), q = dpr * Math.min(1, teto) * (parado ? 1 : escala), w = Math.max(2, Math.round(r.width * q)), h = Math.max(2, Math.round(r.height * q));
  const V = janela(r.width / r.height), [cz, cm, ch, cs, ca, forca, noite, baixo] = paleta(m.h), K = clima.de(cl), W = m.W, P = prog.cena, U = P.u, f = Math.max(K.nub - 0.62, 0) * 2.2;
  if (W?.cx && V[2] < 700) V[0] = Math.max(0, Math.min(800 - V[2], W.cx - V[2] / 2)); // em tela alta, o recorte procura o que há de novo
  const lug = (a) => [400 - 330 * Math.cos(a), 236 - 186 * Math.sin(a)], sol = lug(Math.PI * Math.max(-0.12, Math.min(1.12, (m.h - 5) / 14.2))), lua = lug(Math.PI * Math.max(0.1, Math.min(0.9, ((m.h + 5) % 24) / 11)));
  if (V[1] < -60) { sol[1] += V[1] * 0.42 * Math.max(0, 1 - sol[1] / 236); lua[1] += V[1] * 0.42 * Math.max(0, 1 - lua[1] / 236); }
  m.px = (m.px || 0) + ((parado ? 0 : mx * 1.5 + Math.sin(m.corre * 0.11) * 0.55) - (m.px || 0)) * Math.min(1, dt * 2.4);
  usa(P, w, h); c.t.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); ['L', 'M', 'F', 'E'].forEach((n, i) => gl.uniform1i(U[n], i));
  gl.uniform1f(U.T, parado ? 40 : 40 + m.corre); gl.uniform4f(U.V, ...V); gl.uniform2f(U.par, m.px, 0); gl.uniform2f(U.sol, ...sol); gl.uniform2f(U.lua, ...lua);
  const g = K.chuva * 0.55 + f * 0.4; gl.uniform3f(U.cz, ...cinza(cz, g)); gl.uniform3f(U.cm, ...cinza(cm, g)); gl.uniform3f(U.ch, ...cinza(ch, g * 0.8)); gl.uniform3f(U.cs, ...cinza(cs, g * 0.5)); gl.uniform3f(U.ca, ...ca.map((x) => x * (1 + g * 0.12))); gl.uniform3f(U.solo, ...hex(SOLO[fundo]));
  const n1 = { forca: forca * (1 - g * 0.55), noite, baixo: baixo * (1 - g), nub: K.nub, chuva: K.chuva, neve: K.neve, nevoa: K.nevoa, poeira: K.poeira, aurora: ['reykjavik', 'selene'].includes(cid) ? 1 : 0, agua: W ? W.agua || (W.solo ? 999 : { mar: 352, floresta: 356 }[fundo] || 999) : { mar: 352, floresta: 356 }[fundo] || 999, rua: fundo === 'cidade' && !W?.frente ? 1 : 0, dentro: W?.dentro ? 1 : 0, topo: W?.teto ? 1 : 0, acesa: W?.frente ? 1 : 0, nit: Math.max(0, Math.log2(LARG * V[2] / 800 / w) - 0.35) }; for (const k in n1) gl.uniform1f(U[k], n1[k]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (m.cv.width !== w || m.cv.height !== h) { m.cv.width = w; m.cv.height = h; } m.cx.drawImage(tela, 0, 0);
  // o que anda por cima: carros, barcos, gente, bondinho, moinho
  const nt = ehNoite(m.h), chv = `${id}${nt}`; if (m.vivo !== chv && parada !== '1') { m.vivo = chv; const x = partes({ id: cid, fundo }, nt, vista); m.sv.innerHTML = x.vivo; m.sb.innerHTML = x.aceso; }
  const vb = V.map((x) => x.toFixed(1)).join(' '); if (m.vb !== vb) { m.vb = vb; m.sv.setAttribute('viewBox', vb); m.sb.setAttribute('viewBox', vb); }
  m.sv.style.filter = `brightness(${(1 - noite * 0.52 - g * 0.12).toFixed(2)}) saturate(${(1 - noite * 0.25).toFixed(2)})`; el.style.setProperty('--px', (-m.px).toFixed(2)); m.feito = marca; return true;
}
const rad = Math.PI / 180, vet = (lon, lat) => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];
const pv = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], un = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
const entre = (A, B, t) => { const w = Math.acos(Math.max(-1, Math.min(1, pv(A, B)))); if (w < 1e-4) return A; if (Math.PI - w < 0.02) B = un([B[0] + 0.04, B[1] + 0.05, B[2]]); const s = Math.sin(w); return un(A.map((x, i) => (x * Math.sin((1 - t) * w) + B[i] * Math.sin(t * w)) / s)); };
function desenhaVoo(el, m, agora, dt) {
  const [de, para, hora, dur] = el.dataset.voo.split('|');
  texturas(para, LUGAR[para].fundo); // o destino já vai carregando durante o voo
  if (!mundo) { mundo = { t: null }; imagem(`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1024" viewBox="0 0 360 180"><rect width="360" height="180" fill="#000"/><path d="${absoluto(TERRA).replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => { const [lo, la] = volta(+x, +y); return `${Math.max(0, Math.min(360, lo + 180)).toFixed(2)},${(90 - la).toFixed(2)}`; })}" fill="#fff"/><rect y="172" width="360" height="8" fill="#fff"/></svg>`).then((i) => { mundo.t = textura(i, false); }); } if (!mundo.t) return false;
  const r = el.getBoundingClientRect(); if (!r.width) return false; const nova = de + para; if (m.id !== nova) { m.id = nova; m.ini = agora; }
  const dpr = Math.min(devicePixelRatio || 1, 2), teto = Math.sqrt(1.4e6 / (r.width * r.height * dpr * dpr)), q = dpr * Math.min(1, teto) * Math.max(0.55, escala), w = Math.round(r.width * q), h = Math.round(r.height * q);
  const A = vet(...LUGAR[de].c), B = vet(...LUGAR[para].c), u = calmo.matches ? 0.5 : Math.min(1, (agora - m.ini) / +dur), t = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, ang = Math.acos(Math.max(-1, Math.min(1, pv(A, B))));
  const alt = Math.sin(Math.PI * t), alvo = entre(A, B, calmo.matches ? 0.5 : t), dist = 1.72 + (0.25 + Math.min(1.5, ang) * 0.62) * (calmo.matches ? 1 : alt), inc = 0.30;
  const esq = un(cr([0, 1, 0], alvo)), nor = cr(alvo, esq), olho = alvo.map((x, i) => x * dist * Math.cos(inc) - nor[i] * dist * Math.sin(inc)), dir = un(olho.map((x) => -x)), lado = un(cr(dir, [0, 1, 0])), cima = cr(lado, dir), asp = w / h, foco = 2.05 * Math.min(1, asp * 0.95);
  const lonS = LUGAR[para].c[0] - Math.max(-68, Math.min(68, (+hora - 12) * 15)), solD = vet(lonS, 12), P = prog.globo, U = P.u; usa(P, w, h); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mundo.t); gl.uniform1i(U.W, 0); gl.uniform1f(U.T, agora / 1000); for (const [k, v] of Object.entries({ olho, dir, cima, lado, solD })) gl.uniform3f(U[k], ...v); gl.uniform1f(U.asp, asp); gl.uniform1f(U.foco, foco); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (m.cv.width !== w || m.cv.height !== h) { m.cv.width = w; m.cv.height = h; } const x = m.cx; x.drawImage(tela, 0, 0);
  const proj = (p) => { const d = p.map((v, i) => v - olho[i]), z = pv(d, dir), l = Math.hypot(...d), b = pv(olho, d) / l, k = b * b - pv(olho, olho) + 1, esc = k > 0 && b < 0 && -b - Math.sqrt(k) < l - 0.004; return [(pv(d, lado) / z) * foco / asp * w / 2 + w / 2, h / 2 - (pv(d, cima) / z) * foco * h / 2, !esc]; };
  const ponta = (i) => { const p = entre(A, B, i), k = 1.004 + Math.sin(Math.PI * i) * Math.min(0.16, ang * 0.11); return proj(p.map((v) => v * k)); }, un1 = Math.max(1, h / 420), risca = (a, b, cor, gr, tr) => { x.beginPath(); x.strokeStyle = cor; x.lineWidth = gr * un1; x.lineCap = 'round'; x.setLineDash(tr ? [2 * un1, 8 * un1] : []); let on = false; for (let i = 0; i <= 70; i++) { const s = ponta(a + (b - a) * i / 70); if (s[2]) { if (on) x.lineTo(s[0], s[1]); else x.moveTo(s[0], s[1]); on = true; } else on = false; } x.stroke(); };
  risca(0, 1, 'rgba(255,255,255,.55)', 2, true); risca(0, t, 'rgba(255,196,120,.35)', 9); risca(0, t, '#ffd89a', 3); x.setLineDash([]);
  x.font = `700 ${15 * un1}px Figtree, sans-serif`; x.textAlign = 'center'; for (const [v, nome] of [[A, LUGAR[de].nome], [B, LUGAR[para].nome]]) { const s = proj(v.map((z) => z * 1.004)); if (!s[2]) continue; x.beginPath(); x.fillStyle = '#fff'; x.arc(s[0], s[1], 4.5 * un1, 0, 7); x.fill(); x.beginPath(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 1.5 * un1; x.arc(s[0], s[1], (7 + ((agora / 60) % 14)) * un1, 0, 7); x.stroke(); x.strokeStyle = 'rgba(10,14,40,.85)'; x.lineWidth = 4 * un1; x.lineJoin = 'round'; x.strokeText(nome, s[0], s[1] + 24 * un1); x.fillText(nome, s[0], s[1] + 24 * un1); }
  const s = ponta(t), s2 = ponta(Math.min(1, t + 0.012)), s0 = ponta(Math.max(0, t - 0.012)); x.save(); x.translate(s[0], s[1]); x.rotate(Math.atan2(s2[1] - s0[1], s2[0] - s0[0])); x.scale(un1 * 1.25, un1 * 1.25); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 8; x.fillStyle = '#fff'; x.fill(new Path2D('M16 0Q14-2.600 8-2.600L1-2.600L-6-14H-10L-6-2.600L-12-2.200L-15.500-7H-18L-16 0L-18 7H-15.500L-12 2.200L-6 2.600L-10 14H-6L1 2.600L8 2.600Q14 2.600 16 0z')); x.restore(); return true;
}
// sem ninguém mexendo por 45 segundos, a paisagem anda devagar e a bateria agradece
let tocado = 0; for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) if (typeof addEventListener === 'function') addEventListener(e, () => { tocado = performance.now(); }, { passive: true });
function quadro(agora) {
  if (quebrou && !vivas.length) return; requestAnimationFrame(quadro); if (document.hidden || gl.isContextLost()) return;
  const pas = agora - ultimo, descansa = agora - tocado > 45000 && !vivas[0]?.dataset.voo; if (pas < (descansa ? 400 : 24)) return; const dt = Math.min(0.1, pas / 1000); ultimo = agora; let fez = false, mexe = false;
  for (const el of [...vivas]) {
    let m = mem.get(el); if (!m) { const cv = el.querySelector('canvas'); m = { cv, cx: cv.getContext('2d'), sv: el.querySelector('.vivoC'), sb: el.querySelector('.acesoC') }; mem.set(el, m); }
    try { const ok = el.dataset.voo ? desenhaVoo(el, m, agora, dt) : desenhaCena(el, m, agora, dt); if (ok) { fez = true; mexe ||= !calmo.matches; if (!m.ja) { m.ja = true; el.classList.add('pronta'); } } } catch (e) { console.error(e); quebrou = true; }
  }
  // aparelho lento: primeiro menos pontos, sem perder o movimento
  if (fez && mexe && !descansa && pas < 380) { lentos = lentos * 0.92 + pas * 0.08; if (lentos > 46 && escala > 0.36) { escala *= 0.8; lentos = 30; } else if (lentos > 120 && escala <= 0.36 && ++sofre > 90 && !semDesistir) { quebrou = true; dispatchEvent(new Event('cenas-leves')); } else if (lentos < 27 && lentos > 1 && escala < 1) escala = Math.min(1, escala * 1.004); }
}
export const forcaEscala = (x) => { escala = x; semDesistir = true; };
