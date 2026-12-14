const film=document.querySelector('#film'), world=document.querySelector('#world')
const machine=document.querySelector('#machine'),caption=document.querySelector('#caption')
const canvas=film.querySelector('canvas'), ctx=canvas.getContext('2d')
// Ordered south to north, using the map's landmark coordinates.
const shots=[7,6,0,5,3,4].map((id,i)=>{
 const [name,lat,lon]=places[id]
 return [id===3?'BIET':name,['Siuri · Birbhum','Town centre','Halls of learning','Siuri','Northern Siuri','Mayurakshi River'][i],lat,lon,id]
})
shots.push(['Winter is Coming','Birbhum',...shots[5].slice(2)])
const snow=document.querySelector('#snow')
for(let i=0;i<100;i++){
 const flake=document.createElement('span')
 flake.style.cssText='left:'+Math.random()*100+'%;animation-duration:'+(3+Math.random()*6)+'s;animation-delay:-'+Math.random()*9+'s'
 snow.append(flake)
}
function part(parent,cls,width,height,transform){
 const el=document.createElement('div')
 el.className=cls
 Object.assign(el.style,{width:width+'px',height:height+'px',left:-width/2+'px',top:-height/2+'px',transform})
 parent.append(el)
 return el
}
function build(index){
 machine.replaceChildren()
 const cogs=[[0,0,324],[-156,74,84],[146,-90,80]].map(([x,y,d])=>
  part(machine,'cog',d,d,'translate3d('+x+'px,'+y+'px,1px)'))
 const towers=[]
 function group(x,y){
  const el=part(machine,'tower',0,0,'')
  towers.push({el,x,y})
  return el
 }
 const cream='#e8d7af',blue='#3986ae',white='#efeada',dark='#29373c'
 function box(parent,x,y,z,w,d,h,color,front='',top=color){
  const unit=part(parent,'solid',0,0,'translate3d('+x+'px,'+y+'px,'+z+'px)')
  function panel(a,b,transform,paint,brightness){
   const face=part(unit,'panel',a,b,transform)
   face.style.background=paint
   face.style.filter='brightness('+brightness+')'
   return face
  }
  panel(w,d,'translateZ('+h+'px)',top,1.12)
  for(const side of [-1,1]){
   panel(d,h,'translate3d('+side*w/2+'px,0,'+h/2+'px) rotateZ(90deg) rotateX(-90deg)',color,side===1?.66:.83)
  }
  const facade=panel(w,h,'translate3d(0,'+d/2+'px,'+h/2+'px) rotateX(-90deg)',color,1)
  if(front==='windows')facade.classList.add('windows')
  else if(front)facade.textContent=front
  return facade
 }
 const base=group(0,0)
 box(base,0,0,0,254,137,4,'#826344','','#ad946b')
 if(index===7){
  for(const y of [28,54]){
   box(base,0,y,5,248,20,1,dark,'','repeating-linear-gradient(90deg,#594536 0 3px,#938474 3px 9px)')
   for(const dy of [-6,6])box(base,0,y+dy,6,249,2,2,'#b0ac9c')
  }
  const station=group(0,-23)
  box(station,0,0,4,228,73,8,cream)
  box(station,0,-19,12,213,30,42,cream,'windows')
  for(let x=-100;x<=100;x+=40)box(station,x,26,12,4,4,43,blue)
  const stripe='repeating-linear-gradient(90deg,#2984b4 0 17px,#eee 17px 34px)'
  box(station,0,0,54,236,74,15,stripe,'',stripe)
  box(station,38,38,54,47,2,15,'#ffd64b','SIURI')
  box(station,-50,38,54,47,2,15,'#ffd64b','সিউড়ি')
 }else if(index===6){
  box(base,0,-51,4,240,31,39,'#b88664','windows')
  for(let i=0;i<6;i++){
   const bus=group(-97+i*39,10+(i%2)*14)
   const color=['#ba422f','#327485','#a13532','#529997','#ba5224','#18497d'][i]
   for(const x of [-12,12])for(const y of [-20,20])box(bus,x,y,4,4,10,9,'#231c17')
   box(bus,0,0,10,26,64,10,color)
   box(bus,0,0,20,26,64,12,dark,'',dark)
   box(bus,0,0,32,27,65,4,color,'','#bbbbab')
   box(bus,0,0,36,18,44,2,'#857865')
   for(const x of [-9,9])box(bus,x,32,12,4,1,3,'#ffeaaa')
  }
 }else if(index===4){
  box(base,0,0,4,255,142,2,'#4c8992','','repeating-linear-gradient(165deg,#386675,#76a5a8 5px,#426c70 9px)')
  for(let i=-4;i<=4;i++){
   const pier=group(i*29,0)
   box(pier,0,0,6,8,53,34,'#9b9180')
   box(pier,0,0,40,29,37,6,'#afa492','','#635d54')
   if(i<4)box(pier,14,4,9,21,6,28,'#465154')
   for(const y of [-17,17]){
    box(pier,0,y,46,3,3,9,cream)
    box(pier,0,y,55,30,2,2,cream)
   }
  }
 }else{
  const hospital=index===5,school=index===0
  const height=hospital?144:school?48:76
  const paint=school?white:cream
  const trim=hospital||school?blue:'#bf8538'
  const building=group(0,-23)
  box(building,0,0,4,224,58,height,paint,'windows')
  box(building,0,0,height+4,228,61,4,trim,'','#bcb49c')
  if(hospital){
   for(let x=-56;x<=56;x+=28)box(building,x,30,7,6,3,height-5,blue)
  }else if(school){
   box(building,0,30,27,226,3,4,blue)
   box(building,0,31,41,107,3,12,white,'বীরভূম জিলা স্কুল')
  }else{
   for(const x of [-53,53]){
    const tower=group(x,6)
    box(tower,0,0,4,28,32,99,'#e1b964','windows')
    box(tower,0,0,103,31,35,4,trim)
   }
   box(building,0,30,4,65,3,69,'#346478','windows')
   box(building,0,34,65,64,3,15,cream,'B I E T')
  }
  const porch=group(0,26)
  for(const x of [-30,30])box(porch,x,12,4,4,4,21,paint)
  box(porch,0,0,25,76,37,4,trim)
  box(porch,0,0,4,40,27,3,'#c1b7a2')
 }
 return {cogs,towers}
}
// Reuse the visible Leaflet tiles without requesting another map.
function terrain(){
 const rect=map.getContainer().getBoundingClientRect()
 canvas.width=rect.width;canvas.height=rect.height
 ctx.fillStyle='#ad9467';ctx.fillRect(0,0,canvas.width,canvas.height)
 map.getContainer().querySelectorAll('.leaflet-tile-loaded').forEach(tile=>{
  const box=tile.getBoundingClientRect()
  ctx.drawImage(tile,box.x-rect.x,box.y-rect.y,box.width+1,box.height+1)
 })
}
baseTiles.on('tileload',()=>{if(film.open)terrain()})
const trail=document.querySelector('#trail')
const road=document.querySelector('#road')
const rider=document.querySelector('#rider')
const arrival=document.querySelector('#arrival')
const guide=road.firstElementChild
// Round road junctions and sample the same curve for the camera and marker.
function prepareRoad(index,from,to){
 const center=map.getSize().divideBy(2)
 const points=[from,...roads[index===6?5:index].map(ll=>map.latLngToContainerPoint(ll).subtract(center)),to]
 const pts=L.LineUtil.simplify(points,1).map(pt=>pt.multiplyBy(5))
 const pair=pt=>pt.x+' '+pt.y
 let d='M'+pair(pts[0])
 for(let i=1;i<pts.length-1;i++){
  d+=' Q'+pair(pts[i])+' '+pair(pts[i].add(pts[i+1]).divideBy(2))
 }
 d+=' L'+pair(pts.at(-1))
 for(const path of road.children)path.setAttribute('d',d)
 return guide.getTotalLength()
}
function followRoad(length,t,zoom,to,now){
 const sample=u=>{
  const p=guide.getPointAtLength(length*Math.min(1,Math.max(0,u)))
  return L.point(p.x/5,p.y/5)
 }
 const pos=sample(t)
 const ahead=sample(t+.045),behind=sample(t-.045)
 const vector=ahead.subtract(behind)
 const heading=Math.atan2(vector.y,vector.x)*180/Math.PI
 const offset=sample(t+.045*Math.sin(t*Math.PI))
 const local=p=>p.subtract(offset).multiplyBy(zoom)
 const move=p=>'translate('+p.x+' '+p.y+')'
 road.setAttribute('transform',move(local(L.point(0,0)))+' scale('+zoom/5+')')
 for(const path of road.querySelectorAll('[pathLength]'))path.setAttribute('stroke-dasharray',t+' 1')
 arrival.setAttribute('transform',move(local(to))+' rotate('+now*.032+')')
 rider.setAttribute('transform',move(local(pos))+' rotate('+heading+')')
 rider.firstElementChild.setAttribute('r',44+7*Math.sin(now*.009))
 const turn=sample(t+.12).add(sample(t-.12)).subtract(pos.multiplyBy(2))
 const bank=14*Math.tanh((turn.x*vector.y-turn.y*vector.x)/(8*Math.max(1,vector.distanceTo(L.point(0,0)))))
 return {offset,bank}
}
const geo=document.querySelector('#atlas'),cinema=document.querySelector('#districtFilm')
const scriptLabel=document.querySelector('#bengali'),seals=document.querySelector('#seals')
const stages=[
 [0,'The World','পৃথিবী',[24,42],1],
 [1.5,'Asia','এশিয়া',[32,93],3],
 [3.8,'India','ভারত',[22,79],5],
 [6.4,'West Bengal','পশ্চিমবঙ্গ',[24.4,87.95],7],
 [9,'Birbhum','বীরভূম',[24.05,87.55],9],
 [11.4,'Siuri','সিউড়ি',[23.9081,87.5277],13]
]
let atlas,geoStep=-1,renderDistrict,mode
const badges=towns.map(([name])=>{
 const tag=document.createElement('span')
 tag.textContent=name;seals.append(tag)
 return tag
})
function setMode(next){
 if(mode===next)return
 mode=next
 cinema.style.visibility=cinema.style.opacity=""
 film.dataset.mode=mode
 film.classList.remove('winter')
 seals.style.opacity=0
 caption.style.opacity=scriptLabel.style.opacity=1
}
function title(name,sub,bn){
 if(caption.lastElementChild.textContent!==name)caption.lastElementChild.textContent=name
 if(caption.firstElementChild.textContent!==sub)caption.firstElementChild.textContent=sub
 if(scriptLabel.textContent!==bn)scriptLabel.textContent=bn
}
function initAtlas(){
 atlas=L.map(geo,{attributionControl:false,zoomControl:false,dragging:false,keyboard:false,
  touchZoom:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,zoomSnap:0})
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:16,keepBuffer:1}).addTo(atlas)
 L.circleMarker([23.9081,87.5277],{radius:6,color:'#ffde79',weight:3,fillColor:'#952412',fillOpacity:1}).addTo(atlas)
}
function districtScene(t){
 if(t<14){
  setMode('geo')
  if(!atlas)initAtlas()
  if(renderDistrict&&t<4){
   cinema.style.visibility='visible'
   cinema.style.opacity=Math.min(1,(4-t)*1.8)
   renderDistrict(t-4)
  }else{
   cinema.style.visibility=''
   cinema.style.opacity=''
  }
  const k=stages.findLastIndex(step=>step[0]<=t)
  if(geoStep!==k){
   geoStep=k
   const [,name,bn,ll,z]=stages[k]
   const level=z-(innerWidth<550&&k>0?.6:0)
   if(!k){
    atlas.invalidateSize()
    atlas.setView(ll,level,{animate:false})
   }else atlas.flyTo(ll,level,{duration:2.14,easeLinearity:.5})
   title(name,k===5?'The district capital':'Journey to Siuri',bn)
  }
  return
 }
 const local=t-38.5
 if(!renderDistrict){
  setMode('geo')
  const k=[0,6,12,18,24,36,48,54].findLastIndex(x=>x<=local)
  if(geoStep!==k+10){
   geoStep=k+10
   const [name,bn,lat,lon,sub]=towns[k%7]
   atlas.flyTo(k===7?[24.06,87.56]:[lat,lon],k===7?9:14,{duration:2.6})
   title(k===7?'Birbhum':name,k===7?'Land of red soil':sub,k===7?'বীরভূম':bn)
  }
  if(local>58)title('Winter is Coming','Birbhum','বীরভূম')
  film.classList.toggle('winter',local>56)
  return
 }
 setMode('district')
 const {index,finale,elapsed,labels}=renderDistrict(local)
 const [name,bn,,,sub]=towns[index]
 if(!finale)title(name,sub,bn)
 else{
  title(elapsed<4.6?'Birbhum':'Winter is Coming',elapsed<4.6?'Land of red soil':'Birbhum','বীরভূম')
  seals.style.opacity=Math.max(0,Math.min(1,elapsed-3.15))
  labels.forEach(({x,y},i)=>{
   const tag=badges[i]
   tag.style.left=(x+1)*50+'%'
   tag.style.top=(1-y)*50+'%'
  })
 }
 film.classList.toggle('winter',finale&&elapsed>3)
}
cinema.addEventListener('webglcontextlost',()=>{renderDistrict=null;geoStep=-1})
import('./district.js').then(({makeDistrict})=>{
 renderDistrict=makeDistrict(cinema)
}).catch(err=>console.warn('Using geographic tour',err))

let frame
function play(){
 overview(false)
 film.show()
 terrain()
 const start=performance.now()
 let lastTime=-1
 geoStep=-1
 if(!score.paused&&score.currentTime>1)score.currentTime=0
 let previous=-1,model,routeKey,length
 function render(now){
  const seconds=Math.max(0,now-start)/1000%100.44
  if(seconds<lastTime){previous=-1;geoStep=-1}
  lastTime=seconds
  if(seconds<14||seconds>=38.5){
   districtScene(seconds)
   frame=requestAnimationFrame(render)
   return
  }
  setMode('city')
  const time=(seconds-14)/4.25,index=Math.floor(time),p=time-index
  scriptLabel.textContent=['সিউড়ি রেলওয়ে স্টেশন','সিউড়ি বাসস্ট্যান্ড','বীরভূম জিলা স্কুল','সিউড়ি সদর হাসপাতাল','বীরভূম ইনস্টিটিউট অফ ইঞ্জিনিয়ারিং অ্যান্ড টেকনোলজি','তিলপাড়া ব্যারেজ'][index]
  const last=index===shots.length-1
  if(previous!==index){
   previous=index
   const [title,sub,,,id]=shots[index]
   caption.firstElementChild.textContent=sub
   caption.lastElementChild.textContent=title
   film.classList.toggle('winter',last)
   if(!last)model=build(id)
  }
  const point=shot=>map.latLngToContainerPoint([shot[2],shot[3]]).subtract(map.getSize().divideBy(2))
  const from=point(shots[index]),to=point(shots[(index+1)%shots.length])
  const u=Math.max(0,(p-.46)/.54),travel=u*u*(3-2*u)
  const moving=from.distanceTo(to)>0&&u>0
  const lift=moving?Math.sin(Math.PI*travel):0
  const zoom=5-1.15*lift
  let offset=from,bank=0
  scriptLabel.style.opacity=moving?0:1
  trail.style.opacity=moving?Math.min(1,u*9,(1-u)*9):0
  if(moving){
   const key=[index,from.x,from.y,to.x,to.y].join(',')
   if(routeKey!==key){
    length=prepareRoad(index,from,to)
    routeKey=key
   }
   const view=followRoad(length,travel,zoom,to,now)
   offset=view.offset
   bank=view.bank*lift
  }
  if(moving&&u>.25){
   caption.firstElementChild.textContent=last?'Returning to':'Next stop'
   caption.lastElementChild.textContent=shots[(index+1)%shots.length][0]
  }
  canvas.style.transform='scale('+zoom+') translate('+(-offset.x)+'px,'+(-offset.y)+'px)'
  const size=Math.min(innerWidth/435,innerHeight/535,1.48)*(1-.26*lift)
  const angle=time*2*Math.PI/shots.length
  world.style.transform='translateY(4vh) rotateX('+(53+7*Math.cos(angle*3)-21*lift)+'deg) rotateZ('+(27*Math.sin(angle*2)+bank)+'deg) scale3d('+Array(3).fill(size).join(',')+')'
  machine.style.transform='translate('+(-zoom*(offset.x-from.x))+'px,'+(-zoom*(offset.y-from.y))+'px) scale('+Math.max(.001,1-3*travel)+')'
  model.towers.forEach(({el,x,y},i)=>{
   const progress=last?1:Math.max(0,Math.min(1,(p-.018*i)*3.4))
   el.style.transform='translate3d('+x+'px,'+y+'px,4px) scaleZ('+(.01+.99*(1-(1-progress)**3))+')'
  })
  model.cogs.forEach((el,i)=>el.style.rotate=(time*(i?-165:60))+'deg')
  caption.style.opacity=Math.min(1,p*6,(1-p)*7,moving?Math.abs(u-.25)*8:1)
  frame=requestAnimationFrame(render)
 }
 render(start)

}
film.onclose=()=>{cancelAnimationFrame(frame);atlas?.stop()}
document.addEventListener("keydown",e=>{if(e.key==="Escape")film.close()})
document.querySelector('#skip').onclick=()=>film.close()
document.querySelector('#replay').onclick=play
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
