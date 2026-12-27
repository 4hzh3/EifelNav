"use strict";
const $=id=>document.getElementById(id),el=Object.fromEntries([...document.querySelectorAll('[id]')].map(e=>[e.id,e]))
const {map,panel,app,card}=el,ctx=map.getContext('2d')
let raw=null,car=null,dest=null,path=[],angle=0,tracking=false,center={x:0,y:0},zoom=.1
let packet,lastFrame=0,error='等待连接',notice='',trip=newTrip()
let bias={x:0,y:0},verified=false,paused=false,scanUntil=0,nextScan=0
function requestScan(){
 scanUntil=Date.now()+90000;nextScan=0;notice='停车并打开世界地图，露出红箭头与黄色北环'
 message()
}
el.scan.onclick=requestScan
const lengthText=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m'
function overview(){
 let arr=path.length?[...path,dest]:[...places]
 if(car)arr=[...arr,car]
 let xs=arr.map(p=>p.x),ys=arr.map(p=>p.y)
 let l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 zoom=Math.max(.025,Math.min((map.clientWidth-65)/(r-l+340),Math.max(90,map.clientHeight-245)/(b-t+340),1.5))
 center={x:(l+r)/2,y:(t+b)/2-55/zoom};tracking=false;draw()
}
const layers=[0,1,2,3].map(()=>new Path2D())
const blocks=new Path2D()
for(const shape of buildings){
 blocks.moveTo(shape[0],shape[1])
 for(let i=2;i<shape.length;i+=2)blocks.lineTo(shape[i],shape[i+1])
 blocks.closePath()
}
for(let {type,line} of lines){
 let p=layers[type]
 line.forEach(({x,y},i)=>i?p.lineTo(x,y):p.moveTo(x,y))
}
function background(c,w,h,o,z,mini=false){
 c.fillStyle='#e2eddc';c.fillRect(0,0,w,h)
 c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-o.x,-o.y)
 if(z>.18){c.fillStyle='#c1c6be';c.fill(blocks)}
 c.lineJoin=c.lineCap='round'
 for(let i of [3,2,1,0]){
  let size=([6,4,2,4][i]*(mini?.65:1)+Math.min(z*3,8))
  c.lineWidth=(size+1.6)/z;c.strokeStyle=i===3?'#84968e':'#c3cdbf';c.stroke(layers[i])
  c.lineWidth=size/z;c.strokeStyle=i===3?'#abb9af':i===0?'#fff5ce':'#fff';c.stroke(layers[i])
 }
 c.restore()
}
function dot(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke()
}
let group='全部'
const groups=['全部','赛道周边','城镇建筑','其他路点']
const ordered=[...places].sort((a,b)=>groups.indexOf(a.group)-groups.indexOf(b.group)||(a.photo==='game'?-1:b.photo==='game'?1:0))
function list(){
 el.filters.replaceChildren()
 for(let g of groups){
  let b=document.createElement('button')
  b.textContent=g+' '+(g==='全部'?places:places.filter(p=>p.group===g)).length
  b.classList.toggle('selected',g===group)
  b.onclick=()=>{group=g;list();el.list.scrollTop=0}
  el.filters.append(b)
 }
 el.list.replaceChildren()
 ordered.forEach(p=>{
  if(group!=="全部"&&p.group!==group)return
  if(!(p.name+p.en+(p.hint||"")).toLowerCase().includes(el.search.value.trim().toLowerCase()))return
  let btn=document.createElement('button'),pic=document.createElement('canvas'),c=pic.getContext('2d')
  pic.width=300;pic.height=200;c.scale(2,2);background(c,150,100,p,.23,true)
  dot(c,75,50,6,'#e34f42')
  const key='eifel.pic.'+p.en
  function displayPhoto(url,save){
   let img=new Image()
   img.onload=()=>{
    let k=Math.max(300/img.width,200/img.height)
    c.save();c.resetTransform()
    c.drawImage(img,(300-k*img.width)/2,(200-k*img.height)/2,k*img.width,k*img.height)
    c.restore()
    if(save){
     URL.revokeObjectURL(url)
     try{localStorage.setItem(key,pic.toDataURL('image/jpeg',.9))}
     catch{alert('本机浏览器存储已满，图片未保存')}
    }
   }
   img.onerror=()=>{if(!save)source='';if(save){URL.revokeObjectURL(url);alert('图片无法读取')}}
   img.src=url
  }
  let source=p.photo==='game'?'fronts/vulcan.png':p.photo!=null?'fronts/'+p.photo+'.jpg':''
  const imgSrc=localStorage.getItem(key)||source
  if(imgSrc)displayPhoto(imgSrc,false)
  pic.title='点击放大，右键换图，Shift + 右键恢复实景'
  pic.onclick=e=>{
   e.stopPropagation()
   const custom=localStorage.getItem(key)
   if(!custom&&!source){btn.click();return}
   el.large.src=custom||source
   el.legend.textContent=p.name
   el.hint.textContent=p.hint||p.en
   el.credit.replaceChildren()
   if(custom||p.photo==='game')el.credit.textContent=custom?'自定义图片':'游戏截图 · Assetto Corsa EVO'
   else{
    const [author,lic,url,orig]=credits[p.photo]
    el.credit.append('现实外观参考 · '+author+' · ')
    for(const [label,href] of [[lic,url],['原图与出处',orig]]){
     const a=document.createElement('a')
     a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener'
     el.credit.append(a,'  ')
    }
   }
   el.go.onclick=()=>{el.preview.close();btn.click()}
   el.preview.showModal()
  }
  pic.oncontextmenu=e=>{
   e.preventDefault()
   if(e.shiftKey){localStorage.removeItem(key);list();return}
   let input=document.createElement('input')
   input.type='file';input.accept='image/jpeg,image/png,image/webp'
   input.onchange=()=>{if(input.files[0])displayPhoto(URL.createObjectURL(input.files[0]),true)}
   input.click()
  }
  btn.innerHTML='<span>'+p.name+'<small>'+p.en+'</small></span>';btn.prepend(pic)
  const tip=document.createElement('em')
  tip.textContent=p.hint?.split('。')[0]||'路网示意 · 暂无门面图'
  btn.lastChild.append(tip)
  btn.classList.toggle('selected',dest===p)
  btn.onclick=()=>selectPlace(p)
  el.list.append(btn)
 })
 if(!el.list.children.length)el.list.textContent='没有匹配地点'
}
function screen(p){return [(p.x-center.x)*zoom+map.clientWidth/2,(p.y-center.y)*zoom+map.clientHeight/2]}
function draw(){
 let w=map.clientWidth,h=map.clientHeight,c=ctx
 if(tracking&&car)center={x:car.x,y:car.y-0.09*h/zoom}
 background(c,w,h,center,zoom)
 c.font='bold 12px Microsoft YaHei';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#ffffff';c.fillStyle='#50655e'
 let occupied=[]
 function label(s,x,y){
  if(x<0||y<0||x>w||y>h||occupied.some(([a,b])=>Math.abs(a-x)<100&&Math.abs(b-y)<22))return
  c.strokeText(s,x,y);c.fillText(s,x,y);occupied.push([x,y])
 }
 for(let p of dest?[dest,...places.filter(p=>p!==dest)]:places)label(p.en,...screen({x:p.x,y:p.y-21/zoom}))
 if(zoom>.22)for(let {line,name,type} of lines)if(!type&&name)label(name,...screen(line[line.length>>1]))
 if(path.length){
  c.beginPath();path.forEach((p,i)=>i?c.lineTo(...screen(p)):c.moveTo(...screen(p)))
  c.lineCap=c.lineJoin='round';c.lineWidth=10;c.strokeStyle='#fff';c.stroke();c.lineWidth=6;c.strokeStyle='#2469ed';c.stroke()
 }
 for(let p of places)if(p!==dest)dot(c,...screen(p),5,'#338577')
 if(dest){
  const end=path.at(-1)||trip.end||dest.stop
  if(dist(end,dest)*zoom>16){
   c.save();c.setLineDash([4,5]);c.strokeStyle='#995847';c.lineWidth=2
   c.beginPath();c.moveTo(...screen(end));c.lineTo(...screen(dest));c.stroke();c.restore()
   dot(c,...screen(end),6,'#2469ed')
  }
  dot(c,...screen(dest),9,'#e34236')
 }
 if(car){
  c.save();c.translate(...screen(car));c.rotate(angle)
  c.beginPath();c.moveTo(16,0);c.lineTo(-11,11);c.lineTo(-6,0);c.lineTo(-11,-11);c.closePath()
  c.lineWidth=3;c.strokeStyle='white';c.stroke();c.fillStyle='#135ee9';c.fill();c.restore()
 }
 let scale=10**Math.floor(Math.log10(110/zoom))
 c.fillStyle='#42595a';c.fillRect(w-16-scale*zoom,h-220,scale*zoom,2);c.textAlign='right';c.fillText('N ↑  '+lengthText(scale),w-14,h-225)
}
function message(){
 el.status.textContent=raw?(paused?'遥测暂停':'● EVO  '+raw.speed+' km/h'):error
 el.scan.textContent=scanUntil>Date.now()?'识别中…':'识别地图'
 el.clear.hidden=!dest
 el.detail.textContent=(notice||(verified?'地图已匹配':'Eifel 预设定位'))+' · '+(dest?dest.name:'选择地点')+' · OSM 参考路线'
 let title='',sub=''
 if(!car){title=raw?'当前位置超出路网':error;sub='请进入 Eifel 漫游模式'}
 else if(dest){
  if(trip.arrived){title='已到达附近';sub=dest.hint||dest.name}
  else if(!path.length){title='无法规划路线';sub='请重新识别地图或返回已收录的公路'}
  else{
   let [turnText,d,name]=turn(path)
   title=lengthText(d)+'  '+turnText
   sub=(name?name+' · ':'')+'剩余 '+lengthText(path[0].left)
   if(path[0].left<180&&dest.stops.length>1&&dist(path.at(-1),dest.stop)>1)sub+=' · 终点在对侧路旁'
  }
 }else{title='选择目的地';sub='点击列表或地图上的绿色圆点'}
 card.replaceChildren()
 let box=document.createElement('div'),head=document.createElement('strong'),note=document.createElement('small')
 head.textContent=title;note.textContent=sub;box.append(head,note);card.append(box)
}
function replan(){
 path=navigate(trip,car,dest)
 if(path.length)trip.end=path.at(-1)
 if(trip.heading!==null)angle=trip.heading
 message();draw()
}
function selectPlace(p){
 if(p===dest&&trip.arrived)trip=newTrip()
 dest=p;panel.classList.remove('open');list();replan();if(car)follow();else overview()
}
function updateCar(p){
 car=p;replan()
}
function follow(){if(!car)return;tracking=true;zoom=.85;draw()}
el.follow.onclick=follow;el.overview.onclick=overview
el.clear.onclick=()=>{dest=null;list();replan()}
el.search.oninput=list
el.menu.onclick=()=>panel.classList.toggle('open')
let drag
map.onpointerdown=e=>{panel.classList.remove('open');map.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,center]}
map.onpointermove=e=>{
 if(!drag)return
 let [x,y,o]=drag
 if(Math.hypot(e.clientX-x,e.clientY-y)<4)return
 tracking=false;center={x:o.x+(x-e.clientX)/zoom,y:o.y+(y-e.clientY)/zoom};draw()
}
map.onpointercancel=()=>drag=null
map.onpointerup=e=>{
 let d=drag;drag=null
 if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>=4)return
 let p={x:center.x+(e.offsetX-map.clientWidth/2)/zoom,y:center.y+(e.offsetY-map.clientHeight/2)/zoom}
 {
  let hit=places.filter(a=>dist(a,p)*zoom<16).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(hit)selectPlace(hit)
 }
}
function resizeZoom(k,x=0,y=0){
 let old=zoom;zoom=Math.max(.025,Math.min(5,k*zoom))
 if(!tracking)center={x:center.x+x*(1/old-1/zoom),y:center.y+y*(1/old-1/zoom)}
 draw()
}
map.onwheel=e=>{e.preventDefault();resizeZoom(e.deltaY<0?1.3:1/1.3,e.offsetX-map.clientWidth/2,e.offsetY-map.clientHeight/2)}
el.plus.onclick=()=>resizeZoom(1.5);el.minus.onclick=()=>resizeZoom(1/1.5)
const windowKey=new URLSearchParams(location.hash.slice(1)).get('float')
if(/^[a-f0-9]{32}$/.test(windowKey||'')){
 document.title='Eifel '+windowKey.slice(0,12)+' · 漫游导航'
 el.pin.hidden=false
 el.pip.hidden=true
 let busy=false,timer
 async function pinWindow(action,retries=0){
  if(busy)return
  busy=true
  el.pin.disabled=true
  try{
   const response=await fetch('/pin/'+action,{method:'POST',headers:{'X-Eifel-Window':windowKey},signal:AbortSignal.timeout(2400)})
   const {state}=await response.json()
   if(state===-1&&retries>0){setTimeout(()=>pinWindow(action,retries-1),300);return}
   if(state!==0&&state!==1)throw Error()
   const pinned=state===1
   el.pin.classList.toggle('selected',pinned)
   el.pin.setAttribute('aria-pressed',String(pinned))
   el.pinText.textContent=pinned?'已置顶':'置顶'
   el.pin.title=pinned?'点击取消置顶':'固定在其他窗口上方'
   el.pinNote.hidden=true
  }catch{
   el.pinNote.textContent='无法确认置顶状态，请从 Start.cmd 重新打开浮窗。'
   el.pinNote.hidden=false
   clearTimeout(timer);timer=setTimeout(()=>el.pinNote.hidden=true,4500)
  }finally{busy=false;el.pin.disabled=false}
 }
 el.pin.onclick=()=>pinWindow(el.pin.classList.contains('selected')?'off':'on')
 pinWindow('state',5)
 window.addEventListener('focus',()=>setTimeout(()=>pinWindow('state',2),600))
}
el.pip.onclick=async()=>{
 if(!window.documentPictureInPicture){alert('请使用支持文档画中画的新版 Edge 或 Chrome');return}
 if(documentPictureInPicture.window){documentPictureInPicture.window.close();return}
 let win=await documentPictureInPicture.requestWindow({width:490,height:470})
 win.document.head.append(document.querySelector('style').cloneNode(true))
 win.document.body.append(app)
 win.addEventListener('pagehide',()=>{document.body.prepend(app);draw()})
}
new ResizeObserver(()=>{
 map.width=map.clientWidth*devicePixelRatio;map.height=map.clientHeight*devicePixelRatio
 ctx.scale(devicePixelRatio,devicePixelRatio);draw()
}).observe(map)

let started=false
async function poll(){
 const now=Date.now()
 if(scanUntil&&now>=scanUntil){
  scanUntil=0;notice='未匹配，保留原定位'
 }
 const scan=now<scanUntil&&now>=nextScan
 if(scan)nextScan=now+2700
 try{
  let data=await (await fetch(scan?'/pos/scan':'/pos',{signal:AbortSignal.timeout(scan?4500:1500)})).json()
  if(data.error)throw Error(data.error)
  if(!started){started=true;requestScan()}
  if(packet!==data.packet){packet=data.packet;lastFrame=Date.now()}
  paused=Date.now()-lastFrame>2200
  raw=data
  if(data.points){
   let result=detectBias(data.points,data)
   delete data.points
   if(result){
    bias=result;verified=true;scanUntil=0;notice='';trip.anchor=null
   }else notice='匹配不足，请缩小地图，露出更多黄色赛道'
  }else if(data.scanError)notice='无法读取画面，保留原定位'
 }catch(e){raw=null;error=/[一-龥]/.test(e.message)?e.message:'本地服务断开'}
 let p=raw?project(raw,bias):null
 if(p&&(p.x< -6200||p.x>6200||p.y< -5900||p.y>6500))p=null
 if(p&&!car){updateCar(p);follow()}
 else if((p&&dist(car,p)>.6)||(!p&&car))updateCar(p)
 else message()
 setTimeout(poll,raw?155:750)
}
list();overview();message();poll()


