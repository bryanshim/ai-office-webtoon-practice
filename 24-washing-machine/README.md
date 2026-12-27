# 세탁기가 나와도 빨래는 남았다

![웹툰](webtoon-ko.jpg)

The washing machine didn't end laundry

## 실습

한 번 하는 시간이 줄면 하는 횟수가 늘어납니다(반동 효과). 횟수가 늘어나는 정도(탄력성 e)에 따라 총시간이 줄 수도, 그대로일 수도, 늘 수도 있습니다. e = 1이면 1회 시간을 얼마나 줄이든 총시간이 그대로입니다. **코드의 시간과 탄력성은 모두 가정**이며 실측값이 아닙니다.

실행: `node practice.js` (Node 20, 실행 확인 2026-12-28)

## 실행 결과

```
[빨래] 도구 전: 주 1번 × 4시간 = 4시간
  탄력성 0: 1.0번/주 → 총 0.5시간 (-3.5)
  탄력성 0.5: 2.8번/주 → 총 1.4시간 (-2.6)
  탄력성 1: 8.0번/주 → 총 4.0시간 (+0.0)
  탄력성 1.3: 14.9번/주 → 총 7.5시간 (+3.5)
[보고서] 도구 전: 주 2개 × 8시간 = 16시간
  탄력성 0: 2.0개/주 → 총 4.0시간 (-12.0)
  탄력성 0.5: 4.0개/주 → 총 8.0시간 (-8.0)
  탄력성 1: 8.0개/주 → 총 16.0시간 (+0.0)
  탄력성 1.3: 12.1개/주 → 총 24.3시간 (+8.3)
총 시간이 줄지 않기 시작하는 탄력성: 1 (1회 시간 비율과 무관)
```

## 참고 문헌 (결론이 서로 다릅니다)

- Ruth Schwartz Cowan, *More Work for Mother: The Ironies of Household Technology from the Open Hearth to the Microwave*, Basic Books, 1983. 가전이 보급돼도 기준이 올라가 집안일 시간이 기대만큼 줄지 않았다고 주장.
- Jonathan Gershuny, Teresa Attracta Harms, "Housework Now Takes Much Less Time: 85 Years of US Rural Women's Time Use", *Social Forces*, 2016. [PDF](https://discovery-pp.ucl.ac.uk/id/eprint/10072385/1/Harms_sow073.pdf) 시간 사용 일기 자료로 핵심 집안일 시간이 실제로 줄었다고 분석.
- Joel Mokyr, "Why was there more Work for Mother? Knowledge and Household Behavior, 1870-1945", 2000. [PDF](https://faculty.wcas.northwestern.edu/jmokyr/newberry.pdf)
