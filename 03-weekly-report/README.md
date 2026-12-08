# AI로 주간 보고 쓴 신입

Weekly report, written by AI

![웹툰](webtoon-ko.jpg)

## 대화

```
AI로 주간 보고 쓴 신입

부장 : 이번 주 뭐 했어?
신입 : AI로 보고서 썼습니다!

보고서 : "혁신적 시너지를 통한 업무 고도화 및 효율 극대화"

부장 : 그래서… 뭐 했는데?
신입 : …AI한테 물어볼게요.
AI : 저도 몰라요.
부장 : 그럼 이거 누가 썼어?
(신입과 AI가 서로 가리킴)
```

## 실습 (실행 확인)

브라우저 콘솔(F12)에 붙여 넣으면 됩니다. 코드는 [practice.js](practice.js)에도 있습니다.

```js
const fluff=t=>(t.match(/혁신|시너지|고도화|극대화|효율/g)||[]).length;
fluff('혁신적 시너지를 통한 업무 고도화 및 효율 극대화') // 5
```

## 참고 저장소

- 글의 군더더기를 잡아 주는 문장 검사기(공개 저장소): https://github.com/amperser/proselint
- 온톨로지 마인드맵 실습 도구: https://github.com/bryanshim/AItutor21-MindMap

## English

![webtoon](webtoon-en.jpg)

```
Weekly report, written by AI

Boss: What did you do this week?
Junior: I wrote the report with AI!

Report: "Innovative synergy-driven optimization and maximized efficiency"

Boss: So… what did you actually do?
Junior: …Let me ask the AI.
AI: No idea either.
Boss: Then who wrote this?
(junior and AI point at each other)
```
