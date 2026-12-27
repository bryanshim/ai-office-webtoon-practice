// 해외 30초 광고 자막: 언어별 초당 글자 수(CPS) 검사. 영어 17, 한·중·일 8자/초 넘으면 다시 쓴다
const lim={en:17,ja:8,zh:8,ko:8};
const subs=[['en',0,4,'One drop, made slowly.'],['en',4,8,'Slowly, for skin that has waited all year for this.'],['ja',8,12,'ひとしずく、ゆっくりと。'],['zh',12,15,'一滴，慢慢来。']];
const len=(l,s)=>l==='en'?s.replace(/\s/g,'').length:[...s.replace(/[\s。，、]/g,'')].length;
console.log(subs.map(([l,a,b,s])=>{const c=+(len(l,s)/(b-a)).toFixed(1);return `${l} ${a}-${b}s ${c}cps ${c>lim[l]?'다시 쓰기':'통과'}`}).join('\n'));
