// 평가자마다 짠 사람·후한 사람이 있다: 평가자별 z점수로 보정한 뒤 순위 비교
const S={A:{김:4,이:5,박:3},B:{김:2,이:3,최:1},C:{이:5,박:5,최:4}};
const raw={},adj={};
for(const[r,m]of Object.entries(S)){const v=Object.values(m),u=v.reduce((a,b)=>a+b)/v.length,sd=Math.sqrt(v.reduce((a,b)=>a+(b-u)**2,0)/v.length)||1;
 for(const[p,x]of Object.entries(m)){(raw[p]??=[]).push(x);(adj[p]??=[]).push((x-u)/sd)}}
const avg=o=>Object.entries(o).map(([p,v])=>[p,+(v.reduce((a,b)=>a+b)/v.length).toFixed(2)]).sort((a,b)=>b[1]-a[1]);
console.log('원점수',avg(raw));console.log('보정',avg(adj));
