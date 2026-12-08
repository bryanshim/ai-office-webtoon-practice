// AI한테 지난달 매출 물었더니 답이 두 개
// One revenue, two answers (ontology)
// 브라우저 콘솔(F12)에 붙여 넣어 실행합니다. 실행 확인 완료.

const 매출={영업:'계약액',재무:'입금액'};
const ask=t=>t+' 기준 매출 = '+매출[t];
ask('재무') // '재무 기준 매출 = 입금액'

// English version (블록 안이라 위 코드와 이름이 겹쳐도 됩니다)
{
const revenue={sales:'contract value',finance:'cash received'};
const ask=t=>t+' revenue = '+revenue[t];
ask('finance') // 'finance revenue = cash received'
}
