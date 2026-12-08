# AI한테 회의록 맡겼더니

I let AI take the meeting notes

![웹툰](webtoon-ko.jpg)

## 대화

```
AI한테 회의록 맡겼더니

1시간 회의 끝.
부장 : AI야, 결정된 거 정리해.
AI : 결정 사항 : 다음 회의 날짜.
부장 : 그것도 아직 안 정했잖아!
AI : 네. 그래서 다음 회의에서 정하기로 정했습니다.
신입 : (열심히 받아 적는 중)
부장 : 적지 마.
```

## 실습 (실행 확인)

브라우저 콘솔(F12)에 붙여 넣으면 됩니다. 코드는 [practice.js](practice.js)에도 있습니다.

```js
const decided=t=>t.split('\n').filter(l=>/결정|확정|까지/.test(l));
decided('예산 얘기\n다음 회의에서 결정\n점심 메뉴 토론\n견적 금요일까지')
// ['다음 회의에서 결정', '견적 금요일까지']
```

## 참고 저장소

- 녹음을 글로 받아 적는 음성 인식 모델(공개 저장소): https://github.com/openai/whisper
- 온톨로지 마인드맵 실습 도구: https://github.com/bryanshim/AItutor21-MindMap

## English

![webtoon](webtoon-en.jpg)

```
I let AI take the meeting notes

One-hour meeting, done.
Boss: AI, list what we decided.
AI: Decided: the next meeting date.
Boss: We didn't even decide that!
AI: Right. So we decided to decide it next time.
Junior: (taking notes eagerly)
Boss: Stop writing.
```
