(()=>{
'use strict'
const $=id=>document.getElementById(id)
const say=s=>$('status').textContent=s
if(location.hostname!=='localhost'||location.port!=='3217'||window.top!==window.self){say('Åpne siden direkte på localhost:3217.');return}
const key='eksamen-job'
try{$('req').value=decodeURIComponent(location.hash.slice(1)).slice(0,20000)}catch{say('Ugyldig undervisningsplan.')}
history.replaceState(null,'',location.pathname)
async function api(path,body){
 const chunk=body instanceof Blob
 const headers=body?{'Content-Type':chunk?'application/octet-stream':'application/json'}:{}
 if(body&&!chunk&&path.startsWith('v1/'))headers['Idempotency-Key']=crypto.randomUUID()
 const r=await fetch('/api/'+path,{method:chunk?'PUT':body?'POST':'GET',credentials:'same-origin',cache:'no-store',redirect:'error',headers,body:chunk?body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(90000)})
 if(r.status===401){$('auth').hidden=false;$('panel').hidden=true;throw Error('Logg inn med riktig lokal tilgangskode.')}
 if(!r.ok)throw Error('OpenMAIC svarte med '+r.status+'. Sjekk serveren og modelloppsettet.')
 if(r.status===204||chunk)return {}
 const data=await r.json()
 return data.data??data
}
async function library(){
 const list=$('files')
 let cursor,items=[]
 do{
  const page=await api('v1/materials'+(cursor?'?cursor='+encodeURIComponent(cursor):''))
  items.push(...page.materials)
  cursor=page.nextCursor
 }while(cursor&&items.length<500)
 list.replaceChildren(...items.map(m=>new Option(m.name,m.id)))
 say(items.length+' dokumenter i biblioteket. Du kan også starte uten vedlegg.')
}
function fail(e){say(e.message||'Åpne OpenMAIC og sjekk lokal status.')}
async function connect(){
 await api('generate-classroom/capabilities')
 $('auth').hidden=true;$('panel').hidden=false
 $('resume').hidden=!localStorage.getItem(key)
 await library()
}
$('auth').onsubmit=async e=>{
 e.preventDefault()
 try{const code=$('code').value;$('code').value='';await api('access-code/verify',{code});await connect()}catch(e){fail(e)}
}
$('refresh').onclick=()=>library().catch(fail)
async function upload(file){
 const path='v1/materials'
 const reg=await api(path,{name:file.name,bytes:file.size})
 const id=reg.resource.id
 const url=path+'/'+encodeURIComponent(id)
 const size=8388608
 for(let start=0;start<file.size;start+=size){
  say('Lagrer lokalt: '+file.name)
  await api(url+'/parts/'+(1+start/size),file.slice(start,start+size))
 }
 await api(url+'/complete',{})
 return id
}
async function run(previous){
 const materialIds=Array.from($('files').selectedOptions,o=>o.value)
 const files=Array.from($('upload').files)
 const requirement=$('req').value.trim()
 if(!previous&&(!requirement||materialIds.length+files.length>5||files.some(f=>!f.size||!/[.](pdf|txt|md)$/i.test(f.name)))){say('Skriv en undervisningsplan og velg maks fem filer.');return}
 $('start').disabled=$('resume').disabled=true;$('open').hidden=true
 try{
  say('Kontakter OpenMAIC …')
  let id=previous
  if(!id){
   for(const file of files)materialIds.push(await upload(file))
   const job=await api('generate-classroom',{requirement,materialIds})
   id=job.jobId
   if(!id)throw Error('Mangler jobbnummer fra OpenMAIC.')
   localStorage.setItem(key,id);$('resume').hidden=false
  }
  for(;;){
   const job=await api('generate-classroom/'+encodeURIComponent(id))
   if(job.status==='failed')throw Error('Genereringen stoppet. '+(job.error?.message||'Kontroller Ollama og åpne OpenMAIC for detaljer.'))
   if(job.status==='succeeded'){
    const room=job.result?.classroomId
    if(!room)throw Error('Klasseroms-ID mangler.')
    $('open').href='/classroom/'+encodeURIComponent(room);$('open').hidden=false
    say('Undervisningen er klar. '+(job.result.warning||''));break
   }
   if(!['queued','running'].includes(job.status))throw Error('Ukjent jobbstatus.')
   say('Lager undervisning … '+job.progress+' % · '+job.scenesGenerated+' deler klare.')
   await new Promise(resolve=>setTimeout(resolve,Math.max(job.pollIntervalMs||5000,3000)))
  }
 }catch(e){fail(e)}finally{$('resume').disabled=$('start').disabled=false}
}
$('start').onclick=()=>run(null)
$('resume').onclick=()=>run(localStorage.getItem(key))
connect().catch(fail)
})()