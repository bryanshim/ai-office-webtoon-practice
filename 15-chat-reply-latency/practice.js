// 단톡방 내보내기 로그에서 공지 뒤 답장 속도 재기: 시각 파싱 + 분 단위 히스토그램 + 중앙값
const log=`[운영진] [오전 11:09] 공지
[A] [오전 11:09] 메리크리스마스
[B] [오전 11:10] 감사합니다
[C] [오전 11:10] 메리크리스마스요
[D] [오전 11:12] 올해 고생 많으셨어요
[E] [오후 12:31] 늦게 봤네요`;
const t=s=>{const[,ap,h,m]=s.match(/\[(오전|오후) (\d+):(\d+)\]/);return((+h%12)+(ap==='오후'?12:0))*60+ +m};
const L=log.split('\n'),t0=t(L[0]),d=L.slice(1).map(l=>t(l)-t0).sort((a,b)=>a-b);
const hist={};d.forEach(x=>{const k=x<5?'0~4분':x<60?'5~59분':'1시간+';hist[k]=(hist[k]||0)+1});
console.log('답장 지연(분)',d,'중앙값',d[d.length>>1],hist);
