(function(){"use strict";
var c=document.getElementById("bcard"),j=document.getElementById("bcard-d");if(!c||!j)return;
var D;try{D=JSON.parse(j.textContent);}catch(e){return;}
var num=c.querySelector(".bcard-n b"),un=c.querySelector(".bcard-n span"),ctx=c.querySelector("small"),frase=document.querySelector(".bporta"),pb=c.querySelector(".bc-t button[aria-pressed=true]"),PAD=pb?pb.getAttribute("data-t"):D[0].t,PAL=!(acha(PAD)||{}).v;
function acha(t){for(var i=0;i<D.length;i++)if(D[i].t===t)return D[i];return null;}
function linha(cls,txt,forte,depois){var e=c.querySelector("."+cls);if(!txt&&!forte){if(e)e.hidden=true;return;}
 if(!e){e=document.createElement("span");e.className=cls;(c.querySelector(".bcard-v")||c).appendChild(e);}e.hidden=false;e.textContent=txt;
 if(forte){var b=document.createElement("b");b.textContent=forte;e.appendChild(b);e.appendChild(document.createTextNode(depois||""));}}
function pinta(t,al){var d=acha(t);if(!d)return false;if(al&&!d.a)al=false;if(!al&&!d.v)al=true;
 var p=al?d.a:d.v,o=al?d.v:d.a;
 num.textContent="R$ "+p[0];un.textContent=al?"/m² ao mês":"/m²";ctx.textContent=p[1];
 if(o)linha("bcard-alu",al?"À venda: ":"Aluguel: ","R$ "+o[0]+"/m²",al?"":" ao mês");else linha("bcard-alu","");
 linha("bcard-aviso",p[2]?"amostra pequena: leia como indicativo":"");
 [].forEach.call(c.querySelectorAll(".bc-t button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-t")===t?"true":"false");});
 if(frase)frase.hidden=!(t==="apartamento"&&!al);
 [].forEach.call(document.querySelectorAll('main a[href*="/calculadora/?cid="]'),function(a){try{var u=new URL(a.href);u.searchParams.set("cat",t);u.searchParams.set("op",al?"aluguel":"venda");a.href=u.toString();}catch(e){}});
 var bm=document.getElementById("bmapa");if(bm){try{var M=JSON.parse(bm.getAttribute("data-mp"))[t],tem=M&&M[1].indexOf(al?"a":"v")>=0;bm.parentNode.hidden=!tem;if(tem)bm.setAttribute("href","../"+(M[0]?M[0]+"/":"")+"#mapa="+bm.getAttribute("data-b")+"&op="+(al?"aluguel":"venda"));}catch(e){}}
 ult=[t,al];window.mqFrag=t===PAD&&al===PAL?"":"#t="+t+(al?"-aluguel":"");return true;}
function ev(n,r){try{if(window.mqEv)mqEv(n,r,"bairro");}catch(e){}}
var ult=null;function doLink(){var m=(location.hash||"").match(/^#t=([a-z]+)(-aluguel)?$/);if(m&&pinta(m[1],!!m[2]))ev("bairro_contextual",m[1]+(m[2]||""));}
c.addEventListener("click",function(e){var b=e.target.closest?e.target.closest("button[data-t]"):null;if(!b)return;
 var t=b.getAttribute("data-t");if(pinta(t,!!(ult?ult[1]:PAL))){ev("bairro_tipo",t);try{history.replaceState(null,"",window.mqFrag||location.pathname+location.search);}catch(x){}}});
window.addEventListener("hashchange",doLink);doLink();
document.addEventListener("DOMContentLoaded",function(){frase=document.querySelector(".bporta");if(ult)pinta(ult[0],ult[1]);});
})();