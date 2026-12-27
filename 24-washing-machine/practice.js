// 세탁기 역설: 한 번 하는 시간이 줄면 하는 횟수가 늘어난다(반동 효과). 숫자는 모두 가정이다.
// 수요 탄력성 e: 1회 시간이 1% 줄 때 횟수가 e% 늘어난다고 가정. 횟수 = 기본횟수 × (새시간/옛시간)^(-e)
const total = (base, tOld, tNew, e) => { const n = base * Math.pow(tNew / tOld, -e); return { n, h: n * tNew }; };
const cases = [
  { name: '빨래', unit: '번/주', base: 1, tOld: 4, tNew: 0.5 },     // 가정: 손빨래 4시간 → 세탁기 0.5시간(넣기·널기·개기)
  { name: '보고서', unit: '개/주', base: 2, tOld: 8, tNew: 2 },      // 가정: 보고서 8시간 → AI 초안 후 검토 2시간
];
for (const c of cases) {
  console.log(`[${c.name}] 도구 전: 주 ${c.base}${c.unit.slice(0,1)} × ${c.tOld}시간 = ${c.base * c.tOld}시간`);
  for (const e of [0, 0.5, 1, 1.3]) {
    const r = total(c.base, c.tOld, c.tNew, e);
    const d = r.h - c.base * c.tOld;
    console.log(`  탄력성 ${e}: ${r.n.toFixed(1)}${c.unit} → 총 ${r.h.toFixed(1)}시간 (${d >= 0 ? '+' : ''}${d.toFixed(1)})`);
  }
}
// 총 시간이 그대로인 탄력성: (tNew/tOld)^(1-e) = 1 → e = 1
console.log('총 시간이 줄지 않기 시작하는 탄력성: 1 (1회 시간 비율과 무관)');
