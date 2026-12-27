"use strict"
// The Eifel world uses metres, X east and Z south. Fit the camera independently
// of the car so that moving or zooming the world map does not move the GPS.
let field
function buildField(){
 const a=new Uint8Array(1800*1500).fill(255)
 for(const line of ring)for(let i=1;i<line.length;i++){
  const [x,y]=line[i-1],[u,v]=line[i],n=Math.ceil(Math.hypot(u-x,v-y)/2)
  for(let k=0;k<=n;k++){
   let c=Math.round((x+(u-x)*k/n)/4)+850+(Math.round((y+(v-y)*k/n)/4)+700)*1800
   for(let j=-22;j<=22;j++)for(let m=-22;m<=22;m++){
    const idx=c+j*1800+m
    a[idx]=Math.min(a[idx],Math.round(4*Math.sqrt(j*j+m*m)))
   }
  }
 }
 return a
}
function matchRing(pixels,seed){
 field??=buildField()
 let [w,h,ax,ay]=pixels
 if(pixels.length<800)return null
 function rate(x,y,s,r,step,limit){
  let sum=0,hits=0,mask=0,n=0
  for(let i=4;i<pixels.length;i+=step){
   let u=pixels[i],v=pixels[i+1],a=Math.round((x+s*(u-v*r))/4)+850,b=Math.round((y+s*(v+u*r))/4)+700
   let d=a>=0&&a<1800&&b>=0&&b<1500?field[b*1800+a]:255
   n++
   if(d<limit){
    sum+=1-d*d/(limit*limit);hits++
    mask|=1<<(Math.floor((u+ax)*6/w)+6*Math.floor((v+ay)*4/h))
   }
  }
  let cells=0
  for(;mask;mask&=mask-1)cells++
  return {x,y,s,r,quality:sum/n,ratio:hits/n,cells}
 }
 let best={quality:0}
 for(let s=1.25*1080/h;s<30*1080/h;s*=1.025){
  for(let dx=-80;dx<=80;dx+=40)for(let dy=-80;dy<=80;dy+=40){
   let a=rate(seed.x+dx,seed.y+dy,s,0,26,65)
   if(a.quality>best.quality)best=a
  }
 }
 for(let step of [24,12,6,3,1.5]){
  let p=best;best={quality:0}
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++){
   let a=rate(p.x+i*step,p.y+j*step,p.s*(1+k*step/1800),p.r+l*step/1800,step>4?12:4,Math.max(14,step*2.5,p.s*h/270))
   if(a.quality>best.quality)best=a
  }
 }
 return best
}


// Current Eifel origin measured against the public telemetry at Touristenfahrten.
// Camera samples correct translation only. Never extrapolate camera zoom as game scale.
const origin={x:3554.484,z:3325.35}
function project(raw,bias={x:0,y:0}){
 return {x:raw.x-origin.x+bias.x,y:raw.z-origin.z+bias.y}
}
function detectBias(points,raw){
 const seed=project(raw),m=matchRing(points,seed)
 if(!m||m.cells<5||m.quality<.42||m.ratio<.53||Math.abs(m.r)>.025||
    Math.hypot(m.x-seed.x,m.y-seed.y)>55||m.s>11)return null
 return {x:m.x-seed.x,y:m.y-seed.y}
}

