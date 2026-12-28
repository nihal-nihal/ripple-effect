const waves=[];
let lastX,lastY;
function pulse(x,y){
  waves.push({x,y,t:0});if(waves.length>8)waves.shift();
  lastX=x;lastY=y;
}
run(380,760,dt=>{
  waves.forEach(w=>w.t+=dt);
  while(waves[0]?.t>1.65)waves.shift();
  for(let x=20;x<=360;x+=17)for(let y=40;y<=720;y+=17){
    let light=0;
    for(const w of waves){
      const d=hypot(x-w.x,y-w.y)-w.t*490;
      light+=exp(-d*d/780)*exp(-1.15*w.t);
    }
    const v=round(38+min(1,light)*202);
    box(x-6,y-6,12,12,2,'rgb('+v+','+(v+2)+','+(v+10)+')');
  }
},(type,x,y)=>{
  if(type==='start'||(type==='move'&&hypot(x-lastX,y-lastY)>60))pulse(x,y);
});
