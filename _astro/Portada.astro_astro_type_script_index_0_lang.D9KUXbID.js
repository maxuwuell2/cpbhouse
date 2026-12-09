import{c as e,s as t,u as n}from"./lenis.D19gO3dF.js";import{c as r,i,l as a,r as o,t as s}from"./motor.D5OVSk6d.js";var c=`attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,l=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uTexRes;
uniform vec2 uRaton;
uniform float uLupa;
uniform float uTiempo;
uniform float uVel;
uniform float uResolver;
uniform float uSalida;
uniform vec3 uTinta;
uniform vec3 uPapel;
uniform vec3 uRojo;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1., 0.)), c = hash(i + vec2(0., 1.)), d = hash(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec2 cubrir(vec2 uv){
  float rc = uRes.x / uRes.y, rt = uTexRes.x / uTexRes.y;
  vec2 s = rc > rt ? vec2(1., rt / rc) : vec2(rc / rt, 1.);
  return (uv - .5) * s + .5;
}
vec3 muestra(vec2 uv, float desvio){
  vec2 t = cubrir(uv);
  return vec3(texture2D(uTex, t + vec2(desvio, 0.)).r, texture2D(uTex, t).g, texture2D(uTex, t - vec2(desvio, 0.)).b);
}
void main(){
  vec2 uv = vUv;
  uv += vec2(ruido(vec2(0., uTiempo * 1.7)) - .5, ruido(vec2(uTiempo * 2.1, 3.)) - .5) * vec2(.0016, .003);
  vec2 px = uv * uRes;
  float lado = min(uRes.x, uRes.y);
  float hay = step(.001, uLupa);

  float d = distance(px, uRaton * uRes) / lado;
  float borde = uLupa + (ruido(px * .016 + uTiempo * .5) - .5) * .05 * hay;
  float dentro = step(d, borde) * hay;
  float aro = step(abs(d - borde), 1.6 / lado) * hay;

  float desvio = .0012 + min(abs(uVel), 1.) * .02;
  vec2 uvLupa = uRaton + (uv - uRaton) * .82;
  vec3 color = muestra(mix(uv, uvLupa, dentro), desvio);

  float l = dot(color, vec3(.299, .587, .114));
  l = clamp((l - .5) * 1.5 + .48, 0., 1.);
  float celda = mix(80., 5.5, uResolver) + uSalida * 26.;
  vec2 q = mat2(.7071, -.7071, .7071, .7071) * px / celda;
  vec2 f = fract(q) - .5;
  float r = min(sqrt(l) * .6, .47);
  float aa = 1.2 / celda;
  float punto = (1. - smoothstep(r - aa, r + aa, length(f))) * step(.03, l);
  vec3 trama = mix(uTinta, uPapel, punto);

  float g = hash(px + fract(uTiempo * 7.31) * 913.);
  trama += (g - .5) * .1;
  float mota = step(.9993, hash(floor(px / 3.) + floor(uTiempo * 12.)));
  trama = mix(trama, uPapel, mota);

  vec3 res = mix(trama, color + (g - .5) * .07, dentro);
  res = mix(res, uRojo, aro);
  res = mix(uTinta, res, clamp(uResolver * 1.5, 0., 1.));
  gl_FragColor = vec4(res, 1.);
}`,u=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function d(t){let s=t.querySelector(`[data-gl]`),d=t.querySelector(`[data-video]`),f=t.querySelector(`[data-tc]`);if(!s||!d)return;let p=r?null:s.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`}),m=()=>{if(!f)return;let e=d.currentTime,t=Math.floor(e);f.textContent=`00:00:${String(t).padStart(2,`0`)}:${String(Math.floor((e-t)*24)).padStart(2,`0`)}`},h={si:!0};if(new IntersectionObserver(([e])=>{h.si=e.isIntersecting,h.si?d.play().catch(()=>{}):d.pause()}).observe(t),!p){t.classList.add(`sin-gl`),r||d.play().catch(()=>{}),n.ticker.add(m);return}let g=(e,t)=>{let n=p.createShader(e);return p.shaderSource(n,t),p.compileShader(n),p.getShaderParameter(n,p.COMPILE_STATUS)||console.error(p.getShaderInfoLog(n)),n},_=p.createProgram();if(p.attachShader(_,g(p.VERTEX_SHADER,c)),p.attachShader(_,g(p.FRAGMENT_SHADER,l)),p.linkProgram(_),!p.getProgramParameter(_,p.LINK_STATUS)){t.classList.add(`sin-gl`);return}p.useProgram(_);let v=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,v),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),p.STATIC_DRAW);let y=p.getAttribLocation(_,`p`);p.enableVertexAttribArray(y),p.vertexAttribPointer(y,2,p.FLOAT,!1,0,0);let b=e=>p.getUniformLocation(_,e),x={res:b(`uRes`),texRes:b(`uTexRes`),raton:b(`uRaton`),lupa:b(`uLupa`),tiempo:b(`uTiempo`),vel:b(`uVel`),resolver:b(`uResolver`),salida:b(`uSalida`),tinta:b(`uTinta`),papel:b(`uPapel`),rojo:b(`uRojo`)},S=getComputedStyle(document.documentElement);p.uniform3fv(x.tinta,u(S.getPropertyValue(`--tinta`).trim()||`#0f0e0c`)),p.uniform3fv(x.papel,u(S.getPropertyValue(`--papel`).trim()||`#ebe6da`)),p.uniform3fv(x.rojo,u(S.getPropertyValue(`--rojo`).trim()||`#ff3b1f`));let C=p.createTexture();p.bindTexture(p.TEXTURE_2D,C),p.pixelStorei(p.UNPACK_FLIP_Y_WEBGL,!0),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texImage2D(p.TEXTURE_2D,0,p.RGB,1,1,0,p.RGB,p.UNSIGNED_BYTE,new Uint8Array([15,14,12])),p.uniform2f(x.texRes,16,9);let w=!1,T=new Image;T.decoding=`async`,T.onload=()=>{w||(p.bindTexture(p.TEXTURE_2D,C),p.texImage2D(p.TEXTURE_2D,0,p.RGB,p.RGB,p.UNSIGNED_BYTE,T),p.uniform2f(x.texRes,T.naturalWidth,T.naturalHeight))},d.poster&&(T.src=d.poster);let E=!0,D=`requestVideoFrameCallback`in d;if(D){let e=()=>d.requestVideoFrameCallback(()=>{E=!0,e()});e()}d.addEventListener(`playing`,()=>{w=!0,p.uniform2f(x.texRes,d.videoWidth,d.videoHeight)}),d.play().catch(()=>{});let O=()=>Math.min(window.devicePixelRatio||1,window.innerWidth<760?1.25:1.5),k=()=>{let e=s.getBoundingClientRect(),t=O();s.width=Math.max(1,Math.round(e.width*t)),s.height=Math.max(1,Math.round(e.height*t)),p.viewport(0,0,s.width,s.height),p.uniform2f(x.res,s.width,s.height)};new ResizeObserver(k).observe(s),k();let A={x:.62,y:.55,tx:.62,ty:.55},j={r:0,objetivo:0};i&&(t.addEventListener(`pointermove`,e=>{let t=s.getBoundingClientRect();A.tx=(e.clientX-t.left)/t.width,A.ty=1-(e.clientY-t.top)/t.height,j.objetivo=.15}),t.addEventListener(`pointerleave`,()=>j.objetivo=0),t.addEventListener(`pointerdown`,()=>n.to(j,{r:.24,duration:.25,ease:`suave`,yoyo:!0,repeat:1})));let M={resolver:0,salida:0};o.then(()=>{n.to(M,{resolver:1,duration:2.2,ease:`power3.out`}),i||n.to(j,{objetivo:.2,duration:.01,delay:1.2})}),e.create({trigger:t,start:`top top`,end:`bottom top`,onUpdate:e=>M.salida=e.progress});let N=performance.now();n.ticker.add(()=>{if(!h.si||document.hidden)return;let e=(performance.now()-N)/1e3;i||(A.tx=.5+Math.sin(e*.42)*.3,A.ty=.5+Math.sin(e*.31+1.3)*.22),A.x+=(A.tx-A.x)*.14,A.y+=(A.ty-A.y)*.14,j.r+=(j.objetivo-j.r)*.12,w&&d.readyState>=2&&(E||!D)&&(p.bindTexture(p.TEXTURE_2D,C),p.texImage2D(p.TEXTURE_2D,0,p.RGB,p.RGB,p.UNSIGNED_BYTE,d),E=!1),p.uniform2f(x.raton,A.x,A.y),p.uniform1f(x.lupa,j.r<.002?0:j.r),p.uniform1f(x.tiempo,e),p.uniform1f(x.vel,a.velocidad/60),p.uniform1f(x.resolver,M.resolver),p.uniform1f(x.salida,M.salida),p.drawArrays(p.TRIANGLE_STRIP,0,4),m()})}var f=document.querySelector(`[data-portada]`);if(f){d(f);let i=f.querySelector(`[data-titulo]`),c=f.querySelector(`[data-linea]`),l=f.querySelector(`[data-imagen]`),u=f.querySelector(`[data-giro]`),p=f.querySelectorAll(`[data-entra]`),m=()=>{i.style.fontSize=`100px`;let e=c.getBoundingClientRect().width,t=i.clientWidth-parseFloat(getComputedStyle(i).paddingLeft)*2;i.style.fontSize=`${100*t/e}px`;let n=f.getBoundingClientRect(),r=i.getBoundingClientRect(),a=r.height*.34;f.style.setProperty(`--barra`,`${n.bottom-r.top-a}px`),f.style.setProperty(`--solape`,`${a}px`)};if(m(),document.fonts?.ready.then(m),document.fonts?.addEventListener(`loadingdone`,m),window.addEventListener(`resize`,m),u&&!r){let e=n.to(u,{rotation:360,svgOrigin:`100 100`,duration:16,ease:`none`,repeat:-1}),t=0,r=f.querySelector(`[data-abrir-reel]`);r.addEventListener(`mouseenter`,()=>t=3),r.addEventListener(`mouseleave`,()=>t=0),n.ticker.add(()=>{let n=1+t+Math.min(Math.abs(a.velocidad)/8,6);e.timeScale(e.timeScale()+(n-e.timeScale())*.08)})}let h=f.querySelector(`[data-subtitulo]`),g=JSON.parse(f.querySelector(`[data-subtitulos]`).dataset.lineas??`[]`),_=0,v=()=>{_=(_+1)%g.length,r?h.textContent=g[_]:n.to(h,{duration:.7,scrambleText:{text:g[_],chars:`abcdefghijklmnopqrstuvwxyz`,speed:.9,revealDelay:.15}})},y=t.create(c,{type:`chars`,mask:`chars`});r?(n.set(p,{autoAlpha:1}),setInterval(v,3400)):(n.set(y.chars,{yPercent:105}),n.set(h,{opacity:0}),o.then(()=>{n.timeline({delay:.15}).to(y.chars,{yPercent:0,duration:1.25,ease:`expo.out`,stagger:.055},0).set(p,{visibility:`visible`,opacity:0},.5).to(p,{keyframes:{opacity:[0,1,0,1,.35,1],easeEach:`steps(1)`},duration:.45,stagger:.06},.5).from(`[data-abrir-reel]`,{scale:.4,rotation:-90,duration:1.1,ease:`expo.out`},.6).to(h,{opacity:1,duration:.01},1.1).from(h,{duration:.8,scrambleText:{text:g[0],chars:s.toLowerCase(),speed:.9}},1.1).add(()=>setInterval(v,3400))}),n.timeline({scrollTrigger:{trigger:f,start:`top top`,end:`bottom top`,scrub:!0}}).to(l,{clipPath:`inset(28% 0% 28% 0%)`,ease:`none`},0).to(i,{yPercent:-30,ease:`none`},0),e.create({trigger:f,start:`top top`,end:`bottom top`,pin:!0,pinSpacing:!1}))}