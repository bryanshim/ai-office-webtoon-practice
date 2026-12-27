# AI 영화사 차린 신입

![장면 7컷](stills.png)

The new hire who started an AI film studio

## 실습

X에 "Anthropic이 공개한 영화 제작진 프롬프트"로 퍼진 이미지 중 "Motion Design Director" 장에 실린 예시 브리프(FIRST LIGHT: 15초, 1080×1920, 24fps, 360프레임)를 그 절차대로 코드로 만들어 봅니다. "Anthropic 공식 공개"라는 근거는 확인하지 못했습니다(2026-12-28).

- 숏 5개를 프레임 구간으로 나눔: S01 0-59, S02 60-119, S03 120-215, S04 216-287, S05 288-359
- 매치컷: 표의 구멍과 해를 같은 자리(가로 58%, 세로 42%, 지름 12%)에 둠
- 검증: 구간이 끊김 없이 이어지고 합이 정확히 360프레임인지 assert로 확인
- 한계: 도형·글자·카메라 움직임만 코드로 그림. 사람이나 실사 장면은 영상 생성 모델이 필요

실행: `pip install cairocffi` 후 `python3 render.py first_light.mp4` (ffmpeg 필요, Python 3, 실행 확인 2026-12-28, 렌더 약 5초)

## 실행 결과

```
구간 연속, 합계 360 프레임
```
