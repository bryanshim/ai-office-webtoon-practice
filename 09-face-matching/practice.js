// 원본 얼굴 i와 화면 속 사람 j의 얼굴 임베딩 유사도
const M=[[.95,.94,.30],[.93,.20,.40],[.35,.30,.90]];
const used=new Set,g=M.map(r=>{let b=-1;r.forEach((v,j)=>{if(!used.has(j)&&(b<0||v>r[b]))b=j});used.add(b);return b});
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,k)=>k!=i)).map(p=>[x,...p]));
const sc=p=>+p.reduce((s,j,i)=>s+M[i][j],0).toFixed(2);
const best=perm([0,1,2]).reduce((b,p)=>sc(p)>sc(b)?p:b);
console.log('욕심',g,sc(g),'| 최적',best,sc(best));
