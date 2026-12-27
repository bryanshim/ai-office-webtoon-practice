// 전략 5,806개의 함정: 이동평균 교차 전략 180개(짧은선 2~21일 × 긴선 30~200일)를
// 같은 가짜 가격(추세 없는 랜덤워크)에 돌려 앞 1년 순위 1~5위가 뒤 1년에도 상위인지 본다
let s=99;const r=()=>(s=(s*48271)%2147483647)/2147483647;
const P=[100];for(let i=1;i<730;i++)P.push(P[i-1]*(1+(r()-.5)*.04));
const ma=(n,i)=>{let t=0;for(let k=i-n+1;k<=i;k++)t+=P[k];return t/n};
const run=(a,b,from,to)=>{let eq=1,pos=0;for(let i=Math.max(from,b);i<to;i++){if(pos)eq*=P[i]/P[i-1];pos=ma(a,i)>ma(b,i)?1:0}return eq};
const S=[];for(let a=2;a<=21;a++)for(let b=30;b<=200;b+=19)S.push({id:a+'/'+b,A:run(a,b,200,465),B:run(a,b,465,730)});
const rk=k=>[...S].sort((x,y)=>y[k]-x[k]).map(x=>x.id);
const top=rk('A').slice(0,5),rB=rk('B');
console.log('전략 수',S.length);
console.log('앞 1년 상위 5 → 뒤 1년 순위:',top.map(id=>id+'→'+(rB.indexOf(id)+1)+'위').join(', '));
const best=S.find(x=>x.id===top[0]);console.log('앞 1년 1등 수익',((best.A-1)*100).toFixed(1)+'%','→ 뒤 1년',((best.B-1)*100).toFixed(1)+'%');
