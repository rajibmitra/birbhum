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
 const cogs=[[0,0,300],[-150,80,110],[140,-85,95]].map(([x,y,d])=>{
  const el=part(machine,'cog',d,d,'translate3d('+x+'px,'+y+'px,1px)')
  return el
 })
 const towers=[]
 function tower(x,y,w,h,steep){
  const el=part(machine,'tower',0,0,'')
  towers.push({el,x,y})
  const pitch=steep?65:26
  const rise=w/2*Math.tan(pitch*Math.PI/180)
  for(let i=0;i<4;i++){
   const rot='rotateZ('+90*i+'deg) '
   const wall=part(el,'face',w,h,rot+'translate3d(0,'+(-w/2)+'px,'+h/2+'px) rotateX(90deg)')
   const roof=part(el,'roof',w+5,Math.hypot(w/2,rise)+2,rot+'translate3d(0,'+(-w/4)+'px,'+(h+rise/2)+'px) rotateX('+pitch+'deg)')
   roof.style.clipPath='polygon(0 0,100% 0,50% 100%)'
   wall.style.filter=roof.style.filter='brightness('+[.6,.78,1.15,.92][i]+')'
  }
 }
 if(index===4){
  for(let x=-120;x<=120;x+=30)tower(x,0,28,x%60===0?51:24,false)
 }else if(index===7||index===6){
  for(let x=-90;x<=90;x+=45)tower(x,0,45,x===0?(index===7?101:66):34,x===0)
  for(let x=-75;x<=75;x+=30)tower(x,46,28,18,false)
 }else if(index===3||index===0){
  for(let i=-2;i<=2;i++) tower(i*46,0,46, i===0?96:index===3?69:44,i===0)
  for(const x of [-92,92])tower(x,46,46,index===3?57:38,false)
 }else{
  tower(0,0,70,135,true)
  for(let i=0;i<8;i++)tower(82*Math.cos(i*Math.PI/4),82*Math.sin(i*Math.PI/4),38,i%2?92:54,i%2)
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
let frame
function play(){
 overview(false)
 film.show()
 terrain()
 const start=performance.now()
 let previous=-1,model
 function render(now){
  const time=Math.max(0,now-start)/5300%shots.length,index=Math.floor(time),p=time-index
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
  const u=Math.max(0,(p-.55)/.45),travel=u*u*(3-2*u)
  const offset=from.add(to.subtract(from).multiplyBy(travel))
  const lift=Math.sin(Math.PI*travel)
  canvas.style.transform='scale('+(5-2*lift)+') translate('+(-offset.x)+'px,'+(-offset.y)+'px)'
  const size=Math.min(innerWidth/435,innerHeight/535,1.48)*(1-.26*lift)
  const angle=time*2*Math.PI/shots.length
  world.style.transform='translateY(4vh) rotateX('+(53+7*Math.cos(angle*3)-21*lift)+'deg) rotateZ('+(27*Math.sin(angle*2))+'deg) scale3d('+Array(3).fill(size).join(',')+')'
  machine.style.transform='translate('+(-5*(offset.x-from.x))+'px,'+(-5*(offset.y-from.y))+'px) scale('+Math.max(.001,1-travel)+')'
  model.towers.forEach(({el,x,y},i)=>{
   const progress=last?1:Math.max(0,Math.min(1,(p-.018*i)*3.4))
   el.style.transform='translate3d('+x+'px,'+y+'px,4px) scaleZ('+(.01+.99*(1-(1-progress)**3))+')'
  })
  model.cogs.forEach((el,i)=>el.style.rotate=(time*(i?-165:60))+'deg')
  caption.style.opacity=Math.min(1,p*6,(1-p)*5)
  frame=requestAnimationFrame(render)
 }
 render(start)

}
film.onclose=()=>cancelAnimationFrame(frame)
document.addEventListener("keydown",e=>{if(e.key==="Escape")film.close()})
document.querySelector('#skip').onclick=()=>film.close()
document.querySelector('#replay').onclick=play
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
