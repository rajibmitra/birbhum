const film=document.querySelector('#film'), world=document.querySelector('#world')
const machine=document.querySelector('#machine'),caption=document.querySelector('#caption')
const canvas=film.querySelector('canvas'), ctx=canvas.getContext('2d')
const shots=[
 ['Birbhum','West Bengal',23.916,87.525,0],
 ['BIET','Northern Siuri',23.936559,87.527105,1],
 ['Birbhum Zilla School','Siuri',23.9095,87.5294,2],
 ['Siuri','Heart of Birbhum',23.9081,87.5277,3]
]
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
 if(index===1||index===2){
  for(let i=-2;i<=2;i++) tower(i*46,0,46, i===0?96:index===1?69:44,i===0)
  for(const x of [-92,92])tower(x,46,46,index===1?57:38,false)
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
  const time=Math.max(0,now-start)/3600,index=Math.floor(time),p=time-index
  if(index>=shots.length){film.close();return}
  if(previous!==index){
   previous=index
   const [title,sub,lat,lon]=shots[index]
   caption.firstElementChild.textContent=sub
   caption.lastElementChild.textContent=title
   const point=map.latLngToContainerPoint([lat,lon]).subtract(map.getSize().divideBy(2))
   canvas.style.transform='scale(4) translate('+(-point.x)+'px,'+(-point.y)+'px)'
   model=build(index)
  }
  const size=Math.min(innerWidth/410,innerHeight/510,1.55)
  world.style.transform='translateY(4vh) rotateX('+(index===0?32+p*28:60-p*12)+'deg) rotateZ('+(-34+index*12+p*38)+'deg) scale3d('+Array(3).fill(size*(.84+.25*p)).join(',')+')'
  model.towers.forEach(({el,x,y},i)=>{
   const progress=Math.max(0,Math.min(1,(p-.025*i)*2.25))
   el.style.transform='translate3d('+x+'px,'+y+'px,4px) scaleZ('+(.01+.99*(1-(1-progress)**3))+')'
  })
  model.cogs.forEach((el,i)=>el.style.rotate=(p*(i?-165:60))+'deg')
  document.querySelector('#stage').style.opacity=Math.min(1,p*8,(1-p)*8)
  caption.style.opacity=Math.min(1,p*6,(1-p)*6)
  frame=requestAnimationFrame(render)
 }
 render(start)

}
film.onclose=()=>cancelAnimationFrame(frame)
document.addEventListener("keydown",e=>{if(e.key==="Escape")film.close()})
document.querySelector('#skip').onclick=()=>film.close()
document.querySelector('#replay').onclick=play
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
