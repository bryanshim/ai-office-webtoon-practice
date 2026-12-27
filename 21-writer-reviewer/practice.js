// 작성자·검토자 에이전트 파이프라인 뼈대(LLM 없이 규칙으로 흉내): 검토자가 통과시킬 때까지 최대 3번 고쳐 쓴다
const facts={출처링크:false,실거래기록:false,저장소:true};
const writer=(draft,fb)=>fb?draft.replace(fb.bad,fb.fix):'Astra 공식 12쪽 가이드로 95% 승률 봇과 1인 회사를 30분 만에!';
const reviewer=t=>{
 if(/95% 승률/.test(t)&&!facts.실거래기록)return{ok:false,bad:/95% 승률 봇과 /,fix:'',why:'실거래 기록 없음'};
 if(/공식 12쪽 가이드/.test(t)&&!facts.출처링크)return{ok:false,bad:/공식 12쪽 가이드로/,fix:'공개 저장소 5개로',why:'원문 링크 없음'};
 if(/30분 만에/.test(t))return{ok:false,bad:/1인 회사를 30분 만에!/,fix:'작성·검토 에이전트 2개부터 연결하기',why:'과장 표현'};
 return{ok:true}};
let d=writer(),log=[];
for(let i=1;i<=4;i++){const r=reviewer(d);log.push(`${i}회: ${r.ok?'통과':'반려('+r.why+')'}`);if(r.ok)break;d=writer(d,r)}
console.log(log.join('\n'));console.log('최종:',d);
