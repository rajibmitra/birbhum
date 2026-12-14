const score=document.querySelector('#score')
const hint=document.querySelector('#audioHint')
const soundControls=document.querySelectorAll('#music,#sound')
function syncSound(){
 if(!score.paused)hint.hidden=true
 for(const control of soundControls){
  control.style.display=score.paused?'none':'flex'
  control.textContent=score.muted?'♫ Unmute':'♫ Mute'
 }
}
for(const control of soundControls){
 control.onclick=()=>{score.muted=!score.muted}
}
for(const event of ['playing','pause','volumechange'])score.addEventListener(event,syncSound)

function showHint(){
 if(!score.paused&&!score.error)return
 hint.textContent=score.error?'Audio unavailable · Tap to retry':'♫ Tap anywhere for sound'
 hint.hidden=false
}
score.addEventListener('error',showHint)
function requestSound(){
 if(score.error)score.load()
 if(score.paused&&!score.muted)score.play().catch(showHint)
}
score.currentTime=0
score.muted=false
requestSound()
for(const type of ['pointerup','click','keydown','touchend']){
 document.addEventListener(type,requestSound,{capture:true,passive:true})
}
// Some mobile browsers leave play() pending while waiting for interaction.
setTimeout(showHint,1200)
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&score.paused&&!score.muted)requestSound()
})
