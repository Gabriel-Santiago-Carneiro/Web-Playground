function nomeNovo(t){var n=0;st.abas.forEach(function(a){if(a.tipo===t)n++;});
  var base=BASES[t]||"arquivo";
  return base+(n?n+1:"")+"."+TIPOS[t].ext;}
function criar(t,nome){var id="a"+(st.n++);st.abas.push({id:id,tipo:t,nome:nome||nomeNovo(t),cod:TIPOS[t].ini});st.ativa=id;salvar();render();vista("ed");}
function pedirNome(t){
  dialogo({titulo:"Nome do arquivo",texto:TIPOS[t].nome+": a extensão ."+TIPOS[t].ext+" é adicionada se faltar.",campo:nomeNovo(t),ok:"Criar",aoOk:function(v){
    var ext="."+TIPOS[t].ext,n=(v||"").trim().replace(/[\\\/:*?"<>|]/g,"_");
    if(!n||n.toLowerCase()===ext){criar(t);return;}
    if(n.slice(-ext.length).toLowerCase()!==ext)n+=ext;
    n=n.slice(0,-ext.length).slice(0,40-ext.length)+ext;
    if(st.abas.some(function(a){return a.nome.toLowerCase()===n.toLowerCase();})){toast("Já existe uma aba com o nome "+n);pedirNome(t);return;}
    criar(t,n);
  }});
  var i=document.querySelector(".bk input");if(i){var p=i.value.lastIndexOf(".");i.setSelectionRange(0,p<0?i.value.length:p);}
}
var FQ="",FT={};
function filtroAtivo(){return !!FQ||Object.keys(FT).length>0;}
function passaFiltro(a){
  if(FQ&&a.nome.toLowerCase().indexOf(FQ)<0)return false;
  var ks=Object.keys(FT);return !ks.length||!!FT[a.tipo];
}
function montarFiltro(){
  var box=$("flt-l");if(!box)return;
  var cont={},ordem=[];
  st.abas.forEach(function(a){if(!cont[a.tipo]){cont[a.tipo]=0;ordem.push(a.tipo);}cont[a.tipo]++;});
  Object.keys(FT).forEach(function(k){if(!cont[k])delete FT[k];});
  ordem.sort(function(a,b){var x=rankT(TIPOS[a].ext),y=rankT(TIPOS[b].ext);return x-y||(a<b?-1:1);});
  box.innerHTML="";
  if(!ordem.length){var v=document.createElement("div");v.className="fh";v.textContent="Nenhuma aba aberta.";box.appendChild(v);}
  ordem.forEach(function(k){
    var l=document.createElement("label"),sp=document.createElement("span"),c=document.createElement("input"),n=document.createElement("small");
    c.type="checkbox";c.checked=!!FT[k];
    c.onchange=function(){if(c.checked)FT[k]=1;else delete FT[k];renderAbas(true);};
    sp.appendChild(c);sp.appendChild(document.createTextNode(" "+TIPOS[k].nome+" (."+TIPOS[k].ext+")"));
    n.textContent=cont[k];l.appendChild(sp);l.appendChild(n);box.appendChild(l);
  });
}
function renderAbas(soAbas){
  var el=$("tabs");el.innerHTML="";var mostradas=0;
  if(!soAbas)montarFiltro();
  var nf=Object.keys(FT).length,ft=$("flt-t");
  if(ft)ft.textContent="Filtrar"+(nf?" ("+nf+")":"");
  var fx=$("flt-x");if(fx)fx.disabled=!nf;
  st.abas.forEach(function(a){
    if(!passaFiltro(a))return;mostradas++;
    var t=document.createElement("div");t.className="tab"+(a.id===st.ativa?" on":"");t.style.setProperty("--c",TIPOS[a.tipo].cor);
    t.setAttribute("role","tab");t.setAttribute("aria-selected",a.id===st.ativa);t.title="Toque duplo para renomear";
    var dot=document.createElement("i");dot.className="dot";
    var s=document.createElement("span");s.textContent=a.nome;
    var x=document.createElement("button");x.className="x";x.textContent="×";x.setAttribute("aria-label","Excluir "+a.nome);
    x.onclick=function(e){e.stopPropagation();excluir(a);};
    t.appendChild(dot);t.appendChild(s);if(!EXEC[a.tipo]){var bd=document.createElement("small");bd.className="bd";bd.textContent="só ZIP";bd.title="Não roda no navegador: só entra no ZIP";t.appendChild(bd);}t.appendChild(x);
        t.addEventListener("pointerup",function(e){
      if(e.target===x)return;var agora=Date.now();
      if(agora-tapT<350&&tapId===a.id){tapT=0;renomear(a);return;}
      tapT=agora;tapId=a.id;if(st.ativa!==a.id){st.ativa=a.id;salvar();render();}
    });
    el.appendChild(t);
  });
  if(!mostradas&&st.abas.length&&filtroAtivo()){var ev=document.createElement("span");ev.className="fvazio";ev.textContent="Nenhuma aba corresponde à pesquisa ou ao filtro";el.appendChild(ev);}
  var fc=$("fchjn"),gr=$("m-grp");if(fc)fc.disabled=!st.abas.length;if(gr)gr.disabled=st.abas.length<2;
}
function renomear(a){dialogo({titulo:"Renomear aba",texto:"Escolha o novo nome do arquivo.",campo:a.nome,ok:"Salvar",aoOk:function(v){v=(v||"").trim();if(!v)return;a.nome=v.slice(0,40);salvar();renderAbas();}});}
function excluir(a){dialogo({titulo:"Excluir aba",texto:"Excluir "+a.nome+"? Não dá para desfazer.",ok:"Excluir",perigo:true,aoOk:function(){
  var i=st.abas.indexOf(a);st.abas.splice(i,1);delete H[a.id];
  if(st.ativa===a.id){var p=st.abas[i]||st.abas[i-1];st.ativa=p?p.id:null;}
  salvar();render();}});}

function fecharTodasAbas(){
  if(!st.abas.length)return;
  var n=st.abas.length;
  dialogo({titulo:"Fechar todas as abas",texto:"Fechar as "+n+(n===1?" aba":" abas")+" do editor? Não dá para desfazer.",ok:"Fechar todas",perigo:true,aoOk:function(){
    st.abas.forEach(function(a){delete H[a.id];});
    st.abas=[];st.ativa=null;salvar();render();toast("Todas as abas foram fechadas");
  }});
}
var ORDT=["html","css","scss","js","ts","json","php","py","sql","xml","yaml","svg","md","txt"];
function rankT(t){var i=ORDT.indexOf(t);return i<0?99:i;}
function agruparPorTipo(){
  if(st.abas.length<2){toast("Nenhum arquivo para agrupar");return;}
  var antes=st.abas.map(function(a){return a.id;}).join(),tipos=[];
  var arr=st.abas.map(function(a,i){var e=(TIPOS[a.tipo]&&TIPOS[a.tipo].ext)||"outros";if(tipos.indexOf(e)<0)tipos.push(e);return {a:a,i:i,e:e};});
  arr.sort(function(x,y){return rankT(x.e)-rankT(y.e)||(x.e<y.e?-1:x.e>y.e?1:0)||x.i-y.i;});
  st.abas=arr.map(function(x){return x.a;});
  tipos.sort(function(a,b){return rankT(a)-rankT(b)||(a<b?-1:1);});
  if(st.abas.map(function(a){return a.id;}).join()!==antes){salvar();renderAbas();}
  toast("Abas agrupadas por tipo: "+tipos.map(function(t){return "."+t;}).join(", "));
}
$("fchjn").onclick=fecharTodasAbas;
$("m-grp").onclick=agruparPorTipo;

var bq=$("busca-aba");
bq.addEventListener("input",function(){FQ=bq.value.trim().toLowerCase();renderAbas(true);});
bq.addEventListener("keydown",function(e){
  if(e.key==="Escape"){if(bq.value){e.stopPropagation();bq.value="";FQ="";renderAbas(true);}else bq.blur();}
  if(e.key==="Enter"){
    var p=null;st.abas.forEach(function(a){if(!p&&passaFiltro(a))p=a;});
    if(p){e.preventDefault();if(st.ativa!==p.id){st.ativa=p.id;salvar();render();}}
  }
});
$("flt-x").onclick=function(){FT={};renderAbas();};
