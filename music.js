const music=document.querySelector('#music')
let audio,loop,bar=0
function score(){
 const bass=[38,34,41,36,38,31,34,33][bar++%8]
 function note(key,time,length,volume,type){
  const o=audio.createOscillator(),g=audio.createGain()
  o.type=type
  o.frequency.value=440*2**((key-69)/12)
  g.gain.setValueAtTime(0,time)
  g.gain.linearRampToValueAtTime(volume,time+length*.15)
  g.gain.exponentialRampToValueAtTime(.0001,time+length)
  o.connect(g).connect(audio.destination)
  o.start(time);o.stop(time+length)
 }
 const t=audio.currentTime
 note(bass,t,3.8,.18,'triangle')
 note(bass+7,t,3,.07,'triangle')
 ;[12,19,24,19,12,7].forEach((n,i)=>note(bass+n,t+i*.4,1.2,.055,'sine'))
 note([65,62,60,64,69,67,65,64][(bar-1)%8],t,3,.04,'triangle')
}
music.onclick=async()=>{
 if(!audio)audio=new AudioContext()
 if(loop){clearInterval(loop);loop=null;await audio.suspend()}
 else{await audio.resume();score();loop=setInterval(score,2400)}
 music.setAttribute('aria-pressed',!!loop)
 music.querySelector('i').textContent=loop?'On':'Off'
}
