const score=document.querySelector('#score')
const soundControls=document.querySelectorAll('#music,#sound')
function syncSound(){
 for(const control of soundControls){
  control.style.display=score.paused?'none':'flex'
  control.textContent=score.muted?'♫ Unmute':'♫ Mute'
 }
}
for(const control of soundControls){
 control.onclick=()=>{score.muted=!score.muted}
}
for(const event of ['playing','pause','volumechange'])score.addEventListener(event,syncSound)

function requestSound(){
 if(score.paused&&!score.muted)score.play().catch(syncSound)
}
score.currentTime=0
score.muted=false
requestSound()
// A trusted gesture can unlock audio when the initial request is blocked.
for(const type of ['click','keydown','touchend']){
 document.addEventListener(type,requestSound,{capture:true,passive:true})
}
