function vista(v){
  $("app").setAttribute("data-v",v);
  $("sv-ed").classList.toggle("on",v==="ed");$("sv-res").classList.toggle("on",v==="res");
  $("sv-ed").setAttribute("aria-pressed",v==="ed");$("sv-res").setAttribute("aria-pressed",v==="res");
}
$("sv-ed").onclick=function(){vista("ed");};
$("sv-res").onclick=function(){vista("res");};

var TK="compilador-tema",tema="auto";
try{var tv=localStorage.getItem(TK);if(tv==="claro"||tv==="escuro")tema=tv;}catch(e){}
function aparelhoEscuro(){try{return window.matchMedia("(prefers-color-scheme: dark)").matches;}catch(e){return false;}}
function aplicarTema(){
  var r=document.documentElement,b=$("tema");
  if(tema==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",tema==="claro"?"light":"dark");
  b.textContent=tema==="auto"?"◐":tema==="claro"?"☀":"☾";
  var nome=tema==="auto"?"automático (segue o aparelho)":tema;
  b.title="Tema: "+nome;b.setAttribute("aria-label","Tema: "+nome+". Toque para alternar.");
}
$("tema").onclick=function(){
  var ordem=aparelhoEscuro()?["auto","claro","escuro"]:["auto","escuro","claro"];
  tema=ordem[(ordem.indexOf(tema)+1)%3];
  try{if(tema==="auto")localStorage.removeItem(TK);else localStorage.setItem(TK,tema);}catch(e){}
  aplicarTema();
};
aplicarTema();
