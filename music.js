const score=document.querySelector('#score')
const music=document.querySelector('#music')
const sound=document.querySelector('#sound')

function syncMusic(){
 const active=!score.paused&&!score.error
 for(const button of [music,sound]){
  button.setAttribute('aria-pressed',String(active))
  button.title=active?'Pause music':'Play music'
 }
 music.querySelector('i').textContent=active?'On':'Off'
 sound.textContent=active?'♫ Pause music':'♫ Play music'
 if(score.error){
  sound.textContent='♫ Retry music'
  music.querySelector('i').textContent='Retry'
 }
}

async function playMusic(){
 if(score.error)score.load()
 try{
  await score.play()
 }catch{
  // First-time visitors may need to start audio with a tap.
  syncMusic()
 }
}

for(const event of ['playing','pause','error'])score.addEventListener(event,syncMusic)
music.onclick=sound.onclick=()=>{
 if(score.paused||score.error)playMusic()
 else score.pause()
}
syncMusic()
playMusic()
