// 신입사원 6탄 - 연봉 협상
// Part 6: Salary talk
// 브라우저 콘솔(F12)에 붙여 넣어 실행합니다. 실행 확인 완료.

const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
won(36000000/2080) // 연봉 3,600만 원, 연 2,080시간 → '17,308원'

// English version (블록 안이라 위 코드와 이름이 겹쳐도 됩니다)
{
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
usd(60000/2080) // '$29'
}
