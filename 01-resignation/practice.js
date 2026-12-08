// AI한테 사직서 써 달랬더니
// I asked AI to write my resignation
// 브라우저 콘솔(F12)에 붙여 넣어 실행합니다. 실행 확인 완료.

const left=d=>Math.ceil((new Date(d)-new Date())/864e5)+'일';
left('2026-12-31') // 12/8 기준 '23일'

// English version (블록 안이라 위 코드와 이름이 겹쳐도 됩니다)
{
const left=d=>Math.ceil((new Date(d)-new Date())/864e5)+' days';
left('2026-12-31') // '23 days' on 12/8
}
