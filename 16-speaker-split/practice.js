// 시끄러운 카페에서 누가 말했나: 프레임별 (음높이Hz, 크기dB) k-평균 2개 군집 + 말 차례 세기
const F=[[120,60],[125,62],[118,61],[220,58],[230,57],[225,59],[122,63],[228,56],[119,60],[232,58]];
let c=[F[0],F[3]];
for(let it=0;it<10;it++){const g=[[],[]];F.forEach(p=>{const d=c.map(q=>(p[0]-q[0])**2+(p[1]-q[1])**2);g[d[0]<=d[1]?0:1].push(p)});
 c=g.map((s,i)=>s.length?[s.reduce((a,p)=>a+p[0],0)/s.length,s.reduce((a,p)=>a+p[1],0)/s.length]:c[i])}
const lab=F.map(p=>(p[0]-c[0][0])**2<(p[0]-c[1][0])**2?'A':'B');
const turns=lab.filter((x,i)=>i===0||x!==lab[i-1]).length;
console.log(lab.join(''),'말 차례',turns,'중심',c.map(q=>q.map(v=>v.toFixed(0))));
