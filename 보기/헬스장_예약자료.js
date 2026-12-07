// 가상의 헬스장 그룹 수업 예약 앱(큰길 4장 · 곁길 3장). README 맨 위 그림의 자료다
// 쓰는 법: node 뽑기.js 틀_화면흐름.html 출력.html 보기/헬스장_예약자료.js
const D={kind:"phone",name:"헬스장 그룹 수업 예약",sideCap:"큰길에서 벗어나는 곳",legend:[
 {s:(x,y)=>RC(x,y-7,14,14,"#fff",3,LN),w:14,t:"빈 자리"},
 {s:(x,y)=>RC(x,y-7,14,14,PH,3),w:14,t:"찬 자리"}],screens:[
 {n:"이번 주 시간표",note:"다 찬 수업 → 대기 명단",b:[{k:"tabs",items:["월","화","수","목","금","토","일"],on:2},{k:"cls",t:"요가",s:"07:00 · 남은 자리 3",press:"고르기"},{k:"cls",t:"스피닝",s:"19:00 · 다 참",r:"대기"},{k:"cls",t:"요가",s:"20:00 · 남은 자리 8"}]},
 {n:"자리 배치도",win:"같은 창",note:"빈 자리만 누를 수 있음",b:[{k:"label",t:"요가 · 수 07:00"},{k:"seats",r:4,c:5,full:[0,1,3,6,7,12,15,19],pick:8},{k:"btn",t:"이 자리 예약",go:1}]},
 {n:"예약 확정",win:"겹판",b:[{k:"cls",t:"요가",s:"수 07:00 · 자리 B4"},{k:"label",t:"시작 3시간 전까지 무료 취소"},{k:"btn",t:"예약 확정",go:1}]},
 {n:"내 예약",win:"같은 창",note:"예약을 누르면 취소 겹판",b:[{k:"cls",t:"요가",s:"수 07:00 · 자리 B4",on:1},{k:"cls",t:"스피닝",s:"금 19:00 · 대기 1번"}]},
 {n:"대기 명단 ← 시간표",side:1,win:"겹판",b:[{k:"cls",t:"스피닝",s:"금 19:00 · 다 참"},{k:"label",t:"지금 대기 2명"},{k:"btn",t:"대기 명단에 올리기",go:1}]},
 {n:"알림 ← 앞사람 취소",side:1,win:"폰 알림",b:[{k:"box",t:"스피닝 금 19:00 자리 남"},{k:"label",t:"누르면 자리 배치도로"}]},
 {n:"예약 취소 ← 내 예약",side:1,win:"겹판",b:[{k:"cls",t:"요가",s:"수 07:00 · 자리 B4"},{k:"label",t:"3시간 전까지: 무료"},{k:"label",t:"3시간 안: 아직 안 정함"},{k:"btn",t:"예약 취소",go:1}]}]};
// 이 앱에만 있는 부품: 수업 줄(cls, 이름 · 시간 두 줄) · 스튜디오 자리 배치도(seats)
const EX={
 cls:(b,x,y,w)=>{const h=44,rw=b.press?tw(b.press)*11/12+16:b.r?tw(b.r)*10/12+8:0;let s=RC(x,y,w,h,b.on?RL:"#fff",8,b.on?R:LN)+T(x+10,y+15,b.t,{b:1,f:b.on?"#8a0e17":"#2c2c2a",m:w-24-rw})+T(x+10,y+31,b.s,{z:10,f:b.on?"#8a0e17":MU,m:w-24-rw});if(b.press){goY=y+h/2;s+=RC(x+w-rw-6,y+h/2-10,rw,20,R,10)+T(x+w-rw/2-6,y+h/2,b.press,{a:"middle",f:"#fff",b:1,z:11})}else if(b.r)s+=T(x+w-8,y+h/2,b.r,{a:"end",z:10});return[s,h]},
 seats:(b,x,y,w)=>{const r=b.r||4,c=b.c||5,g=6,sz=Math.min(20,(w-24-g*(c-1))/c),gw=c*sz+(c-1)*g,ox=x+(w-gw)/2+8,full=b.full||[];let s=RC(x,y,w,18,B2,4)+T(x+w/2,y+9,"앞 · 강사 자리",{a:"middle",z:10});for(let i=0;i<r;i++){const yy=y+28+i*(sz+g);s+=T(ox-12,yy+sz/2,"ABCDEFGH"[i],{a:"middle",z:10});for(let j=0;j<c;j++){const k=i*c+j,pk=k===b.pick,fl=full.includes(k);s+=RC(ox+j*(sz+g),yy,sz,sz,pk?R:fl?PH:"#fff",4,pk||fl?null:LN)}}return[s,28+r*sz+(r-1)*g]}};
