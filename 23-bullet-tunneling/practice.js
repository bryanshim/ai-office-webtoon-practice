// 총알이 벽을 뚫고 지나가는 버그(터널링): 프레임마다 위치만 보는 판정 vs 이동 구간 전체를 보는 판정
const WALL = { x0: 100, x1: 102 };            // 두께 2인 벽
function discrete(v, fps) {                   // 매 프레임 끝 위치만 벽 안인지 확인
  const dt = 1 / fps; let x = 0;
  while (x <= WALL.x1) { x += v * dt; if (x >= WALL.x0 && x <= WALL.x1) return true; }
  return false;
}
function swept(v, fps) {                      // 이번 프레임에 지나간 구간 [x, x+v*dt]가 벽과 겹치는지 확인
  const dt = 1 / fps; let x = 0;
  while (x <= WALL.x1) { const nx = x + v * dt; if (nx >= WALL.x0 && x <= WALL.x1) return true; x = nx; }
  return false;
}
const speeds = Array.from({ length: 300 }, (_, i) => (i + 1) * 10); // 초속 10 ~ 3000
for (const fps of [60, 30]) {
  const missD = speeds.filter(v => !discrete(v, fps));
  const missS = speeds.filter(v => !swept(v, fps));
  console.log(`${fps}fps | 위치만 보는 판정: ${missD.length}/300개 속도에서 벽 통과, 처음 뚫린 속도 초속 ${missD[0]}`
    + ` | 구간 판정: ${missS.length}/300개 통과`);
}
for (const v of [50, 110, 230, 470]) console.log(`초속 ${v} 총알: 60fps ${discrete(v,60)?'막힘':'뚫림'} / 30fps ${discrete(v,30)?'막힘':'뚫림'} / 구간 판정 ${swept(v,30)?'막힘':'뚫림'}`);
