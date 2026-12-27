// 뉴스 6건 중 같은 주제 묶기: 자카드 유사도 + 연결 요소(유니온-파인드)
const N=['AI 안경 판매금지 개인정보','추론 모델 압축 공개 노트북','AI 쇼핑 비서 자사몰 상품','AI 코딩 승인 화면','AI 요청 유럽 처리 경로 개인정보','AI 가전 공개 예고'];
const S=N.map(s=>new Set(s.split(' ').filter(w=>w!=='AI')));
const J=(a,b)=>{let i=0;a.forEach(x=>b.has(x)&&i++);return i/(a.size+b.size-i)};
const p=N.map((_,i)=>i),f=x=>p[x]===x?x:(p[x]=f(p[x]));
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(J(S[i],S[j])>=0.1)p[f(i)]=f(j);
const g={};N.forEach((n,i)=>(g[f(i)]??=[]).push(n));console.log(Object.values(g));
