# AI한테 지난달 매출 물었더니 답이 두 개

One revenue, two answers (ontology)

![웹툰](webtoon-ko.jpg)

## 대화

```
AI한테 "지난달 매출" 물었더니 답이 두 개

부장 : AI야, 지난달 매출 얼마야?
AI : 영업팀 기준 120억, 재무팀 기준 102억입니다.
부장 : 뭐가 맞아?
AI : 둘 다요.
부장 : …

신입 : 부장님, 그래서 온톨로지가 필요합니다.
부장 : 그게 뭔데?
신입 : "매출"이 계약액인지 입금액인지 회사가 먼저 정해 두는 거요.
부장 : 그걸 왜 이제 말해?
신입 : AI가 이제 물어봐서요.
```

## 실습 (실행 확인)

브라우저 콘솔(F12)에 붙여 넣으면 됩니다. 코드는 [practice.js](practice.js)에도 있습니다.

```js
const 매출={영업:'계약액',재무:'입금액'};
const ask=t=>t+' 기준 매출 = '+매출[t];
ask('재무') // '재무 기준 매출 = 입금액'
```

## 참고 저장소

- 온톨로지 편집 도구 Protégé(공개 저장소): https://github.com/protegeproject/protege
- 온톨로지 마인드맵 실습 도구: https://github.com/bryanshim/AItutor21-MindMap

## English

![webtoon](webtoon-en.jpg)

```
Asked AI for last month's revenue. Got two answers.

Boss: AI, what was revenue last month?
AI: 12.0B by Sales, 10.2B by Finance.
Boss: Which is right?
AI: Both.
Boss: …

Junior: Boss, this is why we need an ontology.
Boss: A what?
Junior: The company decides upfront what "revenue" means: contracts or cash.
Boss: Why tell me now?
Junior: Because AI just asked.

Does your company have one "revenue"?
```
