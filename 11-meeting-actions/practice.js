// 회의록에서 결정·담당·기한 뽑기(정규식 + 상대 날짜 계산)
const log=`김 대리가 견적서 수정, 12/29까지
결정: 1월 교육은 온라인으로
신입: 고객 3곳 전화 (다음 주 화요일)
보류: 예산 증액`;
const base=new Date('2026-12-25T00:00:00Z'),W='일월화수목금토';
const due=s=>{let m=s.match(/(\d{1,2})\/(\d{1,2})/);if(m)return`2026-${m[1].padStart(2,'0')}-${m[2].padStart(2,'0')}`;
 m=s.match(/다음 주 (.)요일/);if(!m)return null;const d=new Date(base),mon=(8-d.getUTCDay())%7||7;
 d.setUTCDate(d.getUTCDate()+mon+(W.indexOf(m[1])+6)%7);return d.toISOString().slice(0,10)};
const rows=log.split('\n').map(l=>{let m=l.match(/^(결정|보류):\s*(.*)/);if(m)return{유형:m[1],담당:null,내용:m[2],기한:null};
 m=l.match(/^(.+?)(?:가|이)\s(.*)/)||l.match(/^([^:]+):\s*(.*)/);
 return{유형:'할일',담당:m[1],내용:m[2].replace(/,?\s*\d+\/\d+까지|\s*\(.*\)/g,''),기한:due(l)}});
console.table(rows);
