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
 for(const offset of [0,1.2,1.8]){
  const drum=audio.createOscillator(), gain=audio.createGain(), hit=t+offset
  drum.frequency.setValueAtTime(128,hit)
  drum.frequency.exponentialRampToValueAtTime(43,hit+.19)
  gain.gain.setValueAtTime(offset===0?.32:.16,hit)
  gain.gain.exponentialRampToValueAtTime(.0001,hit+.75)
  drum.connect(gain).connect(audio.destination)
  drum.start(hit);drum.stop(hit+.76)
 }
 for(const detune of [-.06,.06])note(bass+12+detune,t,2.7,.032,'sawtooth')
 note(bass,t,3.8,.18,'triangle')
 note(bass+7,t,3,.07,'triangle')
 ;[12,19,24,19,12,7].forEach((n,i)=>note(bass+n,t+i*.4,1.2,.055,'sine'))
 note([65,62,60,64,69,67,65,64][(bar-1)%8],t,3,.04,'triangle')
}
const sound=document.querySelector('#sound')
function syncAudio(){
 const on=audio.state==='running'
 if(on&&!loop){score();loop=setInterval(score,2400)}
 if(!on){clearInterval(loop);loop=null}
 music.setAttribute('aria-pressed',on)
 music.querySelector('i').textContent=on?'On':'Off'
 sound.textContent=on?'♫ Mute':'♫ Enable sound'
}
function startMusic(){
 if(!audio){
  audio=new AudioContext()
  audio.onstatechange=syncAudio
 }
 audio.resume().then(syncAudio)
}
music.onclick=sound.onclick=()=>{
 if(audio?.state==='running')audio.suspend()
 else startMusic()
}
startMusic()
