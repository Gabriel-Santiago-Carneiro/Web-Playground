var R={
  cmL:/\/\/[^\n]*/.source,
  cmB:/\/\*[\s\S]*?(?:\*\/|(?![\s\S]))/.source,
  str:/"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?/.source,
  tpl:/`(?:[^`\\]|\\[\s\S])*`?/.source,
  num:/\b\d+(?:\.\d+)?\b/.source,
  fn:/\b[A-Za-z_$][\w$]*(?=\()/.source
};
var KJ="const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|default|async|await|try|catch|finally|throw|typeof|instanceof|in|null|undefined|true|false|this|super";
var KT="interface|type|enum|implements|public|private|protected|readonly|number|string|boolean|any|unknown|never|as";
var KP="echo|print|function|return|if|else|elseif|foreach|for|while|switch|case|break|continue|new|class|extends|public|private|protected|static|null|true|false|array|isset|empty|include|require|require_once|include_once|use|namespace|try|catch|throw|as";
function run(code,rules){
  if(!rules.length)return esc(code);
  var re=rules.re||(rules.re=new RegExp(rules.map(function(r){return "("+r[0]+")";}).join("|"),rules.flags||"gm"));
  re.lastIndex=0;
  var out="",last=0,m,i,cl,tx;
  while((m=re.exec(code))){
    tx=m[0];if(!tx){re.lastIndex++;continue;}
    i=1;while(m[i]===undefined)i++;
    cl=rules[i-1][1];
    out+=esc(code.slice(last,m.index));
    out+=typeof cl==="function"?cl(tx):cl?'<span class="'+cl+'">'+esc(tx)+"</span>":esc(tx);
    last=m.index+tx.length;
  }
  return out+esc(code.slice(last));
}
var TAGR=[[/"[^"]*"?|'[^']*'?/.source,"s"],[/<\/?[\w:-]+/.source,"t"],[/\/?>/.source,"t"],[/[\w:@.-]+(?=\s*=)/.source,"a"]];
function htmlTag(t){return run(t,TAGR);}
var RC={};
function kw(l){return "\\b(?:"+l+")\\b";}
function construir(t){
  if(t==="js"||t==="ts"||t==="node")return [[R.cmL+"|"+R.cmB,"c"],[R.str+"|"+R.tpl,"s"],[R.num,"n"],[kw(KJ+(t==="ts"?"|"+KT:"")),"k"],[R.fn,"f"]];
  if(t==="html")return [[/<!--[\s\S]*?(?:-->|(?![\s\S]))/.source,"c"],[/<![A-Za-z][^>]*>?/.source,"k"],[/<\/?[A-Za-z][^>]*>?/.source,htmlTag],[/&[#\w]+;/.source,"n"]];
  if(t==="css")return [[R.cmB,"c"],[R.str,"s"],[/@[\w-]+/.source,"k"],[/#[0-9a-fA-F]{3,8}\b/.source,"n"],[/[.#][A-Za-z_-][\w-]*/.source,"t"],[/[A-Za-z-]+(?=\s*:\s)/.source,"a"],[/[A-Za-z_-][\w-]*/.source,""],[/\d*\.?\d+(?:px|em|rem|vh|vw|ch|ms|s|deg|fr|%)?/.source,"n"]];
  if(t==="json")return [[/"(?:[^"\\\n]|\\.)*"(?=\s*:)/.source,"a"],[R.str,"s"],[/-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/.source,"n"],[/\b(?:true|false|null)\b/.source,"k"]];
  if(t==="php")return [[R.cmL+"|#[^\\n]*|"+R.cmB,"c"],[R.str,"s"],[/\$[A-Za-z_]\w*/.source,"v"],[/<\?php|<\?=|\?>/.source,"t"],[R.num,"n"],[kw(KP),"k"],[R.fn,"f"]];
  if(t==="md")return [[/```[\s\S]*?(?:```|(?![\s\S]))/.source,"s"],[/`[^`\n]*`?/.source,"s"],[/^#{1,6}[^\n]*/.source,"k"],[/\*\*[^*\n]+\*\*/.source,"f"],[/\[[^\]\n]*\]\([^)\n]*\)/.source,"t"],[/^[ \t]*(?:[-*+]|\d+\.)(?=\s)/.source,"n"],[/^>[^\n]*/.source,"c"]];
  if(t==="py")return [[/#[^\n]*/.source,"c"],[/"""[\s\S]*?(?:"""|(?![\s\S]))|'''[\s\S]*?(?:'''|(?![\s\S]))/.source,"s"],[R.str,"s"],[/@[\w.]+/.source,"t"],[R.num,"n"],[kw("def|class|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|with|try|except|finally|raise|pass|break|continue|lambda|None|True|False|yield|global|async|await|self"),"k"],[R.fn,"f"]];
  if(t==="scss")return [[R.cmL+"|"+R.cmB,"c"],[R.str,"s"],[/@[\w-]+/.source,"k"],[/\$[\w-]+/.source,"v"],[/#[0-9a-fA-F]{3,8}\b/.source,"n"],[/[.#][A-Za-z_-][\w-]*|&/.source,"t"],[/[A-Za-z-]+(?=\s*:\s)/.source,"a"],[/[A-Za-z_-][\w-]*/.source,""],[/\d*\.?\d+(?:px|em|rem|vh|vw|ch|ms|s|deg|fr|%)?/.source,"n"]];
  if(t==="svg"||t==="xml")return [[/<!--[\s\S]*?(?:-->|(?![\s\S]))/.source,"c"],[/<\?[\s\S]*?(?:\?>|(?![\s\S]))/.source,"k"],[/<!\[CDATA\[[\s\S]*?(?:\]\]>|(?![\s\S]))/.source,"s"],[/<![A-Za-z][^>]*>?/.source,"k"],[/<\/?[A-Za-z_][^>]*>?/.source,htmlTag],[/&[#\w]+;/.source,"n"]];
  if(t==="yaml")return [[/#[^\n]*/.source,"c"],[R.str,"s"],[/^[ \t]*-(?=\s)/.source,"n"],[/[A-Za-z_][\w.-]*(?=[ \t]*:(?:\s|$))/.source,"a"],[/\b(?:true|false|null|yes|no|on|off)\b/.source,"k"],[/-?\b\d+(?:\.\d+)?\b/.source,"n"],[/[&*][\w-]+/.source,"v"]];
  if(t==="sql"){
    var KS="select|from|where|insert|into|values|update|set|delete|create|table|alter|drop|add|column|index|primary|key|foreign|references|not|null|and|or|in|like|between|join|inner|left|right|outer|full|on|group|by|order|asc|desc|limit|offset|having|distinct|as|union|all|case|when|then|else|end|default|unique|check|view|exists|is|if|serial|integer|int|text|varchar|boolean|date|timestamp";
    var rq=[[/--[^\n]*/.source+"|"+R.cmB,"c"],[/'(?:[^']|'')*'?|"(?:[^"]|"")*"?/.source,"s"],[R.num,"n"],[kw(KS),"k"],[R.fn,"f"]];
    rq.flags="gmi";return rq;
  }
  return [];
}
function hl(code,t){return run(code,RC[t]||(RC[t]=construir(t)));}
