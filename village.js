const $=id=>document.getElementById(id)
const town=$('town'),world=$('world')
const names=['새싹','단풍','오후','초코','라떼','달빛','모모','호두','소라','복숭아']
const starts=[[.5,.805],[.16,.69],[.36,.55],[.8,.77],[.64,.57],[.26,.81],[.69,.73],[.345,.68],[.565,.497],[.89,.67]]
let look=0, savedBody
try{
  const saved=JSON.parse(localStorage.getItem('village-profile'))
  if(saved && Number.isInteger(saved.look) && looks[saved.look] && typeof saved.name==='string'){
    names[0]=saved.name
    look=saved.look
    if(Number.isInteger(saved.body) && bodies[saved.body])savedBody=saved.body
  }
}catch{}
function canvas(){
  const c=document.createElement('canvas')
  c.width=c.height=40
  return c
}
const actors=starts.map(([x,y],id)=>{
  const el=document.createElement('button'),tag=document.createElement('span'),art=canvas()
  el.className='actor'+(id?'':' me')
  tag.textContent=names[id]
  el.append(art,tag)
  town.append(el)
  const skin=id===0?look:id===look?0:id
  const body=id===0 && savedBody!==undefined?savedBody:bodies.indexOf(looks[skin][1])
  return {id,x,y,el,tag,art,body,rest:performance.now()+Math.random()*3500,skin}
})
const me=actors[0]
let W,H,drag
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
function resize(){
  W=town.clientWidth
  H=town.clientHeight
  for(const a of actors){
    Object.assign(a,floor(a.x,a.y))
    a.target=null
  }
  world.scrollLeft=me.x*W-world.clientWidth/2
}
new ResizeObserver(resize).observe(town)
resize()
function floor(x,y){
  x=clamp(x,.048,.952)
  const min=x<.18?.63:x<.3?.57:x<.64?.487:x<.78?.59:.66
  y=clamp(y,min,Math.max(.69,Math.min(.86,1-114/H)))
  if(Math.abs(x-.5)<.085 && y>.55 && y<.72){
    if(Math.abs(x-.5)>.055)x=x<.5?.41:.59
    else y=y<.63||H<410?.54:.72
  }
  return {x,y}
}
function position(a){
  a.el.style.left=a.x*100+'%'
  a.el.style.top=a.y*100+'%'
  a.el.style.zIndex=drag?.a===a?200:a.bubble?150:Math.round(a.y*100)
}
function centerMe(){
  if(me.x*W-world.scrollLeft<105 || me.x*W-world.scrollLeft>world.clientWidth-105)
    world.scrollLeft=me.x*W-world.clientWidth/2
}
function speak(a,msg,record=false){
  clearTimeout(a.timer)
  a.bubble?.remove()
  const b=document.createElement('em')
  b.textContent=msg
  a.bubble=b
  a.el.append(b)
  a.rest=performance.now()+Math.min(9500,3200+msg.length*125)
  a.target=null
  const middle=a.x*W-world.scrollLeft
  const margin=b.offsetWidth/2+10
  const shift=clamp(middle,margin,world.clientWidth-margin)-middle
  if(middle>=0 && middle<=world.clientWidth){
    b.style.marginLeft=shift+'px'
    b.style.setProperty('--tail','calc(50% - '+shift+'px)')
  }
  a.timer=setTimeout(()=>{b.remove();a.bubble=null},a.rest-performance.now())
  if(record){
    const row=document.createElement('div'),name=document.createElement('b')
    name.textContent=a.tag.textContent
    row.append(name,msg)
    const log=$('log')
    log.append(row)
    if(log.children.length>60)log.firstChild.remove()
    log.scrollTop=log.scrollHeight
  }
}
function wander(a,now,dt){
  if(a.rest>now || drag?.a===a)return
  if(!a.target){
    const angle=Math.random()*Math.PI*2
    a.target=floor(a.x+Math.cos(angle)*.135,a.y+Math.sin(angle)*.14)
  }
  const dx=(a.target.x-a.x)*W,dy=(a.target.y-a.y)*H
  const distance=Math.hypot(dx,dy)
  const t=Math.min(1,dt*H*.058/(distance||1))
  const next=floor(a.x+dx*t/W,a.y+dy*t/H)
  const blocked=actors.some(other=>{
    if(other===a)return false
    const dist=p=>Math.hypot((p.x-other.x)*W,(p.y-other.y)*H)
    return dist(next)<H*.105 && dist(next)<dist(a)
  })
  const travel=Math.hypot((next.x-a.x)*W,(next.y-a.y)*H)
  if(blocked || distance<2 || travel<.01 || travel>dt*H*.06+1){
    a.target=null
    a.rest=now+900+Math.random()*3200
    return
  }
  a.flip=dx<0
  Object.assign(a,next)
}
let last=0
function update(now){
  const dt=Math.min(.05,(now-last)/1000)
  last=now
  for(const a of actors){
    wander(a,now,dt)
    position(a)
    const held=drag?.a===a && drag.moved
    const tick=now+a.id*673
    const step=held||a.target?[1,0,-1,0][Math.floor(tick/125)%4]:0
    const blink=tick%3900<155
    const phase=Math.floor(tick/280)%4
    const frame=[a.skin,a.body,step,held,a.flip,blink,phase].join()
    if(a.frame!==frame){
      sprite(a.art,a.skin,step,held,a.flip,blink,phase,a.body)
      a.el.title=bodyNames[a.body]+' · '+looks[a.skin][0]
      a.frame=frame
    }
  }
  requestAnimationFrame(update)
}
requestAnimationFrame(update)
for(const a of actors){
  const el=a.el
  el.onpointerdown=e=>{
    if(drag||e.button!==0)return
    el.setPointerCapture(e.pointerId)
    el.classList.remove('landed')
    drag={a,id:e.pointerId,x:e.clientX,y:e.clientY,startX:a.x,startY:a.y}
    a.target=null
  }
  el.onpointermove=e=>{
    if(drag?.id!==e.pointerId || drag.a!==a)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved && Math.hypot(dx,dy)<5)return
    drag.moved=true
    el.classList.add('held')
    a.x=clamp(drag.startX+dx/W,.03,.97)
    a.y=clamp(drag.startY+dy/H,.15,.94)
  }
  el.onlostpointercapture=e=>{
    if(drag?.id!==e.pointerId || drag.a!==a)return
    if(drag.moved){
      Object.assign(a,floor(a.x,a.y))
      el.classList.remove('held')
      el.classList.add('landed')
      if(!a.bubble)speak(a,'?!')
      a.rest=performance.now()+4200
    }else speak(a,'안녕! 👋')
    drag=null
  }
  el.onclick=e=>{if(e.detail===0)speak(a,'안녕! 👋')}
}
$('chat').onsubmit=e=>{
  e.preventDefault()
  const msg=$('message').value.trim()
  if(!msg)return
  $('history').hidden=true
  $('toggle').setAttribute('aria-expanded','false')
  centerMe()
  speak(me,msg,true)
  $('message').value=''
}
$('toggle').onclick=$('closeLog').onclick=()=>{
  const panel=$('history')
  panel.hidden=!panel.hidden
  $('toggle').setAttribute('aria-expanded',String(!panel.hidden))
  $('log').scrollTop=$('log').scrollHeight
}
let selected,chosenBody
const portrait=$('edit').querySelector('canvas')
const drawIcon=(icon,job,body)=>sprite(icon,job,0,false,false,false,0,body)
drawIcon(portrait,look,me.body)

function choice(group,label,click){
  const btn=document.createElement('button')
  btn.type='button'
  btn.append(canvas(),label)
  btn.onclick=click
  $(group).append(btn)
  return btn
}
const bodyButtons=bodyNames.map((label,i)=>choice('bodies',label,()=>{
  chosenBody=i
  refreshChoices()
}))
const jobButtons=looks.map(([label],i)=>choice('choices',label,()=>{
  selected=i
  refreshChoices()
}))
for(const [key,label] of Object.entries(families)){
  $('family').add(new Option(label+' 계열',key))
}
function refreshChoices(){
  const [job,,group,num]=looks[selected]
  $('official').href='https://mabinogimobile.nexon.com/Info/Class?'+group+'='+num
  $('official').textContent=job+' 공식 소개 ↗'
  bodyButtons.forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',String(i===chosenBody))
    drawIcon(btn.firstChild,selected,i)
  })
  jobButtons.forEach((btn,i)=>{
    btn.hidden=!!$('family').value && looks[i][2]!==$('family').value
    btn.setAttribute('aria-pressed',String(i===selected))
    if(!btn.hidden)drawIcon(btn.firstChild,i,chosenBody)
  })
}
$('family').onchange=()=>{
  const group=$('family').value
  if(group && looks[selected][2]!==group)selected=looks.findIndex(row=>row[2]===group)
  refreshChoices()
  $('choices').scrollTop=0
}
$('edit').onclick=()=>{
  $('nick').value=me.tag.textContent
  selected=me.skin
  chosenBody=me.body
  $('family').value=''
  refreshChoices()
  $('profile').showModal()
  jobButtons[selected].scrollIntoView({block:'nearest'})
}
$('custom').onsubmit=e=>{
  e.preventDefault()
  const name=$('nick').value.trim()
  if(!name)return
  const other=actors.find(a=>a!==me&&a.skin===selected)
  if(other){
    other.skin=me.skin
    other.body=me.body
  }
  me.skin=selected
  me.body=chosenBody
  me.tag.textContent=name
  drawIcon(portrait,selected,chosenBody)
  try{localStorage.setItem('village-profile',JSON.stringify({name,look:selected,body:chosenBody}))}catch{}
  $('profile').close()
  centerMe()
  speak(me,'반가워요!',true)
}
$('help').onclick=()=>$('guide').showModal()
document.querySelectorAll('.cancel').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close())
speak(me,'여기가 내 자리야!',true)
setTimeout(()=>speak(actors[2],'안녕, 반가워!',true),700)
const lines=['오늘 어비스 갈 사람?','분수 앞에서 만나자!','다들 출석했어?','같이 놀자!','오늘도 좋은 하루!', '사진 한 장 찍을까?']
let turn=0
setInterval(()=>{
  const a=actors[1+(turn*7+3)%9]
  if(!document.hidden && !a.bubble && drag?.a!==a)speak(a,lines[turn%lines.length],true)
  turn++
},7800)
