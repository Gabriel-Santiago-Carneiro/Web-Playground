function auditoria(){
  var out=[],d=document;
  function nm(e){var s=e.tagName.toLowerCase();if(e.id)s+="#"+e.id;else if(typeof e.className==="string"&&e.className.trim())s+="."+e.className.trim().split(/\s+/)[0];return s;}
  function add(t,e){if(out.length<80)out.push({t:t,e:nm(e)});}
  [].forEach.call(d.querySelectorAll("img"),function(e){if(!e.hasAttribute("alt"))add("Imagem sem atributo alt",e);});
  [].forEach.call(d.querySelectorAll("input,select,textarea"),function(e){
    var ty=(e.type||"").toLowerCase();if(/^(hidden|submit|button|reset|image)$/.test(ty))return;
    if(!(e.labels&&e.labels.length)&&!e.getAttribute("aria-label")&&!e.getAttribute("aria-labelledby"))add("Campo sem label ou aria-label",e);});
  [].forEach.call(d.querySelectorAll("button,a[href],[role=button]"),function(e){
    var im=e.querySelector("img[alt]:not([alt=''])");
    if(!(e.textContent||"").trim()&&!e.getAttribute("aria-label")&&!e.getAttribute("aria-labelledby")&&!e.title&&!im&&!e.querySelector("svg title"))add((e.tagName==="A"?"Link":"Botão")+" sem texto acessível",e);});
  function rgb(s){var m=/rgba?\(([^)]+)\)/.exec(s);if(!m)return null;var p=m[1].split(/[ ,\/]+/).map(parseFloat);return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
  function lum(c){var v=[c.r,c.g,c.b].map(function(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4);});return .2126*v[0]+.7152*v[1]+.0722*v[2];}
  function fundo(e){while(e){var c=rgb(getComputedStyle(e).backgroundColor);if(c&&c.a>.95)return c;e=e.parentElement;}return {r:255,g:255,b:255,a:1};}
  var n=0;
  [].forEach.call(d.body.querySelectorAll("*"),function(e){
    if(n>=25||/^(script|style|svg|path|option)$/i.test(e.tagName))return;
    if(![].some.call(e.childNodes,function(x){return x.nodeType===3&&x.textContent.trim();}))return;
    var cs=getComputedStyle(e);if(cs.visibility==="hidden"||cs.display==="none")return;
    var fg=rgb(cs.color);if(!fg)return;
    var l1=lum(fg),l2=lum(fundo(e)),r=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05),px=parseFloat(cs.fontSize),big=px>=24||(px>=18.66&&+cs.fontWeight>=700),min=big?3:4.5;
    if(r<min){n++;add("Contraste baixo ("+r.toFixed(2)+":1, mínimo "+min+":1)",e);}
  });
  return JSON.stringify(out);
}
function mostraA11y(j){
  var L=[];try{L=JSON.parse(j);}catch(e){}
  var c=document.createElement("div");c.className="proj";
  if(!L.length)c.innerHTML="<p>Nada encontrado nas verificações básicas (alt, rótulos, botões/links vazios e contraste).</p>";
  L.forEach(function(x){c.appendChild(linha(x.t,x.e,[]));});
  log("i","A11y: "+L.length+" aviso(s)"+L.map(function(x){return "\n • "+x.t+" — "+x.e;}).join(""));
  if(fechaProj)fechaProj();
  fechaProj=abrirDlg({titulo:"Auditoria de acessibilidade",texto:L.length+" aviso(s) no HTML renderizado.",corpo:c});
}
function auditar(){
  var f=$("fr");
  if(!st.abas.some(function(x){return x.tipo==="html";})){msg("Sem HTML","Crie uma aba HTML para auditar.");return;}
  function go(){f.contentWindow.postMessage({cwx:"("+auditoria.toString()+")()",cwa:1},"*");}
  if(f.hidden||!f.contentWindow){pend=go;executar(true);}else go();
}
