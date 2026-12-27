// 대박 봇은 실력인가 운인가: 실력 0인 봇 1,000개를 160번씩 거래시키고(승률 50%, 이기면 +베팅·지면 -베팅, 1회 베팅 잔고의 14%, 수수료 0.2%)
// 최고 수익 봇과 중앙값 봇을 비교한다. 이어서 최고 봇을 "다른 날짜"(새 난수)로 다시 돌려 본다.
let s=42;const r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
const run=()=>{let m=24;for(let i=0;i<160;i++){const bet=m*.14;m+=(r()<.5?bet:-bet)-bet*.002}return m};
const R=Array.from({length:1000},run).sort((a,b)=>a-b);
const best=R[999],med=R[500],busted=R.filter(x=>x<12).length;
const again=Array.from({length:200},run).sort((a,b)=>a-b)[100];
console.log({최고:'$'+best.toFixed(0),중앙값:'$'+med.toFixed(1),반토막이하:busted+'개/1000',같은봇_다른날짜200번_중앙값:'$'+again.toFixed(1)});
