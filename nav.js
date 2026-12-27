"use strict";
const credits={
 "0": [
  "Schaengel",
  "CC BY-SA 3.0",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "https://commons.wikimedia.org/wiki/File:Hohe_Acht_Kaiser-Wilhelm-Turm.jpg"
 ],
 "2": [
  "Ramessos",
  "Public domain",
  "",
  "https://commons.wikimedia.org/wiki/File:MarienkapelleAdenau.jpg"
 ],
 "5": [
  "Sir Gawain",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Die_Ruine_der_N%C3%BCrburg_in_Rheinland-Pfalz_-_panoramio.jpg"
 ],
 "8": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Am_N%C3%BCrburgring_2_-_panoramio.jpg"
 ],
 "10": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Am_N%C3%BCrburgring_5_-_panoramio.jpg"
 ],
 "11": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Am_N%C3%BCrburgring_4_-_panoramio.jpg"
 ],
 "12": [
  "Edgar El",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Adenau_%E2%80%93_Die_heutige_kath._Pfarrkirche_St._Johannes_wurde_im_10.-11._Jahrhundert_als_Eigenkirche_der_Grafen_von_Are_erbaut_-_panoramio.jpg"
 ],
 "13": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Adenau_%E2%80%93_Hotel_Blaue_Ecke_%E2%80%93_N%C3%BCrburgring_%E2%80%93_Historisches_Haus_-_panoramio.jpg"
 ],
 "15": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:Germany_-_Adenau_%E2%80%93_Am_Markt_-_panoramio.jpg"
 ],
 "16": [
  "Colling-architektur",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Kottenborn_(Eifel);_St._Antonius_a.jpg"
 ],
 "22": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Apollinaris_und_Jacobi_(Quiddelbach)_02.jpg"
 ],
 "23": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Antonius_und_Bernhard_(Drees)_01.jpg"
 ],
 "25": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Chrysantius_und_Daria_(Welcherath)_01.jpg"
 ],
 "28": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Simon_und_Juda_(Herschbroich)_01.jpg"
 ],
 "29": [
  "Pitlane02",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:Box43-44-historic-paddock-nuerbburgring.jpg"
 ],
 "31": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Hubertus_(Wimbach)_01.jpg"
 ],
 "32": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Donatus_(Honerath)_01.jpg"
 ],
 "35": [
  "Thomas Hummel",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:St._Nikolaus_(N%C3%BCrburg)_01.jpg"
 ],
 "38": [
  "Eifeljanes",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:20150620_nuerburgring_fangio_01.jpg"
 ],
 "39": [
  "giggel",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0",
  "https://commons.wikimedia.org/wiki/File:N%C3%BCrburgring_-_Info-Center_-_panoramio.jpg"
 ]
}
const places=[
["多廷格高地加油站","Döttinger Höhe",50.3514218,6.9812836,"其他路点"],
["北环游客入口","Devil’s Diner",50.3464769,6.9661837,"其他路点"],
["布伦兴观景区","Brünnchen",50.3701076,7.006997,"其他路点"],
["纽堡城堡山脚","Nürburg",50.345632,6.9528536,"城镇建筑",5,"林线上方能看到圆形主塔和两侧的石墙。终点在山脚。"],
["阿德瑙镇中心","Adenau",50.3826563,6.9294716,"城镇建筑",15,"看广场一侧成排彩色木筋屋和高低不同的山墙。"],
["普弗兰茨加滕停车区","Pflanzgarten",50.3638488,7.0006844,"其他路点"],
["布赖特沙伊德加油站","Breidscheid · Aral",50.37804,6.949219,"其他路点"],
["纽博格林博物馆","ring°werk",50.33487,6.948197,"赛道周边",11,"从主路看向银灰色弧形立面，认准红色 Nürburgring 大字。"],
["奎德尔巴赫村","Quiddelbach",50.350712,6.9374685,"城镇建筑",22,"村中教堂有浅色石墙、拱窗和方形钟楼。"],
["曼泰赛车中心附近","Manthey · Meuspath",50.350524,6.98177,"其他路点"],
["Vulcan Alpha 改装厂","Vulcan Alpha",50.3506601,6.9827301,"赛道周边","game","环岛旁的深灰厂房，红色双排招牌和白色卷帘门。Gottlieb-Daimler-Straße 12，Meuspath。"],
["历史围场车库","Historisches Fahrerlager",50.3367094,6.9508538,"赛道周边",29,"一排银灰色车库，白色横梁上有黑色车位编号。"],
["方吉奥雕像","Juan Manuel Fangio",50.3369531,6.9505906,"赛道周边",38,"赛车旁站着一名车手，留意敞篷赛车的大轮胎。"],
["纽博格林卡丁车馆","ring°kartbahn",50.334402,6.9476353,"赛道周边",10,"低矮的白色外墙上有红色 ring°kartbahn 字样。"],
["纽博格林会议酒店","Congress Hotel",50.3317051,6.9440889,"赛道周边",8,"沿主干道找白色长条阳台和底层玻璃幕墙。"],
["赛道游客中心","info°center",50.3340894,6.9467699,"赛道周边",39,"入口广场有成排红旗，后面是玻璃门厅。"],
["蓝角酒店","Hotel Blaue Ecke",50.382973,6.9290565,"城镇建筑",13,"转角处的木筋楼，白墙上伸出多层花箱阳台。"],
["阿德瑙圣约翰教堂","St. Johannes · Adenau",50.3829214,6.9300882,"城镇建筑",12,"白墙、黑色屋顶和高耸的尖顶钟楼，靠近集市广场。"],
["阿德瑙圣母礼拜堂","Marienkapelle · Adenau",50.3833985,6.925902,"城镇建筑",2,"浅色石墙，两座细长尖塔夹着入口。"],
["威廉皇帝塔山脚","Kaiser-Wilhelm-Turm",50.386083,7.0112588,"城镇建筑",0,"山顶石塔顶部有一圈长窗。导航只到附近公路，不能开到塔下。"],
["纽堡圣尼古拉教堂","St. Nikolaus · Nürburg",50.3403938,6.9517503,"城镇建筑",35,"白色长墙、红框拱窗，屋顶中央立着小尖塔。"],
["赫施布罗赫礼拜堂","Herschbroich",50.365594,6.971018,"城镇建筑",28,"白色三角山墙，红色拱门正上方有一扇小窗。"],
["科滕博恩礼拜堂","Kottenborn",50.3531445,6.900168,"城镇建筑",16,"小径尽头的白色山墙，绿色门上方有圆窗。"],
["德雷斯礼拜堂","Drees",50.3400595,6.996699,"城镇建筑",23,"白色山墙上方是深色八角钟楼，尖顶下有红色窗框。"],
["韦尔黑拉特教堂","Welcherath",50.320071,6.9658835,"城镇建筑",25,"淡黄色外墙，一列高拱窗，灰色方塔在一端。"],
["温巴赫石教堂","Wimbach",50.363666,6.9105205,"城镇建筑",31,"路边灰石墙、拱窗，入口上方有锥形门廊。"],
["霍讷拉特礼拜堂","Honerath",50.3776272,6.8986443,"城镇建筑",32,"石墙上有两扇狭长尖拱窗，屋顶伸出一座细塔。"]
].map(([name,en,lat,lon,group,photo,hint])=>({name,en,group,photo,hint,x:(lon-6.96)*71150,y:(50.36-lat)*111230}))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const nodes=new Map(),edges=[],lines=[]
for(const [type,name,dir,...data] of roads){
 let last, line=[]
 for(let i=0;i<data.length;i+=3){
  let id=data[i]
  if(!nodes.has(id))nodes.set(id,{x:data[i+1]/10,y:data[i+2]/10,out:[]})
  let p=nodes.get(id)
  line.push(p)
  if(last&&type!==3&&dist(last,p)>0){
   let e={a:last,b:p,dir,name,type}
   edges.push(e)
   if(dir>=0)last.out.push([p,e])
   if(dir<=0)p.out.push([last,e])
  }
  last=p
 }
 lines.push({type,line,name})
}
// Only snap to the main connected road network, excluding isolated facilities.
let seen=new Set(),main=new Set()
for(let n of nodes.values())n.links=[]
for(let {a,b} of edges){a.links.push(b);b.links.push(a)}
for(let n of nodes.values()){
 if(seen.has(n))continue
 let cc=new Set([n])
 for(let v of cc){seen.add(v);for(let w of v.links)cc.add(w)}
 if(cc.size>main.size)main=cc
}
const network=edges.filter(e=>main.has(e.a))
function projection(p,e){
 const {a,b}=e,dx=b.x-a.x,dy=b.y-a.y
 const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)))
 const x=a.x+t*dx,y=a.y+t*dy
 return {x,y,t,e,gap:Math.hypot(p.x-x,p.y-y)}
}
function alignment(e,heading){
 const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y
 const dot=(dx*Math.cos(heading)+dy*Math.sin(heading))/Math.hypot(dx,dy)
 return e.dir?dot*e.dir:Math.abs(dot)
}
function snap(p,heading=null,previous=null){
 let best=Infinity,hit
 for(let e of network){
  const {a,b}=e
  if(p.x<Math.min(a.x,b.x)-best||p.x>Math.max(a.x,b.x)+best||
     p.y<Math.min(a.y,b.y)-best||p.y>Math.max(a.y,b.y)+best)continue
  const q=projection(p,e)
  let score=q.gap
  if(heading!==null){
   const dot=alignment(e,heading)
   score+=5*(1-dot)+Math.max(0,-dot)*8
   if(previous&&previous.e!==e&&previous.e.a!==b&&previous.e.b!==a)score+=2
  }
  if(score<best){best=score;hit=q}
 }
 return hit
}
for(let p of places){
 // Keep the landmark at its own coordinates. The vehicle stops at the street frontage.
 const entry=p.en==='Vulcan Alpha'?{x:1642.2,y:1068.6}:p
 p.stop=snap(entry)
 p.stops=[p.stop]
 const road=p.stop.e
 if(!road.dir||!road.name)continue
 const bearing=Math.atan2(road.b.y-road.a.y,road.b.x-road.a.x)+(road.dir<0?Math.PI:0)
 let other
 for(const e of network){
  if(e.name!==road.name||!e.dir||alignment(e,bearing)>-.85)continue
  const q=projection(p.stop,e)
  if(q.gap<16&&(!other||q.gap<other.gap))other=q
 }
 if(other)p.stops.push(other)
}
function route(s,g){
 let cost=new Map([[s,0]]),prev=new Map(),open=new Set([s])
 function relax(a,b,e){
  let d=cost.get(a)+dist(a,b)*[1,1.08,1.35][e.type]
  if(d<(cost.get(b)??Infinity)){cost.set(b,d);prev.set(b,[a,e]);open.add(b)}
 }
 while(open.size){
  let v,best=Infinity
  for(let n of open){let d=cost.get(n)+dist(n,g);if(d<best){best=d;v=n}}
  if(v===g){
   let path=[],meters=0
   while(v!==s){
    let [u,e]=prev.get(v)
    path.push({x:v.x,y:v.y,left:meters,name:e.name})
    meters+=dist(u,v);v=u
   }
   path.push({x:s.x,y:s.y,left:meters,name:s.e.name})
   return path.reverse()
  }
  open.delete(v)
  if(v===s){
   let {a,b,dir}=s.e
   if(dir>=0||s.t===1)relax(s,b,s.e)
   if(dir<=0||s.t===0)relax(s,a,s.e)
   if(s.e===g.e&&dir*(g.t-s.t)>=0)relax(s,g,s.e)
  }else{
   for(let [b,e] of v.out)relax(v,b,e)
   if((v===g.e.a&&(g.e.dir>=0||g.t===0))||(v===g.e.b&&(g.e.dir<=0||g.t===1)))relax(v,g,g.e)
  }
 }
 return []
}
// A nearby alternative ends on its own carriageway. Never connect across the median.
function approach(s,dest){
 let best=[],cost=Infinity
 for(const stop of dest.stops){
  const candidate=route(s,stop)
  if(!candidate.length)continue
  const score=candidate[0].left+(stop===dest.stop?0:65)
  if(score<cost){best=candidate;cost=score}
 }
 return best
}
function newTrip(){
 return {dest:null,arrived:false,end:null,prior:null,heading:null,anchor:null}
}
function navigate(trip,car,dest){
 if(trip.dest!==dest)Object.assign(trip,{dest,arrived:false,end:null})
 if(!car){trip.anchor=trip.prior=trip.heading=null;return []}
 if(trip.arrived)return []
 // Infer direction only from significant displacement. Let a reversal replace the
 // previous bearing immediately, but do not infer one from a teleport or GPS fix.
 if(!trip.anchor||dist(car,trip.anchor)>70){
  trip.anchor=car;trip.prior=trip.heading=null
 }else if(dist(car,trip.anchor)>=3){
  trip.heading=Math.atan2(car.y-trip.anchor.y,car.x-trip.anchor.x)
  trip.anchor=car
 }
 const s=snap(car,trip.heading,trip.prior)
 const previous=trip.prior
 trip.prior=s
 if(!dest)return []
 const reached=dest.stops.find(q=>dist(car,q)<=32||
  (previous&&dist(previous,car)<60&&dist(previous,car)>1&&
   projection(q,{a:previous,b:car}).gap<=18))
 if(dist(car,dest)<22||reached){
  if(reached)trip.end=reached
  trip.arrived=true
  return []
 }
 if(s.gap>110)return []
 let result=approach(s,dest)
 // While stationary, the position uncertainty can span both lanes. Compare
 // legal routes on the two nearby carriageways until motion resolves the lane.
 if(trip.heading===null&&s.e.dir&&s.e.name&&s.gap<10&&
    result.length&&result[0].left>dist(s,dest.stop)*1.8+60){
  const bearing=Math.atan2(s.e.b.y-s.e.a.y,s.e.b.x-s.e.a.x)+(s.e.dir<0?Math.PI:0)
  let alt
  for(const e of network){
   if(!e.dir||e.name!==s.e.name||alignment(e,bearing)>-.85)continue
   const q=projection(car,e)
   if(q.gap<=s.gap+7&&(!alt||q.gap<alt.gap))alt=q
  }
  if(alt){
   const other=approach(alt,dest)
   if(other.length&&other[0].left+60<result[0].left){trip.prior=alt;result=other}
  }
 }
 return result
}
function turn(path){
 for(let i=1;i<path.length-1;i++){
  let a=path[i-1],b=path[i],c=path[i+1]
  let angle=Math.atan2((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x),(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y))
  if(Math.abs(angle)>.68&&dist(a,b)>1&&dist(b,c)>1)
   return [angle>0?'↱ 右转':'↰ 左转',path[0].left-b.left,c.name]
 }
 return ['↑ 前往终点',path[0].left,'']
}
