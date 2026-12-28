// marca com {A} as letras de alternativa citadas nas explicações das questões reais, para mudarem junto com a ordem
const L='(?<![\\p{L}\\d{])([A-E])(?![\\p{L}\\d}])';
const EXTRA={'PTh.t10':[['; E não fecha','; {E} não fecha']],'PTa.i3':[['A troca o mot','{A} troca o mot'],['E exagera:','{E} exagera:']]};
module.exports=function(id,t,log){
 (EXTRA[id]||[]).forEach(e=>{if(t.split(e[0]).length!==2)throw Error('extra '+id+' '+e[0]);t=t.replace(e[0],e[1])});
 return t.replace(new RegExp(L,'gu'),(m,c,i)=>{const an=t.slice(Math.max(0,i-2),i),de=t.slice(i+1);let nao='';
  if(/-$/.test(an))nao='artigo de lei';                                   // art. 18-A
  else if(c==='A'&&/^ ([IVX]+|[A-E])\b/.test(de))nao='artigo A + item';   // A II está / A D repete
  else if(/^[AE]$/.test(c)&&/^ [\p{Ll}"“\d]/u.test(de)&&/(^|[.:;!?)"”]\s|["“])$/.test(an)&&!/^ e [A-E]\b/.test(de))nao='começo de frase';
  if(nao){if(log)log(id,nao,t.slice(Math.max(0,i-15),i)+'['+c+']'+de.slice(0,22));return m}
  return'{'+c+'}'})};
