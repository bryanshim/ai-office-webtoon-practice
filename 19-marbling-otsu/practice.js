// 한우 단면 사진에서 근내지방 비율 추정: 오츠(Otsu) 임계값으로 밝은 지방 픽셀을 가른다 (가상 이미지)
const W=64,H=64,img=[];let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const fat=(Math.sin(x*.5+y*.3)+Math.sin(y*.7-x*.2))>1.1;img.push(Math.min(255,Math.max(0,(fat?205:95)+(r()-.5)*60)))}
const h=new Array(256).fill(0);img.forEach(v=>h[v|0]++);const N=img.length;let sum=0;h.forEach((c,i)=>sum+=i*c);
let wB=0,sB=0,best=0,t=0;for(let i=0;i<256;i++){wB+=h[i];if(!wB)continue;const wF=N-wB;if(!wF)break;sB+=i*h[i];const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)**2;if(v>best){best=v;t=i}}
const fatPct=img.filter(v=>v>t).length/N*100;console.log('임계값',t,'근내지방',fatPct.toFixed(1)+'%');
