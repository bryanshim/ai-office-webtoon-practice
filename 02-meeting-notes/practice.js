// AI한테 회의록 맡겼더니
// I let AI take the meeting notes
// 브라우저 콘솔(F12)에 붙여 넣어 실행합니다. 실행 확인 완료.

const decided=t=>t.split('\n').filter(l=>/결정|확정|까지/.test(l));
decided('예산 얘기\n다음 회의에서 결정\n점심 메뉴 토론\n견적 금요일까지')
// ['다음 회의에서 결정', '견적 금요일까지']

// English version (블록 안이라 위 코드와 이름이 겹쳐도 됩니다)
{
const decided=t=>t.split('\n').filter(l=>/decid|confirm|by /i.test(l));
decided('budget talk\ndecide next time\nlunch debate\nquote by Friday')
}
