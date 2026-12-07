// 가짜 배달 앱 「주문 현황」 화면이 주문 접수 → 도착까지 단계마다 하나씩 바뀌는 그림(step:1). 그림 창에서는 이전 · 다음으로 넘긴다
// 생김새는 보기/배달_네안자료.js의 「나 단계 막대」 안과 같다. 부품(head · steps · track · rider)은 그 파일에서 옮겼고, track에 p:0(배달원 숨김) · p:1(집 도착)을 더했다
// shortcut: 뽑기가 자료 파일 1개만 받아서 부품을 두 보기 파일에 똑같이 둔다. 한쪽 부품을 고치면 다른 쪽도 고친다
// 쓰는 법: node 뽑기.js 틀_화면흐름.html 출력.html 보기/배달_단계자료.js
const BL="#2b4a7a",ST=["접수","조리","배달","도착"];
const D={kind:"phone",step:1,name:"주문 현황 단계",screens:[
 {n:"주문 현황",t:"주문이 들어감",note:"가게가 주문을 받으면 첫 단계가 칠해집니다.",b:[{k:"head",t:"주문 접수",s:"곧 조리를 시작합니다",z:18},{k:"steps",items:ST,on:0,ch:1},{k:"track",h:64,mini:1,p:0},{k:"rows",n:3}]},
 {n:"주문 현황",t:"조리 중",note:"조리가 시작되면 도착 예정 시각이 뜹니다.",b:[{k:"head",t:"조리 중",s:"19:42 도착 예정",z:18,ch:1},{k:"steps",items:ST,on:1},{k:"track",h:64,mini:1,p:0},{k:"rows",n:3}]},
 {n:"주문 현황",t:"배달 시작",note:"배달원이 출발하면 지도에 위치가 뜹니다.",b:[{k:"head",t:"배달 중",s:"19:42 도착 예정",z:18},{k:"steps",items:ST,on:2},{k:"track",h:64,mini:1,p:.55,ch:1},{k:"rider"},{k:"rows",n:3}]},
 {n:"주문 현황",t:"도착",note:"배달원이 집에 닿으면 마지막 단계가 칠해집니다.",b:[{k:"head",t:"배달 완료",s:"19:41 도착",z:18},{k:"steps",items:ST,on:3,ch:1},{k:"track",h:64,mini:1,p:1},{k:"rider"},{k:"rows",n:3}]}],
 legend:[{s:(x,y)=>`<circle cx="${x+6}" cy="${y}" r="5" fill="${BL}" stroke="#fff" stroke-width="2"/>`,w:12,t:"배달원"},{s:(x,y)=>`<line x1="${x}" y1="${y}" x2="${x+18}" y2="${y}" stroke="${INKB}" stroke-width="2.5"/>`,w:18,t:"지나온 길"},{s:(x,y)=>`<line x1="${x}" y1="${y}" x2="${x+18}" y2="${y}" stroke="${MU}" stroke-width="1.5" stroke-dasharray="3 3"/>`,w:18,t:"남은 길"},{s:(x,y)=>`<rect x="${x}" y="${y-8}" width="22" height="16" rx="5" fill="none" stroke="${R}" stroke-width="2"/>`,w:22,t:"이번에 바뀐 곳"}]};
const EX={
 head:(b,x,y,w)=>[T(x,y+10,b.t,{z:b.z||16,b:1,f:INKB,m:w})+(b.s?T(x,y+30,b.s,{z:10,m:w}):""),b.s?36:22],
 track:(b,x,y,w)=>{const h=b.h||120,Q=[[.14,.82],[.14,.52],[.6,.52],[.6,.22],[.86,.22]].map(([u,v])=>[x+w*u,y+h*v]),seg=Q.slice(1).map((q,i)=>Math.hypot(q[0]-Q[i][0],q[1]-Q[i][1]));let t=seg.reduce((a,c)=>a+c)*(b.p??.55),done=[Q[0]],rest=[],rp=Q[0];
  for(let i=1;i<Q.length;i++){if(t>seg[i-1]){t-=seg[i-1];done.push(Q[i]);rp=Q[i]}else{const f=t/seg[i-1];rp=[Q[i-1][0]+(Q[i][0]-Q[i-1][0])*f,Q[i-1][1]+(Q[i][1]-Q[i-1][1])*f];done.push(rp);rest=[rp,...Q.slice(i)];break}}
  const pl=a=>a.map(p=>p.join(",")).join(" "),[hx,hy]=Q[4],[sx,sy]=Q[0];
  let s=RC(x,y,w,h,"#e4ebe5",8)+RC(x+w*.22,y+h*.08,w*.3,h*.34,"#d6e1d8",4)+RC(x+w*.68,y+h*.34,w*.24,h*.5,"#d6e1d8",4)+`<polyline points="${pl(Q)}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`+(b.p?`<polyline points="${pl(done)}" fill="none" stroke="${INKB}" stroke-width="2.5" stroke-linejoin="round"/>`:"")+(rest.length?`<polyline points="${pl(rest)}" fill="none" stroke="${MU}" stroke-width="1.5" stroke-dasharray="3 3"/>`:"");
  s+=RC(sx-6,sy-6,12,12,MU,3)+`<path d="M${hx-7} ${hy+6}V${hy-1}L${hx} ${hy-7}L${hx+7} ${hy-1}V${hy+6}Z" fill="${INKB}"/>`+(b.p?`<circle cx="${rp[0]}" cy="${rp[1]}" r="6" fill="${BL}" stroke="#fff" stroke-width="2"/>`:"");
  if(!b.mini)s+=T(sx+10,sy+2,"가게",{z:9})+T(hx,hy+16,"집",{z:9,a:"middle"});return[s,h]},
 rider:(b,x,y,w)=>{const h=40,pw=34;return[RC(x,y,w,h,"#fff",8,LN)+`<circle cx="${x+18}" cy="${y+20}" r="11" fill="${PH}"/>`+T(x+36,y+14,"배달원",{z:11,b:1,f:INKB})+T(x+36,y+28,"오토바이",{z:9})+RC(x+w-pw-6,y+10,pw,20,R,10)+T(x+w-pw/2-6,y+20,"전화",{z:10,a:"middle",f:"#fff",b:1}),h]},
 steps:(b,x,y,w)=>{const n=b.items.length,x0=x+8,g=(w-16)/(n-1);let s=`<line x1="${x0}" y1="${y+7}" x2="${x0+g*(n-1)}" y2="${y+7}" stroke="${B1}" stroke-width="2"/><line x1="${x0}" y1="${y+7}" x2="${x0+g*b.on}" y2="${y+7}" stroke="${INKB}" stroke-width="2"/>`;
  b.items.forEach((t,i)=>{const on=i===b.on,dn=i<b.on;s+=`<circle cx="${x0+g*i}" cy="${y+7}" r="${on?6:4}" fill="${on||dn?INKB:"#fff"}" stroke="${on||dn?INKB:B1}" stroke-width="1.5"/>`+T(i?i<n-1?x0+g*i:x+w:x,y+22,t,{z:9,a:i?i<n-1?"middle":"end":"start",f:on?INKB:MU,b:on,m:g})});return[s,28]}};
