import {readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
const origin='http://127.0.0.1:3217'
let cookie=''
async function request(path,body,expected){
 const res=await fetch(origin+path,{redirect:'error',signal:AbortSignal.timeout(60000),
 method:body?'POST':'GET',headers:{origin,cookie,'Content-Type':'application/json'},
 body:body?JSON.stringify(body):undefined})
 assert(expected?res.status===expected:res.ok,path+' ga HTTP '+res.status)
 for(const c of res.headers.getSetCookie())if(c.startsWith('openmaic_access='))cookie=c.split(';')[0]
 if(expected===401||!path.startsWith('/api/'))return
 const json=await res.json()
 return json.data??json
}
await request('/api/generate-classroom/capabilities',null,401)
await request('/api/access-code/verify',{code:readFileSync(join(homedir(),'.eksamensrom-ki','tilgang.txt'),'utf8').trim()})
assert(cookie)
await request('/eksamen.html')
await request('/eksamen-ki.js')
await request('/api/generate-classroom/capabilities')
assert(Array.isArray((await request('/api/v1/materials')).materials))
const {jobId}=await request('/api/generate-classroom',{requirement:'Undervis på norsk bokmål. Forklar Keynes-multiplikatoren i en lukket økonomi uten skatt. Vis hva som skjer med BNP når konsumtilbøyeligheten er 0,8 og offentlige kjøp øker med 20. Lag to korte lysbilder med utregning.',materialIds:[]},202)
assert(jobId)
for(let i=0;;i++){
 assert(i<720,'Tidsavbrudd etter omtrent en time. Sjekk jobben i OpenMAIC.')
 const job=await request('/api/generate-classroom/'+encodeURIComponent(jobId))
 console.log(job.status,job.progress+' %')
 if(job.status==='failed')throw Error(job.error?.message||'Jobben feilet')
 if(job.status==='succeeded'){
  assert(job.result?.classroomId&&job.result.scenesCount>0)
  const path='/classroom/'+encodeURIComponent(job.result.classroomId)
  await request(path)
  console.log('Sjekk norsk språk og at BNP øker med 100 i http://localhost:3217'+path)
  assert(!job.result.warning,job.result.warning)
  break
 }
 await wait(Math.max(5000,job.pollIntervalMs||0))
}