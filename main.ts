import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env,[i]=R(I),k=r=>r.split`	`[1].replace(/\d+/g,m=>m.padStart(99,0))
W(O+"/"+i.slice(0,-2)+"out",(F(I+"/"+i)+"").slice(0,-1).split`
`.sort((a,b,x=k(a),y=k(b))=>x<y?-1:x>y).join`
`+`
`)