// 가짜 배달 앱의 「주문 현황」 화면을 만들기 전에, 같은 정보(지금 어디쯤 · 몇 분 남았나)를 보이는 서로 다른 안 넷을 나란히 놓은 그림(alt:1).
// 프로젝트 부품: 큰 글(head) · 지도와 길(track) · 배달원 칸(rider) · 단계 막대(steps) · 남은 시간 원(ring) · 말 쌓기(chat)
const BL="#2b4a7a",ST=["접수","조리","배달","도착"];
const D={kind:"phone",alt:1,name:"주문 현황 네 안",screens:[
 {n:"가  지도 크게",note:"지도가 반, 남은 시간은 위 한 줄",b:[{k:"head",t:"12분 뒤 도착",z:15},{k:"track",h:150},{k:"rider"},{k:"btn",t:"주문 상세",ghost:1}]},
 {n:"나  단계 막대",note:"지금 단계를 먼저, 지도는 작게",b:[{k:"head",t:"배달 중",s:"19:42 도착 예정",z:18},{k:"steps",items:ST,on:2},{k:"track",h:64,mini:1},{k:"rider"},{k:"rows",n:3}]},
 {n:"다  남은 시간 크게",note:"숫자 하나로 끝, 나머지는 아래",b:[{k:"ring",t:"12",u:"분 남음",p:.55},{k:"label",t:"골목 국수집 → 집"},{k:"steps",items:ST,on:2},{k:"btn",t:"배달원에게 전화"},{k:"btn",t:"주문 상세",ghost:1}]},
 {n:"라  말로 쌓기",note:"가게 · 배달원 말이 차례로 쌓임",b:[{k:"chat",items:[["가게","주문 받았어요","19:12"],["가게","조리 시작했어요","19:15"],["배달원","출발했어요","19:30"],["배달원","10분 안에 가요","19:38"]]},{k:"track",h:56,mini:1},{k:"btn",t:"답장하기",line:1}]}],
 legend:[{s:(x,y)=>`<circle cx="${x+6}" cy="${y}" r="5" fill="${BL}" stroke="#fff" stroke-width="2"/>`,w:12,t:"배달원"},{s:(x,y)=>`<line x1="${x}" y1="${y}" x2="${x+18}" y2="${y}" stroke="${INKB}" stroke-width="2.5"/>`,w:18,t:"지나온 길"},{s:(x,y)=>`<line x1="${x}" y1="${y}" x2="${x+18}" y2="${y}" stroke="${MU}" stroke-width="1.5" stroke-dasharray="3 3"/>`,w:18,t:"남은 길"}]};
const EX={
 head:(b,x,y,w)=>[T(x,y+10,b.t,{z:b.z||16,b:1,f:INKB,m:w})+(b.s?T(x,y+30,b.s,{z:10,m:w}):""),b.s?36:22],
 track:(b,x,y,w)=>{const h=b.h||120,Q=[[.14,.82],[.14,.52],[.6,.52],[.6,.22],[.86,.22]].map(([u,v])=>[x+w*u,y+h*v]),seg=Q.slice(1).map((q,i)=>Math.hypot(q[0]-Q[i][0],q[1]-Q[i][1]));let t=seg.reduce((a,c)=>a+c)*(b.p??.55),done=[Q[0]],rest=[],rp=Q[0];
  for(let i=1;i<Q.length;i++){if(t>seg[i-1]){t-=seg[i-1];done.push(Q[i])}else{const f=t/seg[i-1];rp=[Q[i-1][0]+(Q[i][0]-Q[i-1][0])*f,Q[i-1][1]+(Q[i][1]-Q[i-1][1])*f];done.push(rp);rest=[rp,...Q.slice(i)];break}}
  const pl=a=>a.map(p=>p.join(",")).join(" "),[hx,hy]=Q[4],[sx,sy]=Q[0];
  let s=RC(x,y,w,h,"#e4ebe5",8)+RC(x+w*.22,y+h*.08,w*.3,h*.34,"#d6e1d8",4)+RC(x+w*.68,y+h*.34,w*.24,h*.5,"#d6e1d8",4)+`<polyline points="${pl(Q)}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pl(done)}" fill="none" stroke="${INKB}" stroke-width="2.5" stroke-linejoin="round"/><polyline points="${pl(rest)}" fill="none" stroke="${MU}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  s+=RC(sx-6,sy-6,12,12,MU,3)+`<path d="M${hx-7} ${hy+6}V${hy-1}L${hx} ${hy-7}L${hx+7} ${hy-1}V${hy+6}Z" fill="${INKB}"/><circle cx="${rp[0]}" cy="${rp[1]}" r="6" fill="${BL}" stroke="#fff" stroke-width="2"/>`;
  if(!b.mini)s+=T(sx+10,sy+2,"가게",{z:9})+T(hx,hy+16,"집",{z:9,a:"middle"});return[s,h]},
 rider:(b,x,y,w)=>{const h=40,pw=34;return[RC(x,y,w,h,"#fff",8,LN)+`<circle cx="${x+18}" cy="${y+20}" r="11" fill="${PH}"/>`+T(x+36,y+14,"배달원",{z:11,b:1,f:INKB})+T(x+36,y+28,"오토바이",{z:9})+RC(x+w-pw-6,y+10,pw,20,R,10)+T(x+w-pw/2-6,y+20,"전화",{z:10,a:"middle",f:"#fff",b:1}),h]},
 steps:(b,x,y,w)=>{const n=b.items.length,x0=x+8,g=(w-16)/(n-1);let s=`<line x1="${x0}" y1="${y+7}" x2="${x0+g*(n-1)}" y2="${y+7}" stroke="${B1}" stroke-width="2"/><line x1="${x0}" y1="${y+7}" x2="${x0+g*b.on}" y2="${y+7}" stroke="${INKB}" stroke-width="2"/>`;
  b.items.forEach((t,i)=>{const on=i===b.on,dn=i<b.on;s+=`<circle cx="${x0+g*i}" cy="${y+7}" r="${on?6:4}" fill="${on||dn?INKB:"#fff"}" stroke="${on||dn?INKB:B1}" stroke-width="1.5"/>`+T(i?i<n-1?x0+g*i:x+w:x,y+22,t,{z:9,a:i?i<n-1?"middle":"end":"start",f:on?INKB:MU,b:on,m:g})});return[s,28]},// 양 끝 글은 장 안쪽으로 붙인다
 ring:(b,x,y,w)=>{const r=b.r||42,cx=x+w/2,cy=y+r+4,C=2*Math.PI*r;return[`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${B2}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INKB}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C*b.p} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`+T(cx,cy-6,b.t,{z:30,b:1,a:"middle",f:INKB})+T(cx,cy+18,b.u,{z:10,a:"middle"}),2*r+8]},
 chat:(b,x,y,w)=>{let s="";b.items.forEach(([who,t,tm],i)=>{const yy=y+i*34,bw=Math.min(w-30,tw(t)*10/12+16);s+=T(x,yy+5,who,{z:8})+RC(x,yy+11,bw,19,"#f1efe8",9)+T(x+8,yy+20.5,t,{z:10,f:INKB,m:bw-14})+T(x+w,yy+20.5,tm,{z:8,a:"end"})});return[s,b.items.length*34-4]}};
