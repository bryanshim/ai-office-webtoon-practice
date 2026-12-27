// 업무 흐름 그래프에서 AI 하나가 멈추면 막히는 일 찾기(대체 경로 있으면 살아남음)
const E={요청:['AI요약','사람정리'],AI요약:['보고서'],사람정리:['보고서'],보고서:['결재'],
 회의:['AI회의록'],AI회의록:['후속업무'],전화:['계약'],결재:[],후속업무:[],계약:[]};
const start=['요청','회의','전화'];
const reach=(down)=>{const s=new Set(),q=start.filter(n=>n!==down);while(q.length){const n=q.pop();if(s.has(n))continue;s.add(n);(E[n]||[]).filter(m=>m!==down).forEach(m=>q.push(m))}return s};
const all=reach(null);
for(const ai of ['AI요약','AI회의록']){const r=reach(ai);console.log(ai,'멈춤 → 막힘:',[...all].filter(n=>!r.has(n)&&n!==ai))}
