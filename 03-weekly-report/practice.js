// AI로 주간 보고 쓴 신입
// Weekly report, written by AI
// 브라우저 콘솔(F12)에 붙여 넣어 실행합니다. 실행 확인 완료.

const fluff=t=>(t.match(/혁신|시너지|고도화|극대화|효율/g)||[]).length;
fluff('혁신적 시너지를 통한 업무 고도화 및 효율 극대화') // 5

// English version (블록 안이라 위 코드와 이름이 겹쳐도 됩니다)
{
const fluff=t=>(t.match(/innovat|synerg|optimi|maximi|efficien/gi)||[]).length;
fluff('Innovative synergy-driven optimization and maximized efficiency') // 5
}
