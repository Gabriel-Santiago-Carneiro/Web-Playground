function nomeNovo(t){var n=0;st.abas.forEach(function(a){if(a.tipo===t)n++;});
  var base=BASES[t]||"arquivo";
  return base+(n?n+1:"")+"."+TIPOS[t].ext;}
function criar(t){var id="a"+(st.n++);st.abas.push({id:id,tipo:t,nome:nomeNovo(t),cod:TIPOS[t].ini});st.ativa=id;salvar();render();vista("ed");}
function renderAbas(){
  var el=$("tabs");el.innerHTML="";
  st.abas.forEach(function(a){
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
}
function renomear(a){dialogo({titulo:"Renomear aba",texto:"Escolha o novo nome do arquivo.",campo:a.nome,ok:"Salvar",aoOk:function(v){v=(v||"").trim();if(!v)return;a.nome=v.slice(0,40);salvar();renderAbas();}});}
function excluir(a){dialogo({titulo:"Excluir aba",texto:"Excluir "+a.nome+"? Não dá para desfazer.",ok:"Excluir",perigo:true,aoOk:function(){
  var i=st.abas.indexOf(a);st.abas.splice(i,1);delete H[a.id];
  if(st.ativa===a.id){var p=st.abas[i]||st.abas[i-1];st.ativa=p?p.id:null;}
  salvar();render();}});}
