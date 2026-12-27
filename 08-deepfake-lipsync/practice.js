// 딥페이크 화상회의: 소리 크기와 입 열림의 지연(프레임)을 상관계수로 찾기 (가상 신호)
const N=90,a=[],m=[];for(let t=0;t<N;t++)a.push(Math.abs(Math.sin(t/4))+.2*Math.sin(t*1.7));
for(let t=0;t<N;t++)m.push(a[Math.max(0,t-7)]+.15*Math.sin(t*5.3));
const M=x=>x.reduce((s,v)=>s+v)/x.length,r=(x,y)=>{const p=M(x),q=M(y);let c=0,u=0,w=0;x.forEach((v,i)=>{c+=(v-p)*(y[i]-q);u+=(v-p)**2;w+=(y[i]-q)**2});return c/Math.sqrt(u*w)};
let b=[0,-1];for(let k=0;k<15;k++){const v=r(a.slice(0,N-k),m.slice(k));if(v>b[1])b=[k,+v.toFixed(3)]}
console.log(b)
