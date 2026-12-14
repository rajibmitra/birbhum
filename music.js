const music=document.querySelector('#music')
const sound=document.querySelector('#sound')
const dock=document.querySelector('#dock')
const playlist='OLAK5uy_lmhK3kMNH9tpyK2DNhQPYBFC8NqKDEnJI'
let player,ready=false,playing=false
function updateMusic(active){
 playing=active
 music.setAttribute('aria-pressed',active)
 music.querySelector('i').textContent=active?'On':'Off'
 sound.textContent=active?'Ⅱ Pause':'♫ Play'
}
function startMusic(){
 dock.hidden=false
 if(!ready)return
 player.unMute()
 player.playVideo()
}
function pauseMusic(){
 if(ready)player.pauseVideo()
 updateMusic(false)
}
music.onclick=sound.onclick=()=>playing?pauseMusic():startMusic()
document.querySelector('#hide').onclick=()=>{
 pauseMusic()
 dock.hidden=true
}
window.onYouTubeIframeAPIReady=()=>{
 player=new YT.Player('player',{
  width:252,height:200,
  playerVars:{listType:'playlist',list:playlist,playsinline:1,origin:location.origin,controls:1},
  events:{
   onReady(){
    ready=true
    if(!dock.hidden)startMusic()
   },
   onStateChange(e){
    if(dock.hidden&&e.data===1){pauseMusic();return}
    if([0,1,2,5].includes(e.data))updateMusic(e.data===1)
   },
   onAutoplayBlocked(){updateMusic(false)},
   onError(){updateMusic(false);sound.textContent='Retry'}
  }
 })
}
const api=document.createElement('script')
api.src='https://www.youtube.com/iframe_api'
document.head.append(api)
