/* El motor de la web. No hace falta tocarlo: lee la carpeta datos/ y lo dibuja todo. */
var A = {}, P = [], C = [], idioma = 'es', filtro = '', fcv = [], ultimo = 0, vista = 'casa';

function ajustes(o){ A = o }
function proyecto(o){ P.push(o) }
function cv(o){ C.push(o) }

var $ = function(s){ return document.querySelector(s) }, $$ = function(s){ return Array.from(document.querySelectorAll(s)) };
var TXT = {
  es:{contacto:'contacto',cv:'CV',portfolio:'portfolio',todo:'todo',hoy:'hoy',programas:'Programas',idiomas:'Idiomas',copiar:'copiar',copiado:'copiado',serie:'Serie',ant:'anterior',sig:'siguiente',volver:'← portfolio',ver:'ver publicación',menu:'Abrir menú',bajar:'Bajar',ampliar:'Ampliar imagen',cerrar:'Cerrar'},
  en:{contacto:'contact',cv:'CV',portfolio:'portfolio',todo:'all',hoy:'present',programas:'Software',idiomas:'Languages',copiar:'copy',copiado:'copied',serie:'Series',ant:'previous',sig:'next',volver:'← portfolio',ver:'view publication',menu:'Open menu',bajar:'Scroll down',ampliar:'Enlarge image',cerrar:'Close',
      trabajo:'work',estudios:'education',premio:'award',proyectos:'projects',ejercicios:'exercises',publicaciones:'publications',concursos:'competitions',maquetas:'models'},
  fr:{contacto:'contact',cv:'CV',portfolio:'portfolio',todo:'tout',hoy:"aujourd'hui",programas:'Logiciels',idiomas:'Langues',copiar:'copier',copiado:'copié',serie:'Série',ant:'précédent',sig:'suivant',volver:'← portfolio',ver:'voir la publication',menu:'Ouvrir le menu',bajar:'Descendre',ampliar:"Agrandir l'image",cerrar:'Fermer',
      trabajo:'travail',estudios:'formation',premio:'prix',proyectos:'projets',ejercicios:'exercices',publicaciones:'publications',concursos:'concours',maquetas:'maquettes'},
  it:{contacto:'contatti',cv:'CV',portfolio:'portfolio',todo:'tutto',hoy:'oggi',programas:'Software',idiomas:'Lingue',copiar:'copia',copiado:'copiato',serie:'Serie',ant:'precedente',sig:'successivo',volver:'← portfolio',ver:'vedi la pubblicazione',menu:'Apri il menu',bajar:'Scorri in basso',ampliar:"Ingrandisci l'immagine",cerrar:'Chiudi',
      trabajo:'lavoro',estudios:'formazione',premio:'premio',proyectos:'progetti',ejercicios:'esercizi',publicaciones:'pubblicazioni',concursos:'concorsi',maquetas:'modelli'},
  de:{contacto:'Kontakt',cv:'CV',portfolio:'Portfolio',todo:'alle',hoy:'heute',programas:'Software',idiomas:'Sprachen',copiar:'kopieren',copiado:'kopiert',serie:'Reihe',ant:'vorheriges',sig:'nächstes',volver:'← Portfolio',ver:'Publikation ansehen',menu:'Menü öffnen',bajar:'Nach unten',ampliar:'Bild vergrößern',cerrar:'Schließen',
      trabajo:'Arbeit',estudios:'Studium',premio:'Preis',proyectos:'Projekte',ejercicios:'Übungen',publicaciones:'Publikationen',concursos:'Wettbewerbe',maquetas:'Modelle'},
  sk:{contacto:'kontakt',cv:'CV',portfolio:'portfólio',todo:'všetko',hoy:'súčasnosť',programas:'Softvér',idiomas:'Jazyky',copiar:'kopírovať',copiado:'skopírované',serie:'Séria',ant:'predchádzajúci',sig:'nasledujúci',volver:'← portfólio',ver:'pozrieť publikáciu',menu:'Otvoriť menu',bajar:'Nadol',ampliar:'Zväčšiť obrázok',cerrar:'Zavrieť',
      trabajo:'práca',estudios:'štúdium',premio:'cena',proyectos:'projekty',ejercicios:'cvičenia',publicaciones:'publikácie',concursos:'súťaže',maquetas:'modely'}
};
function t(k){ return TXT[idioma][k] || k }
/* si falta el francés, italiano, alemán o eslovaco sale el inglés; si falta el inglés, el español */
function trad(o,k){ var a=idioma=='es'?[]:idioma=='en'?['en']:[idioma,'en']; for(var i=0;i<a.length;i++){ var x=o[k+'_'+a[i]]; if(x&&x.length) return x } return o[k] }
function v(o,k){ return String(trad(o,k)||'') }
function lista(o,k){ return trad(o,k)||[] }
function h(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'}) }
function slug(o){ return 'proyecto-'+o.carpeta }
function unicos(a){ return a.filter(function(x,i){return x && a.indexOf(x)==i}) }

/* aviso si hay un error en las fichas */
window.addEventListener('error',function(e){
  if(e.target && e.target.tagName=='IMG'){ sinImagen(e.target); return }
  if(e.message===undefined) return;
  var f=(e.filename||'').split('/').pop().split('?')[0];
  avisar('Hay un error en '+(f?'datos/'+f+(e.lineno?', cerca de la línea '+e.lineno:''):'un archivo de datos/')+'. Suele ser una coma o una comilla que falta.');
},true);
function avisar(s){ var a=$('#aviso'); a.textContent=s; a.hidden=false }
function sinImagen(i){
  if(!i.isConnected || i.closest('#visor')) return;
  var d=document.createElement('div'); d.className='falta'; d.textContent='Falta la imagen '+i.getAttribute('src'); i.replaceWith(d);
}

/* ── dibujar ── */
function pintar(){
  document.documentElement.lang=idioma;
  $('#nombre').textContent=A.nombre||''; $('#lema').textContent=A.lema||''; $('#bajo').textContent=v(A,'bajo_nombre');
  $$('#menu a').forEach(function(a){a.textContent=t(a.dataset.t)});
  $$('.abrir').forEach(function(b){b.setAttribute('aria-label',t('menu'))}); $('#bajar').setAttribute('aria-label',t('bajar')); $('#cerrar').setAttribute('aria-label',t('cerrar'));
  $$('#idioma button').forEach(function(b){b.classList.toggle('si',b.dataset.l==idioma)});
  galeria(); curriculum(); contacto(); ruta(true);
}
function galeria(){
  var tipos=unicos(P.map(function(p){return p.tipo}));
  $('#filtros').hidden=tipos.length<2;
  $('#filtros').innerHTML=[''].concat(tipos).map(function(x){return '<button data-f="'+h(x)+'" class="'+(x==filtro?'si':'')+'">'+h(x?t(x):t('todo'))+'</button>'}).join('');
  $('#tarjetas').className=A.galeria=='pinterest'?'pinterest':'';
  $('#tarjetas').innerHTML=P.filter(function(p){return !filtro||p.tipo==filtro}).map(function(p){
    return '<a class="tarjeta" href="#'+h(slug(p))+'"><div class="foto"><img loading="lazy" src="imagenes/'+h(p.carpeta)+'/portada.jpg" alt=""></div><h2>'+h(v(p,'titulo'))+'</h2><p>'+h(v(p,'subtitulo'))+'</p>'+(p.año?'<time>'+h(p.año)+'</time>':'')+'</a>'}).join('');
}
/* "partes": textos que cambian según la imagen por la que vas */
function parrafos(s){ return s.split(/\n\s*\n/).map(function(x){return x.trim()?'<p>'+h(x.trim())+'</p>':''}).join('') }
function ficha(p){
  var i=P.indexOf(p), n=+p.imagenes||0, pies=lista(p,'pies'), im='', pa=p.partes||[];
  for(var k=1;k<=n;k++){
    pa.forEach(function(q){ if((+q.desde||1)==k) im+='<div class="parte-movil"><h3>'+h(v(q,'titulo'))+'</h3>'+parrafos(v(q,'texto'))+'</div>' });
    var a=(k<10?'0':'')+k, pie=pies[k-1]||'';
    im+='<figure><button aria-label="'+h(t('ampliar')+(pie?': '+pie:''))+'"><img '+(k>2?'loading="lazy" ':'')+'src="imagenes/'+h(p.carpeta)+'/'+a+'.jpg" alt="'+h(pie)+'"></button>'+(pie?'<figcaption>'+h(pie)+'</figcaption>':'')+'</figure>' }
  var ser=p.serie?P.filter(function(q){return q.serie==p.serie}).reverse():[];
  var ant=P[i-1], sig=P[i+1];
  $('#v-proyecto').innerHTML=
   '<aside class="lado meta"><a class="suelto" href="#portfolio">'+t('volver')+'</a>'+
     '<p class="dato"><b>'+h(p.año)+'</b></p>'+v(p,'datos').split('|').map(function(d){return '<p class="dato">'+h(d.trim())+'</p>'}).join('')+
     (p.instagram||p.enlace?'<div class="grupo dato">'+(p.enlace?'<p><a href="'+h(p.enlace)+'" target="_blank" rel="noopener">'+t('ver')+'</a></p>':'')+(p.instagram?'<p><a href="'+h(p.instagram)+'" target="_blank" rel="noopener">Instagram</a></p>':'')+'</div>':'')+
     (ser.length>1?'<div class="grupo dato serie">'+(ser.some(function(q){return v(q,'titulo')==v(p,'serie')})?'':'<p>'+h(v(p,'serie'))+'</p>')+ser.map(function(q){return '<a class="'+(q==p?'si':'')+'" href="#'+h(slug(q))+'">'+h(v(q,'titulo'))+'</a>'}).join('')+'</div>':'')+'</aside>'+
   '<div class="imgs">'+im+'</div>'+
   '<div class="lado texto"><h1>'+h(v(p,'titulo'))+'</h1><h2>'+h(v(p,'subtitulo'))+'</h2>'+parrafos(v(p,'texto'))+
     (pa.length?'<div class="partes">'+pa.map(function(q,j){return '<div class="parte"><button data-parte="'+(+q.desde||1)+'" aria-expanded="false">'+h(v(q,'titulo'))+'</button><div class="cuerpo"><div>'+parrafos(v(q,'texto'))+'</div></div></div>'}).join('')+'</div>':'')+'</div>'+
   '<div class="sigue"><div>'+(ant?'<a href="#'+h(slug(ant))+'"><span>'+t('ant')+'</span>'+h(v(ant,'titulo'))+'</a>':'')+'</div><div style="text-align:right">'+(sig?'<a href="#'+h(slug(sig))+'"><span>'+t('sig')+'</span>'+h(v(sig,'titulo'))+'</a>':'')+'</div></div>';
  $$('#v-proyecto img').forEach(function(m){ var f=function(){m.classList.toggle('ancha',m.naturalWidth/m.naturalHeight>1.25); if(p.partes) parteActual()}; m.complete?f():m.onload=f });
}
function fecha(s){
  if(!s) return t('hoy');
  var x=String(s).split('-'); if(!x[1]) return x[0];
  return new Intl.DateTimeFormat(idioma,{month:'short',year:'numeric'}).format(new Date(+x[0],+x[1]-1,1));
}
function curriculum(){
  var d=new Date(), hoy=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2);
  var E=C.slice().sort(function(a,b){ return String(b.fin||hoy).localeCompare(String(a.fin||hoy)) || String(b.inicio).localeCompare(String(a.inicio)) });
  var et=unicos(C.map(function(c){return c.tipo})).concat(unicos(C.map(function(c){return c.lugar})));
  var ok=function(c){ return fcv.every(function(f){return c.tipo==f||c.lugar==f}) };
  $('#v-cv').innerHTML='<div class="quien"><div><h1>'+h(A.nombre_contacto)+'<br>'+h(A.apellidos)+'</h1><p>'+h(v(A,'perfil'))+'</p></div>'+(A.foto?'<img src="'+h(A.foto)+'" alt="'+h(A.nombre_contacto)+'">':'')+'</div>'+
   '<div class="filtros">'+et.map(function(x){return '<button class="et '+(fcv.indexOf(x)>=0?'si':'')+'" aria-pressed="'+(fcv.indexOf(x)>=0)+'" data-e="'+h(x)+'">'+h(t(x))+'</button>'}).join('')+'</div>'+
   '<div id="linea"><div id="hecho"></div>'+E.filter(ok).map(function(c){
     return '<div class="hito"><svg class="cruz" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1v22M1 12h22"/></svg><div class="cuando">'+h(fecha(c.inicio))+(c.fin&&c.fin==c.inicio?'':' – '+h(fecha(c.fin)))+'</div><div><h2>'+h(v(c,'titulo'))+'</h2>'+(c.centro?h(v(c,'centro')):'')+(v(c,'texto')?'<p>'+h(v(c,'texto'))+'</p>':'')+
     '<div class="ets"><span class="et '+h(c.tipo)+'">'+h(t(c.tipo))+'</span>'+(c.lugar?'<span class="et">'+h(c.lugar)+'</span>':'')+'</div></div></div>'}).join('')+'</div>'+
   '<div class="final">'+['programas','idiomas'].map(function(k){var s=v(A,k);return s?'<div><h2>'+t(k)+'</h2>'+(k=='idiomas'?'<ul>'+s.split(',').map(function(x){return '<li>'+h(x.trim())+'</li>'}).join('')+'</ul>':'<p>'+h(s)+'</p>')+'</div>':''}).join('')+'</div>';
}
function contacto(){
  var ig=String(A.instagram||'').replace(/^@/,'');
  $('#v-contacto').innerHTML='<h1>'+h(A.nombre_contacto)+'<br>'+h(A.apellidos)+'</h1>'+
   [A.correo,A.correo_2].filter(Boolean).map(function(c){return '<div class="via"><a href="mailto:'+h(c)+'?subject='+encodeURIComponent(v(A,'asunto_correo'))+'">'+h(c)+'</a><button data-c="'+h(c)+'">'+t('copiar')+'</button></div>'}).join('')+
   (ig?'<div class="via"><a href="https://www.instagram.com/'+h(ig)+'/" target="_blank" rel="noopener">@'+h(ig)+'</a></div>':'')+
   (v(A,'disponibilidad')?'<div class="via">'+h(v(A,'disponibilidad'))+'</div>':'');
}

/* ── navegación ── */
function ruta(quieta){
  var k=location.hash.slice(1)||'inicio', y=scrollY, p=P.filter(function(q){return slug(q)==k})[0], antes=vista;
  vista=p?'proyecto':k=='cv'||k=='contacto'?k:'casa';
  if(quieta!==true && antes=='casa' && vista!='casa') ultimo=y;
  ['casa','proyecto','cv','contacto'].forEach(function(x){$('#v-'+x).hidden=x!=vista});
  if(p) ficha(p);
  $$('#menu a').forEach(function(a){a.classList.toggle('aqui',a.hash=='#'+(p?'portfolio':k))});
  menu(false);
  if(quieta!==true || !arrancado){
    if(vista!='casa') ir(0);
    else if(k=='portfolio') ir(antes=='proyecto'&&ultimo>innerHeight/2?ultimo:$('#portada').offsetHeight, antes=='casa'&&arrancado);
    else ir(0, antes=='casa'&&arrancado);
  }
  mover();
}
var arrancado=false, calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ir(y,suave){ scrollTo({top:y,behavior:suave&&!calma?'smooth':'instant'}) }
/* el desplegable sale de la cruz izquierda que toques: la de arriba o la de abajo */
function menu(b){
  var m=$('#menu');
  if(b) m.classList.toggle('alto',b.classList.contains('c1'));
  m.classList.toggle('si',!!b);
  $$('.abrir').forEach(function(x){x.setAttribute('aria-expanded',x==b)});
}

/* abre el texto de la parte que se está viendo */
function parteActual(){
  var b=$$('#v-proyecto [data-parte]'); if(!b.length) return;
  var f=$$('#v-proyecto figure'), fin=innerHeight+scrollY>=document.documentElement.scrollHeight-4, si=0;
  b.forEach(function(x,j){ var g=f[+x.dataset.parte-1]; if(j&&g&&scrollY>4&&(fin||g.getBoundingClientRect().top<innerHeight*.55)) si=j });
  b.forEach(function(x,j){ x.setAttribute('aria-expanded',j==si); x.parentNode.classList.toggle('si',j==si) });
}
/* el nombre viaja del centro a la esquina según bajas */
function mover(){
  var n=$('#nombre'), H=$('#portada').offsetHeight||innerHeight, W=document.documentElement.clientWidth;
  var p=vista=='casa'?Math.min(1,Math.max(0,scrollY/(H*.8))):1, e=p*p*(3-2*p);
  var cs=getComputedStyle(document.body), m=$('#lineas').offsetTop, cz=$('.c2').getBoundingClientRect().width;
  var fino=parseFloat(cs.getPropertyValue('--nombre-cabecera'))/200, gordo=Math.min(W*(parseFloat(cs.getPropertyValue('--ancho-centro'))||.6)/n.offsetWidth, .95);
  var s0=gordo, s1=fino, w=n.offsetWidth, a=n.offsetHeight;
  var x0=(W-w*s0)/2, y0=H/2-a*s0*.74, x1=m+cz/2+10, y1=m-a*s1*.56;
  var s=s0+(s1-s0)*e;
  n.style.transform='translate('+(x0+(x1-x0)*e)+'px,'+(y0+(y1-y0)*e)+'px) scale('+s+')';
  n.style.visibility='visible'; n.classList.toggle('chico',e>.6);
  $('#bajo').style.marginTop=(a*s0*.36+6)+'px'; $('#bajo').style.opacity=1-Math.min(1,p*2.5);
  $('#lema').style.opacity=Math.max(0,p*2-1); $('#lineas').style.opacity=1-Math.min(1,p*2);
  $$('.barra').forEach(function(b){b.style.opacity=p<1?Math.max(0,p*3-2):1});
  var fin=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  $('#bajar').classList.toggle('arriba-ya',fin&&scrollY>4);
  $('#bajar').disabled=document.documentElement.scrollHeight<=innerHeight+4;
  if(vista=='proyecto') parteActual();
  if(vista=='cv'){ var l=$('#linea').getBoundingClientRect(); $('#hecho').style.height=Math.min(l.height,Math.max(0,innerHeight*.62-l.top))+'px' }
}

function arrancar(){
  if(!A.nombre){ avisar($('#aviso').textContent||'No se ha podido leer datos/ajustes.js. Suele ser una coma o una comilla que falta.'); }
  try{ idioma=localStorage.getItem('idioma')||'es' }catch(e){}
  if(!TXT[idioma]) idioma='es';
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  pintar(); arrancado=true;
  if(document.fonts) document.fonts.ready.then(mover);
  addEventListener('hashchange',ruta); addEventListener('scroll',mover,{passive:true}); addEventListener('resize',mover);

  /* un golpe de rueda en la portada lleva al portfolio */
  var viaje=0;
  addEventListener('wheel',function(e){
    if(vista!='casa'||e.ctrlKey) return;
    if(Date.now()-viaje<700){ e.preventDefault(); return }
    if(e.deltaY>0&&scrollY<innerHeight*.5){ e.preventDefault(); viaje=Date.now(); ir($('#portada').offsetHeight,true) }
  },{passive:false});

  /* con ratón basta con pasar por encima; en móvil, un toque */
  var raton=false, cierre;
  addEventListener('pointerdown',function(e){ raton=e.pointerType=='mouse' },true);
  $$('.abrir').concat($('#menu')).forEach(function(x){
    x.addEventListener('pointerenter',function(e){ if(e.pointerType!='mouse') return; clearTimeout(cierre); if(x.id!='menu') menu(x) });
    x.addEventListener('pointerleave',function(e){ if(e.pointerType!='mouse') return; clearTimeout(cierre); cierre=setTimeout(function(){menu(false)},280) });
  });

  document.addEventListener('click',function(e){
    var b=e.target.closest('button,a');
    if(!e.target.closest('#menu,.abrir')) menu(false);
    if(!b) return;
    if(b.classList.contains('abrir')) menu(raton&&e.detail||b.getAttribute('aria-expanded')!='true'?b:false);
    else if(b.id=='bajar'){
      if(b.classList.contains('arriba-ya')) ir(0,true);
      else if(vista=='casa'&&scrollY<innerHeight*.5) ir($('#portada').offsetHeight,true);
      else ir(scrollY+innerHeight*.75,true);
    }
    else if(b.dataset.l){ idioma=b.dataset.l; try{localStorage.setItem('idioma',idioma)}catch(x){} pintar() }
    else if(b.dataset.f!==undefined){ filtro=b.dataset.f; galeria(); mover() }
    else if(b.dataset.e){ var i=fcv.indexOf(b.dataset.e); i<0?fcv.push(b.dataset.e):fcv.splice(i,1); curriculum(); mover() }
    else if(b.dataset.c){ var ok=function(){b.textContent=t('copiado')}; navigator.clipboard&&navigator.clipboard.writeText(b.dataset.c).then(ok,function(){}) }
    else if(b.closest('figure')){ var m=b.querySelector('img'); if(!m) return; $('#visor div').className=''; $('#visor img').src=m.src; $('#visor img').alt=m.alt; $('#visor').showModal() }
    else if(b.dataset.parte){ var g=$$('#v-proyecto figure')[+b.dataset.parte-1]; if(g) ir(b.dataset.parte=='1'?0:scrollY+g.getBoundingClientRect().top-parseFloat(getComputedStyle($('.lado')).top),true) }
    else if(b.id=='cerrar') $('#visor').close();
    else if(b.hash&&b.hash==location.hash&&b.hash!='#cv'&&b.hash!='#contacto'){ e.preventDefault(); ruta() }
  });
  /* en el visor: clic para acercar al punto donde pulsas, clic para alejar */
  $('#visor div').addEventListener('click',function(e){
    var d=this, r=$('#visor img').getBoundingClientRect(), fx=(e.clientX-r.left)/r.width, fy=(e.clientY-r.top)/r.height, z=d.classList.toggle('cerca');
    if(z){ d.scrollLeft=$('#visor img').offsetWidth*fx-innerWidth/2; d.scrollTop=$('#visor img').offsetHeight*fy-innerHeight/2 }
  });
  addEventListener('keydown',function(e){ if(e.key=='Escape') menu(false) });
}
