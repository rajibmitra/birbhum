const map=L.map('map',{zoomControl:false,maxZoom:19,minZoom:7})
L.control.zoom({position:'bottomright'}).addTo(map)
const baseTiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',maxZoom:19}).addTo(map)
const places=[
['Birbhum Zilla School',23.9095,87.5294,'♜','Zilla School'],
['Suri Sree Sree Ramkrishna Vidyapith',null,null,'✧','Malipara, Suri'],
['Suri R.T. Girls’ High School',null,null,'✧','Suri, Birbhum'],
['BIET Engineering College',23.936559,87.527105,'♛','BIET','Birbhum Institute of Engineering & Technology'],
['Tilpara Barrage',23.94238,87.52293,'≋','Tilpara Barrage','On the Mayurakshi River'],
['Suri Sadar Hospital',23.91594,87.51682,'✚','Sadar Hospital'],
['Suri Bus Stand',23.9039,87.52867,'⚑','Bus Stand'],
['Siuri Railway Station',23.89036,87.53135,'♖','Railway Station']]
const city=document.querySelector('#city'),district=document.querySelector('#district')
function overview(wide){
 map.closePopup()
 city.setAttribute('aria-pressed',!wide)
 district.setAttribute('aria-pressed',wide)
 map.fitBounds(wide?[[23.52,87.08],[24.6,88.03]]:[[23.89,87.51],[23.943,87.54]],{padding:[30,40],animate:false})
}
city.onclick=()=>overview(false)
district.onclick=()=>overview(true)
overview(false)
const layer=L.layerGroup()
const capital=L.marker([23.9081,87.5277],{icon:icon('♛','Siuri',false)}).on('click',city.onclick)
function icon(sign,title,left){
 return L.divIcon({className:'',iconSize:[34,34],html:'<div class="pin">'+sign+'</div><div class="tag '+(left?'left':'')+'">'+title+'</div>'})
}
places.forEach(([name,lat,lon,sign,title,detail],index)=>{
 const button=document.createElement('button')
 button.innerHTML='<em>'+sign+'</em>'+name
 document.querySelector('section').append(button)
 const point=lat?[lat,lon]:[23.9081,87.5277]
 const popup=L.popup({offset:[0,-17],maxWidth:220}).setLatLng(point).setContent('<strong>'+name+'</strong><br>'+(lat?(detail||'Siuri, Birbhum'):title+' · City centre shown. Campus location unverified.')+'<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lat?point.join(','):name+', '+title+', West Bengal')+'">'+(lat?'Directions':'Find school on Google Maps')+' ↗</a>')
 function show(){map.setView(point,lat?16:14,{animate:false});popup.openOn(map)}
 if(lat)L.marker(point,{title:name,icon:icon(sign,title,[4,5,6].includes(index))}).on('click',show).addTo(layer)
 button.onclick=show
})
function refresh(){
 const local=map.getZoom()>=13
 map.removeLayer(local?capital:layer)
 map.addLayer(local?layer:capital)
}
map.on('zoomend',refresh)
refresh()
towns.slice(1).forEach(([name,bengali,lat,lon,detail],i)=>{
 const marker=L.marker([lat,lon],{title:name,icon:icon('✧',name,i===0||i===4||i===5)})
 marker.bindPopup('<strong>'+name+' · '+bengali+'</strong><br>'+detail)
 marker.addTo(map)
})
