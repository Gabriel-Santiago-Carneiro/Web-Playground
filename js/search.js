var sr=$("sr"),sq=$("sq"),sp2=$("sp2");
function rx(){var q=sq.value;if(!q)return null;return new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),$("s-caso").checked?"g":"gi");}
function escopo(){return $("s-todas").checked?st.abas:(ativa()?[ativa()]:[]);}
function pa(v){var r=rx(),o=[],m;if(!r)return o;while((m=r.exec(v)))o.push(m.index);return o;}
function contar(){
  var n=0,k=0,tx="";
  if(rx()){escopo().forEach(function(t){var c=pa(t.cod).length;if(c){n+=c;k++;}});tx=n+(n===1?" resultado":" resultados")+($("s-todas").checked&&k>1?" em "+k+" abas":"");}
  $("sn").textContent=tx;
}
function abrirBusca(){
  if(ED){var ta=ED.ta,x=ta.value.slice(ta.selectionStart,ta.selectionEnd);if(x&&x.indexOf("\n")<0&&x.length<80)sq.value=x;}
  sr.hidden=false;sq.focus();sq.select();contar();
}
function fecharBusca(){sr.hidden=true;if(ED)ED.ta.focus();}
function marcar(i){var L=sq.value.length;ED.ta.focus();ED.ta.setSelectionRange(i,i+L);ED.ver();}
function prox(dir){
  if(!rx()||!ED)return;
  var ta=ED.ta,pos=pa(ta.value),s=ta.selectionStart,e=ta.selectionEnd,i,n=st.abas.length,ix,j,t,q;
  if(dir>0){for(i=0;i<pos.length;i++)if(pos[i]>=(e>s?e:s))break;if(i<pos.length){marcar(pos[i]);return;}}
  else{for(i=pos.length-1;i>=0;i--)if(pos[i]<s)break;if(i>=0){marcar(pos[i]);return;}}
  if($("s-todas").checked&&n>1){
    ix=st.abas.indexOf(ativa());
    for(j=1;j<n;j++){
      t=st.abas[(((ix+dir*j)%n)+n)%n];q=pa(t.cod);
      if(q.length){st.ativa=t.id;salvar();render();marcar(dir>0?q[0]:q[q.length-1]);return;}
    }
  }
  if(pos.length)marcar(dir>0?pos[0]:pos[pos.length-1]);
}
function substUm(){
  var r=rx();if(!r||!ED)return;
  var ta=ED.ta,s=ta.selectionStart,e=ta.selectionEnd,x=ta.value.slice(s,e),rep=sp2.value;
  if(e>s&&x.length===sq.value.length&&(x===sq.value||(!$("s-caso").checked&&x.toLowerCase()===sq.value.toLowerCase()))){
    ED.set(ta.value.slice(0,s)+rep+ta.value.slice(e),s+rep.length);
  }
  prox(1);contar();
}
function substTudo(){
  var r=rx();if(!r)return;
  var rep=sp2.value,n=0,at=ativa();
  escopo().forEach(function(t){
    var k=0,nv=t.cod.replace(r,function(){k++;return rep;});
    if(!k)return;n+=k;
    if(t===at&&ED)ED.set(nv);else{t.cod=nv;delete H[t.id];}
  });
  salvar();renderAbas();contar();$("sn").textContent=n+(n===1?" substituição":" substituições");agendar();
}
sq.oninput=contar;$("s-todas").onchange=contar;$("s-caso").onchange=contar;
sq.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();prox(e.shiftKey?-1:1);}});
sp2.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();substUm();}});
$("s-ant").onclick=function(){prox(-1);};$("s-prox").onclick=function(){prox(1);};
$("s-um").onclick=substUm;$("s-all").onclick=substTudo;$("s-x").onclick=fecharBusca;
$("busc").onclick=abrirBusca;
