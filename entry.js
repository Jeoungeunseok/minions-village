(()=>{
  const el=id=>document.getElementById(id)
  const notice=el('notice')
  for(const [i,job] of [5,0,1].entries()){
    const art=document.createElement('canvas')
    art.width=art.height=40
    sprite(art,job,0,false,false,false,0,[1,0,2][i])
    el('party').append(art)
  }
  let busy=false
  async function request(action,values={}){
    if(busy)return
    busy=true
    const controls=document.querySelectorAll('#entry button,.identity button')
    controls.forEach(b=>b.disabled=true)
    notice.textContent='확인 중…'
    try{
      const res=await fetch('/api/access',{method:'POST',cache:'no-store',
        headers:{'Content-Type':'application/json','X-Village':'1'},
        body:JSON.stringify({action,...values})})
      const data=await res.json()
      if(res.status===401){location.reload();return}
      if(!res.ok)throw new Error(data.error||'다시 시도해 주세요.')
      if(window.villageName){location.reload();return}
      notice.textContent=''
      el('retry').hidden=true
      el('unlock').hidden=data.page!=='gate'
      el('pick').hidden=data.page!=='names'
      el('pass').value=''
      if(data.page==='names'){
        const menu=el('roster')
        menu.replaceChildren(new Option('내 닉네임을 선택하세요',''))
        for(const name of data.names.sort((a,b)=>a.localeCompare(b,'ko')))menu.add(new Option(name,name))
      }
      if(data.page==='village'){
        window.villageName=data.name
        el('roster').replaceChildren()
        const script=document.createElement('script')
        script.src='village.js'
        script.onload=()=>document.body.classList.remove('locked')
        script.onerror=()=>{notice.textContent='광장을 불러오지 못했어요.';el('retry').hidden=false}
        document.body.append(script)
      }
    }catch(err){
      const message=err instanceof SyntaxError||err instanceof TypeError?'입장 서버와 연결할 수 없어요.':err.message
      if(window.villageName)alert(message)
      else notice.textContent=message
      if(action==='session')el('retry').hidden=false
    }finally{
      controls.forEach(b=>b.disabled=false)
      busy=false
    }
  }
  el('unlock').onsubmit=e=>{
    e.preventDefault()
    request('gate',{secret:el('pass').value.trim()})
  }
  el('pick').onsubmit=e=>{
    e.preventDefault()
    request('enter',{name:el('roster').value,remember:el('remember').checked})
  }
  el('retry').onclick=()=>location.reload()
  el('switch').onclick=()=>request('switch')
  document.querySelectorAll('.leave').forEach(btn=>btn.onclick=()=>request('logout'))
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  request('session')
})()
