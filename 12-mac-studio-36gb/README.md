# 맥 스튜디오 사 달라는 신입

![웹툰](webtoon-ko.jpg)

![Webtoon (English)](webtoon-en.jpg)

Will this model fit in 36GB?

## 실습

가중치와 KV 캐시로 모델이 메모리에 들어가는지 계산

실행: 브라우저 콘솔(F12)에 `practice.js` 내용을 붙여 넣거나 `node practice.js` (Node 20, 실행 확인 2026-12-27)

## 실행 결과

```
8B 4bit 가중치 4.0 +KV 4.3 = 8.3GB 들어감
8B 8bit 가중치 8.0 +KV 4.3 = 12.3GB 들어감
32B 4bit 가중치 16.0 +KV 8.6 = 24.6GB 들어감
32B 8bit 가중치 32.0 +KV 8.6 = 40.6GB 안 들어감
70B 4bit 가중치 35.0 +KV 10.7 = 45.7GB 안 들어감
70B 8bit 가중치 70.0 +KV 10.7 = 80.7GB 안 들어감
```

값은 설명용 가상 데이터입니다.
