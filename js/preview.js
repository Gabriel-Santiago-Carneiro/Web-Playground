function md(src){
  var h=esc(src).replace(/```([\s\S]*?)```/g,function(m,c){return "<pre><code>"+c+"</code></pre>";});
  h=h.split(/\n{2,}/).map(function(b){
    if(/^<pre>/.test(b))return b;
    if(/^#{1,6} /.test(b)){var n=b.match(/^#+/)[0].length;return "<h"+n+">"+b.replace(/^#+ /,"")+"</h"+n+">";}
    if(/^[-*] /.test(b))return "<ul>"+b.split("\n").map(function(l){return "<li>"+l.replace(/^[-*] /,"")+"</li>";}).join("")+"</ul>";
    return "<p>"+b.replace(/\n/g,"<br>")+"</p>";
  }).join("\n");
  return h.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,"<code>$1</code>");
}
var tsPronto=null;
function carregarTS(){
  if(window.ts)return Promise.resolve();
  if(tsPronto)return tsPronto;
  tsPronto=new Promise(function(ok,err){var s=document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/typescript/5.4.5/typescript.min.js";
    s.onload=ok;s.onerror=function(){tsPronto=null;err(new Error("Não foi possível carregar o TypeScript."));};document.head.appendChild(s);});
  return tsPronto;
}
var CAP='<script>(function(){function f(t,a){try{parent.postMessage({cw:1,t:t,m:Array.prototype.map.call(a,function(x){if(x instanceof Error)return x.stack||x.message;if(typeof x==="object"){try{return JSON.stringify(x)}catch(e){}}return String(x)}).join(" ")},"*")}catch(e){}}'
+'["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){f(k==="warn"?"w":k==="error"?"e":"l",arguments);o.apply(console,arguments)}});'
+'window.addEventListener("error",function(e){try{parent.postMessage({cw:1,t:"e",m:e.message,l:e.lineno},"*")}catch(x){}});window.addEventListener("unhandledrejection",function(e){f("e",["Promessa rejeitada: "+e.reason])})})();<\/script>';
var CAP2='<script>window.addEventListener("message",function(e){var d=e.data;if(e.source!==parent||!d||typeof d.cwx!=="string")return;var t="r",m;try{m=(0,eval)(d.cwx)}catch(x){t="e";m=x&&x.stack||String(x)}try{m=typeof m==="object"&&m?JSON.stringify(m):String(m)}catch(x){m=String(m)}parent.postMessage({cw:1,t:t,m:m,a:d.cwa},"*")});<\/script>';
CAP+=CAP2;
var CAP3='<script>(function(){window.addEventListener("click",function(e){if(e.defaultPrevented)return;var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(/^(https?:|mailto:|tel:|data:|blob:|javascript:|\\/\\/)/i.test(h))return;e.preventDefault();if(h.charAt(0)==="#"){var id=h.slice(1);try{id=decodeURIComponent(id)}catch(x){}var el=id&&(document.getElementById(id)||document.getElementsByName(id)[0]);if(el)el.scrollIntoView();else window.scrollTo(0,0)}else console.warn("A prévia não abre outras páginas: "+h)});window.addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();console.log("Formulário enviado (a prévia não recarrega a página).")}})})();<\/script>';
CAP+=CAP3;
function limpar(){$("con").innerHTML="";$("nc").textContent="";nE=0;nW=0;cont();}
function log(t,m){if(t==="e"){nE++;estado("Erro");}else if(t==="w")nW++;cont();var c=$("con"),d=document.createElement("div");if(t!=="l")d.className=t;d.textContent=m;c.appendChild(d);c.scrollTop=c.scrollHeight;$("nc").textContent="("+c.children.length+")";}
function painel(n){var c=n==="c";$("pp").classList.toggle("on",!c);$("pc").classList.toggle("on",c);$("tp").classList.toggle("on",!c);$("tc").classList.toggle("on",c);$("limpar").hidden=!c;}
$("tp").onclick=function(){painel("p");};
$("tc").onclick=function(){painel("c");};
$("limpar").onclick=limpar;

var EXEC={html:1,css:1,js:1,ts:1,svg:1};
function norm(s){return String(s||"").trim().replace(/^\.?\//,"").toLowerCase();}
function achar(ref,tipos){var r=norm(ref);for(var i=0;i<st.abas.length;i++){var t=st.abas[i];if(tipos.indexOf(t.tipo)<0)continue;var n=norm(t.nome);if(r===n||(t.tipo==="ts"&&r===n.replace(/\.ts$/,".js")))return t;}return null;}
function seguro(c){return c.replace(/<\/script/gi,"<\\/script");}
function montar(tsm,exp){
  var usados={};
  function cod(t){var c=t.tipo==="ts"?tsm[t.id]:t.cod;return exp?c:"/*@cw:"+t.id+"*/"+c;}
  var htmlA=null,at=ativa();
  if(at&&at.tipo==="html")htmlA=at;else st.abas.forEach(function(x){if(!htmlA&&x.tipo==="html")htmlA=x;});
  var base;
  if(htmlA){base=htmlA.cod;}
  else{base='<!DOCTYPE html><html><head><meta charset="utf-8"></head><body></body></html>';if(!exp)log("w","Nenhuma aba HTML: o CSS e o JS foram carregados em uma página vazia.");}
  base=base.replace(/(\bsrc\s*=\s*["'])([^"']+\.svg)(["'])/gi,function(m,p1,ref,p3){var t=achar(ref,["svg"]);return t?p1+"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t.cod)+p3:m;});
  base=base.replace(/<link\b[^>]*>/gi,function(m){
    if(!/stylesheet/i.test(m))return m;
    var h=m.match(/href\s*=\s*["']?([^"'\s>]+)/i),t=h&&achar(h[1],["css"]);
    if(!t)return m;usados[t.id]=1;return "<style>\n"+t.cod+"\n</style>";});
  base=base.replace(/<script\b([^>]*?)\bsrc\s*=\s*["']?([^"'\s>]+)["']?([^>]*)>\s*<\/script>/gi,function(m,a1,src,a3){
    var t=achar(src,["js","ts"]);if(!t)return m;usados[t.id]=1;
    return "<script"+a1+a3+">\n"+seguro(cod(t))+"\n<\/script>";});
  var css=st.abas.filter(function(x){return x.tipo==="css"&&!usados[x.id];}).map(function(x){return "<style>\n"+x.cod+"\n</style>";}).join("\n");
  var js=st.abas.filter(function(x){return (x.tipo==="js"||x.tipo==="ts")&&!usados[x.id];}).map(function(x){return "<script>\n"+seguro(cod(x))+"\n<\/script>";}).join("\n");
  var CP=exp?"":CAP;if(/<head[^>]*>/i.test(base))base=base.replace(/<head[^>]*>/i,function(m){return m+CP;});else base=CP+base;
  if(css)base=/<\/head>/i.test(base)?base.replace(/<\/head>/i,function(){return css+"</head>";}):base.replace(CP,function(){return CP+css;});
  if(js)base=/<\/body>/i.test(base)?base.replace(/<\/body>/i,function(){return js+"</body>";}):base+js;
  if(exp)return comImgs(base);
  avisoFora();mapear(base);
  $("fr").srcdoc=comImgs(base);
}
function avisoFora(){if(quieto)return;
  var at=ativa(),fora=st.abas.filter(function(x){return !EXEC[x.tipo];});
  if(fora.length){log("w","Não rodam no navegador e só entram no ZIP: "+fora.map(function(x){return x.nome;}).join(", ")+".");
    if(at&&!EXEC[at.tipo])painel("c");}
}
function montarSvg(t){
  var svg=t.cod.replace(/<\?xml[\s\S]*?\?>/i,"").replace(/<!DOCTYPE[\s\S]*?>/i,"");
  if(!/<svg[\s>]/i.test(svg))log("e","Esta aba não tem uma tag svg.");
  $("fr").srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8">'+CAP+'<style>html,body{margin:0;height:100%}body{display:grid;place-items:center;background:#fff}svg{max-width:100%;max-height:100%}</style></head><body>'+svg+"</body></html>";
  avisoFora();
}
function executar(sil){var q0=sil===true;quieto=q0;
  if(st.abas.length)iniExec();
  if(!st.abas.length){if(q0)return;dialogo({titulo:"Nada para executar",texto:"Crie uma aba primeiro.",ok:"Entendi",aoOk:function(){}});return;}
  var ts=st.abas.filter(function(x){return x.tipo==="ts";});
  limpar();$("vz").hidden=true;$("fr").hidden=false;if(!q0){painel("p");vista("res");}
  var at0=ativa();if(at0&&at0.tipo==="svg"){montarSvg(at0);return;}
  if(!ts.length){montar({});return;}
  carregarTS().then(function(){
    var m={};ts.forEach(function(x){m[x.id]=window.ts.transpileModule(x.cod,{compilerOptions:{target:"ES2019"}}).outputText;});
    montar(m);
  }).catch(function(er){log("e",er.message);painel("c");});
}
$("run").onclick=executar;
document.addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&e.key==="Enter"&&!document.querySelector(".bk")){e.preventDefault();executar();}
});
