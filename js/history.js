var SK="compilador-snaps";
function lerSn(){try{var a=JSON.parse(localStorage.getItem(SK)||"[]");return Array.isArray(a)?a:[];}catch(e){return [];}}
function snapshot(){
  var a=st.abas.map(function(x){return {tipo:x.tipo,nome:x.nome,cod:x.cod};}),L=lerSn();
  if(!a.length||(L[0]&&JSON.stringify(L[0].a)===JSON.stringify(a)))return true;
  L.unshift({t:Date.now(),p:st.proj||"",m:"",a:a});L=L.slice(0,30);
  while(L.length>1&&!gravar(SK,L))L.pop();
  return gravar(SK,L);
}
function salvarHistorico(){
  var ok=gravar(KEY,st)&&gravar(IMK,IM)&&snapshot();
  if(!ok){msg("Sem espaço","O navegador não conseguiu salvar. Baixe o ZIP como backup.");return;}
  sujo=false;toast(st.abas.length?"Salvo no histórico":"Página salva (sem abas para o histórico)");
}
function dlgHist(){
  if(fechaProj)fechaProj();
  var c=document.createElement("div"),L=lerSn();c.className="proj";
  if(!L.length)c.innerHTML="<p>Nenhuma versão ainda. Use Editar › Salvar no histórico.</p>";
  L.forEach(function(s){
    var kb=Math.max(1,Math.round(s.a.reduce(function(n,x){return n+x.cod.length;},0)/1024)),dt=new Date(s.t).toLocaleString("pt-BR");
    c.appendChild(linha(dt,s.a.length+" aba(s), "+kb+" KB"+(s.m?", "+s.m:""),[["Restaurar",function(){confirmarSubst("Restaurar a versão de "+dt+" ("+s.a.length+" aba(s)).",function(){aplicar(s.a,IM,s.p);toast("Versão restaurada");});}]]));
    var d=document.createElement("small");d.style.cssText="display:block;color:var(--mute);padding:2px 0 4px";d.textContent=s.a.map(function(x){return x.nome;}).join(", ");c.appendChild(d);
  });
  if(L.length){var b=document.createElement("button");b.className="btn";b.style.marginTop="10px";b.textContent="Limpar histórico";b.onclick=function(){try{localStorage.removeItem(SK);}catch(e){}dlgHist();};c.appendChild(b);}
  fechaProj=abrirDlg({titulo:"Histórico de versões",texto:"Versões que você salvou neste navegador (até 30).",corpo:c});
}
$("hist").onclick=dlgHist;
$("savh").onclick=salvarHistorico;
