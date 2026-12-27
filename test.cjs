const fs=require('fs'),assert=require('assert')
new Function('assert',['roads','nav','ring','locate'].map(x=>fs.readFileSync(__dirname+'/'+x+'.js','utf8')).join('\n')+`
const museum=places.find(p=>p.en==='ring°werk')
assert(dist(museum,museum.stop)>50&&museum.stops.length===2)
assert.strictEqual(places[10].stop.e.name,'Gottlieb-Daimler-Straße')
for(const [x,y,dir] of [[-750,2788,-1],[-842.565,2877.29,1]]){
 let trip=newTrip(),initial={x,y}
 assert(route(snap(initial),museum.stop)[0].left>600)
 let last=Infinity
 for(let i=0;i<24;i++){
  const shift=i%2?2:-2
  const path=navigate(trip,{x:x+dir*i*5+shift,y:y-dir*i*5+shift},museum)
  if(trip.arrived){assert(!path.length);continue}
  assert(path.length&&path[0].left<100&&path[0].left<=last+1)
  last=path[0].left
 }
 assert(trip.arrived)
 assert(!navigate(trip,{x,y},museum).length)
 assert(navigate(trip,{x,y},places[10]).length&&!trip.arrived)
}
const reverse=newTrip()
navigate(reverse,{x:-750,y:2788},museum)
navigate(reverse,{x:-745,y:2783},museum)
const after=navigate(reverse,{x:-750,y:2788},museum)
assert(after[0].left<80&&reverse.prior.e.b.x<reverse.prior.e.a.x)
console.log('Museum frontage, opposing lanes, GPS drift, reversal and arrival OK')
for(let a of places)for(let b of places){
 let p=route(a.stop,b.stop)
 assert(p.length,a.name+' '+b.name)
 assert(p[0].left+1e-6>=dist(a.stop,b.stop))
}
console.log(places.length**2+' routes OK')
const live=project({x:4066.484,z:4820.1})
assert(dist(live,{x:512,y:1494.75})<1)
assert.strictEqual(detectBias([1920,1080,1,1],{x:4066,z:4820}),null)
let car=places[1].stop,dest=places[2].stop
for(let i=0;i<2000&&dist(car,dest)>30;i++){
 let path=route(snap(car),dest),a=path[0],b=path.find(p=>dist(p,a)>.05)
 assert(b)
 let f=Math.min(1,3.8/dist(a,b))
 car={x:a.x+f*(b.x-a.x),y:a.y+f*(b.y-a.y)}
}
console.log('Arrival gap',dist(car,dest))
assert(dist(car,dest)<30)
`)(assert)

