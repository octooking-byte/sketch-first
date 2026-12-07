// 틀_화면흐름.html을 그림 창 없이 HTML 파일로 뽑는다. 쓰는 법: node 뽑기.js <틀> <출력.html> [자료.js]
// 자료.js는 const D={...}; 와 (있으면) 프로젝트 부품 const EX={...}; 를 담는다. 틀 안의 D 자리를 통째로 바꾼다.
const fs=require('fs');
const [,,src,out,dataFile]=process.argv;
if(!src||!out){console.error('쓰는 법: node 뽑기.js <틀> <출력.html> [자료.js]');process.exit(2);}
let code=fs.readFileSync(src,'utf8').split('<script>')[1].split('</script>')[0];
if(dataFile){const d=fs.readFileSync(dataFile,'utf8'),n=code.length;code=code.replace(/const D=\{[\s\S]*?\]\};\r?\n/,()=>d+'\n');if(code.length===n&&!code.includes(d)){console.error('틀에서 const D 자리를 못 찾음');process.exit(1);}}
const el={innerHTML:''};global.document={getElementById:()=>el};
eval(code);
fs.writeFileSync(out,`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fafaf9}</style>${el.innerHTML.replaceAll("font-weight:500","font-weight:700")}`);// 맑은 고딕에는 500 굵기가 없어 그림 파일에서만 700으로
const m=el.innerHTML.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/)||[];console.log("ok 폭",m[1],"높이",m[2]);
