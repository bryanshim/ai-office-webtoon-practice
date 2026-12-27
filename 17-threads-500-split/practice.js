// Threads 500자 제한: 긴 답글을 줄 단위로 나누되 코드 블록 중간은 표시를 붙여 나누기
const LIM=500;
const pack=(text,tag)=>{const out=[];let cur='';
 for(const line of text.split('\n')){
  if(line.length>LIM-20){if(cur)out.push(cur),cur='';for(let i=0;i<line.length;i+=LIM-20)out.push(line.slice(i,i+LIM-20));continue}
  const nxt=cur?cur+'\n'+line:line;if(nxt.length>LIM-20){out.push(cur);cur=line}else cur=nxt}
 if(cur)out.push(cur);
 return out.length>1?out.map((p,i)=>`(${tag} ${i+1}/${out.length})\n`+p):out};
const long=Array.from({length:40},(_,i)=>`console.log("단계 ${i+1}: 조사→분석→초안→500자 검사");`).join('\n');
const parts=pack(long,'코드');
console.log(parts.length+'개',parts.map(p=>p.length),parts.every(p=>p.length<=LIM)?'모두 통과':'초과');
