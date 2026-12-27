// 36GB 맥에 몇 B 모델이 들어가나: 가중치 + KV캐시(문맥 32K) 계산. 구조값은 가정
const R=36,OS=8,ctx=32768;
const M=[['8B',8,32],['32B',32,64],['70B',70,80]];
for(const[n,p,L]of M)for(const b of[4,8]){
 const w=p*b/8, kv=2*L*8*128*ctx*2/1e9, t=w+kv;
 console.log(n,b+'bit','가중치',w.toFixed(1),'+KV',kv.toFixed(1),'=',t.toFixed(1)+'GB',t<=R-OS?'들어감':'안 들어감')}
