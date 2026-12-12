try{localStorage.removeItem("compilador-janelas");}catch(e){}
$("a11y").onclick=auditar;

if(!temSalvo&&!st.abas.length){st.abas=[];["html","css","js"].forEach(function(t){var id="a"+(st.n++);st.abas.push({id:id,tipo:t,nome:nomeNovo(t),cod:TIPOS[t].ini});});st.ativa=st.abas[0].id;salvar();}
else if(!ativa())st.ativa=st.abas[0]?st.abas[0].id:null;
render();
