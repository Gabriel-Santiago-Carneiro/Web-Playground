var AK="compilador-auto",auto=false,tAuto=null;
try{auto=localStorage.getItem(AK)==="1";}catch(e){}
$("auto").checked=auto;
function agendar(){if(!auto)return;clearTimeout(tAuto);tAuto=setTimeout(function(){var a=ativa();if(a&&EXEC[a.tipo])executar(true);},ATR);}
$("auto").onchange=function(){auto=this.checked;try{localStorage.setItem(AK,auto?"1":"0");}catch(e){}if(auto)agendar();else clearTimeout(tAuto);};

function largura(w){
  var f=$("fr");f.style.width=w?w+"px":"";f.style.maxWidth="none";f.style.margin=w?"0 auto":"";f.style.boxShadow=w?"0 0 0 1px var(--line)":"";
  [].forEach.call(document.querySelectorAll(".outbar .d"),function(b){var on=+b.getAttribute("data-w")===w;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});
}
[].forEach.call(document.querySelectorAll(".outbar .d"),function(b){b.onclick=function(){painel("p");largura(+b.getAttribute("data-w"));};});
function tela(b){var o=$("out"),f=$("fs");o.classList.toggle("fs",b);f.textContent=b?"✕ Sair":"⛶";f.title=b?"Sair da tela cheia (Esc)":"Tela cheia (Esc sai)";}
$("fs").onclick=function(){tela(!$("out").classList.contains("fs"));};

var cih=[],cip=0;
function rodarCon(){
  var i=$("ci"),v=i.value.trim(),f=$("fr");if(!v)return;
  cih.push(v);cip=cih.length;i.value="";log("i","> "+v);
  if(f.hidden||!f.contentWindow){log("w","Execute a página primeiro (botão Executar).");return;}
  f.contentWindow.postMessage({cwx:v},"*");
}
$("cb").onclick=rodarCon;
$("ci").addEventListener("keydown",function(e){
  if(e.key==="Enter"){e.preventDefault();rodarCon();}
  else if(e.key==="ArrowUp"&&cip>0){e.preventDefault();this.value=cih[--cip];}
  else if(e.key==="ArrowDown"&&cip<cih.length){e.preventDefault();cip++;this.value=cih[cip]||"";}
});

document.addEventListener("keydown",function(e){
  var alt=e.altKey&&!e.ctrlKey&&!e.metaKey,dlg=document.querySelector(".bk");
  if(alt&&e.code==="KeyL"){e.preventDefault();formatar();}
  else if(alt&&e.code==="KeyF"){e.preventDefault();abrirBusca();}
  else if(e.key==="Escape"&&!dlg){if($("out").classList.contains("fs"))tela(false);else if(!sr.hidden)fecharBusca();}
});
