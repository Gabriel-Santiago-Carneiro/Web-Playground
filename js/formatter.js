function reind(s){
  var L=s.replace(/\r/g,"").split("\n"),d=0,bc=false,tp=false,out=[];
  L.forEach(function(raw){
    var t=raw.trim(),pre=bc||tp;
    if(!pre){
      if(!t){out.push("");return;}
      var m=/^[}\])]+/.exec(t);
      out.push("  ".repeat(Math.max(0,d-(m?m[0].length:0)))+t);
    }else out.push(raw);
    var x=pre?raw:t,i,c,q;
    for(i=0;i<x.length;i++){
      c=x[i];
      if(bc){if(c==="*"&&x[i+1]==="/"){bc=false;i++;}continue;}
      if(tp){if(c==="\\")i++;else if(c==="`")tp=false;continue;}
      if(c==="/"&&x[i+1]==="*"){bc=true;i++;continue;}
      if(c==="/"&&x[i+1]==="/"&&x[i-1]!==":")break;
      if(c==="`"){tp=true;continue;}
      if(c==='"'||c==="'"){q=c;for(i++;i<x.length&&x[i]!==q;i++)if(x[i]==="\\")i++;continue;}
      if("({[".indexOf(c)>=0)d++;else if(")}]".indexOf(c)>=0)d=Math.max(0,d-1);
    }
  });
  return out.join("\n").replace(/\n{3,}/g,"\n\n");
}
function splitCss(s){
  var o="",i=0,n=s.length,c,j,p=0,d=0,q;
  while(i<n){
    c=s[i];
    if(c==="/"&&s[i+1]==="*"){j=s.indexOf("*/",i+2);j=j<0?n:j+2;o+=s.slice(i,j);i=j;continue;}
    if(c==="/"&&s[i+1]==="/"&&!p){j=s.indexOf("\n",i);j=j<0?n:j;o+=s.slice(i,j)+"\n";i=j;continue;}
    if(c==='"'||c==="'"){q=c;for(j=i+1;j<n&&s[j]!==q;j++)if(s[j]==="\\")j++;o+=s.slice(i,j+1);i=j+1;continue;}
    if(c==="{"&&s[i-1]==="#"){j=s.indexOf("}",i);j=j<0?n:j+1;o+=s.slice(i,j);i=j;continue;}
    if(/\s/.test(c)){if(o===""||o.slice(-1)==="\n"){i++;continue;}}
    if(c==="(")p++;else if(c===")")p=Math.max(0,p-1);
    if(c==="{"&&!p){d++;o=o.replace(/\s+$/,"")+" {\n";}
    else if(c==="}"&&!p){d=Math.max(0,d-1);o=o.replace(/\s+$/,"")+"\n}\n"+(d?"":"\n");}
    else if(c===";"&&!p)o+=";\n";
    else o+=c;
    i++;
  }
  return o;
}
function fmtMarca(s,xml){
  var re=/<!--[\s\S]*?-->|<[^>]*>|[^<]+/g,V=/^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i,d=0,o=[],m,t,mm,nm,r2,j,k,inner;
  function p(x){o.push("  ".repeat(Math.max(0,d))+x);}
  while((m=re.exec(s))){
    t=m[0];
    if(t[0]!=="<"){t=t.replace(/\s+/g," ").trim();if(t)p(t);continue;}
    if(/^<(!|\?)/.test(t)){p(t);continue;}
    mm=/^<(\/)?([\w:.-]+)/.exec(t);if(!mm){p(t);continue;}
    nm=mm[2];
    if(mm[1]){d--;p(t);continue;}
    if(/\/>$/.test(t)||(!xml&&V.test(nm))){p(t);continue;}
    if(!xml&&/^(script|style|pre|textarea)$/i.test(nm)){
      j=s.toLowerCase().indexOf("</"+nm.toLowerCase(),re.lastIndex);if(j<0)j=s.length;
      k=s.indexOf(">",j);k=k<0?s.length:k+1;inner=s.slice(re.lastIndex,j);
      if(/^(pre|textarea)$/i.test(nm)){p(s.slice(m.index,k));}
      else if(!inner.trim()){p(t+s.slice(j,k));}
      else{p(t);d++;reind(inner.trim()).split("\n").forEach(function(l){p(l);});d--;p(s.slice(j,k));}
      re.lastIndex=k;continue;
    }
    r2=new RegExp("^([^<]*)</"+nm.replace(/[.]/g,"\\.")+"\\s*>","i").exec(s.slice(re.lastIndex));
    if(r2){p(t+r2[1].replace(/\s+/g," ").trim()+"</"+nm+">");re.lastIndex+=r2[0].length;continue;}
    p(t);d++;
  }
  return o.join("\n");
}
function formatar(){
  var a=ativa();if(!a||!ED)return;
  var t=a.tipo,v=ED.ta.value,r;
  function av(ti,tx){dialogo({titulo:ti,texto:tx,ok:"Entendi",aoOk:function(){}});}
  try{
    if(t==="json")r=JSON.stringify(JSON.parse(v),null,2);
    else if(t==="html"||t==="svg"||t==="xml")r=fmtMarca(v,t!=="html");
    else if(t==="css"||t==="scss")r=reind(splitCss(v));
    else if(t==="js"||t==="ts"||t==="node")r=reind(v);
    else{av("Formatar","Ainda não há formatação para "+TIPOS[t].nome+".");return;}
  }catch(er){av("Não foi possível formatar",er.message);return;}
  r=r.replace(/\s+$/,"")+"\n";
  if(r!==v)ED.set(r);
}
$("fmt").onclick=formatar;
