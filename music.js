const track='https://music.youtube.com/playlist?list=OLAK5uy_lmhK3kMNH9tpyK2DNhQPYBFC8NqKDEnJI'
for(const control of document.querySelectorAll('#sound,#music')){
 control.removeAttribute('aria-pressed')
 control.title='Game of Thrones (Main Theme) · Vasaria Project on YouTube Music'
 control.onclick=()=>window.open(track,'_blank','noopener,noreferrer')
}
