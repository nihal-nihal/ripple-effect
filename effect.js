// Sum travelling radial impulses. Each dot follows the local surface slope.
const waves=[];
let lastX,lastY;
function pulse(x,y){
  waves.push({x,y,t:0});if(waves.length>7)waves.shift();
  lastX=x;lastY=y;
}
if(!reduced)pulse(190,235);
run(380,500,(dt)=>{
  for(const w of waves)w.t+=dt;
  while(waves[0]?.t>2.2)waves.shift();
  for(let j=0;j<45;j++)for(let i=0;i<33;i++){
    const x=14+11*i,y=8+11*j;
    let dx=0,dy=0,z=0;
    for(const w of waves){
      const a=x-w.x,b=y-w.y,d=sqrt(a*a+b*b)||1;
      const phase=(d-w.t*290)/22;
      if(abs(phase)>4)continue;
      const strength=exp(-phase*phase*.4-w.t*1.55);
      const shift=sin(phase*2.2)*strength*14;
      dx+=a/d*shift;dy+=b/d*shift;z+=cos(phase*2.2)*strength;
    }
    dot(x+dx,y+dy,clamp(3+z*3.5,1,6),'hsl('+(220+z*40)+' 78% '+clamp(67-z*32+sin(x*.014+y*.01)*9,22,88)+'%)');
  }
},(event,x,y)=>{
  if(event==='start'||(event==='move'&&hypot(x-lastX,y-lastY)>46))pulse(x,y);
});
