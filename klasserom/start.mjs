import {spawnSync} from 'node:child_process'
import {readFileSync,writeFileSync,copyFileSync,existsSync,mkdirSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {createServer} from 'node:http'
import {setTimeout as wait} from 'node:timers/promises'
const ref='7e3abef39c2c63286d20641a76d8b051bb869600'
const base=join(homedir(),'.eksamensrom-ki'),dir=join(base,ref)
const files=new URL('../',import.meta.url)
const cmd=process.argv[2]||'start'
const env={...process.env,OPENMAIC_PORT:'3217',OPENMAIC_PUBLISH_ADDRESS:'127.0.0.1',COMPOSE_PROFILES:''}
function run(bin,args,read=false,cwd=dir){
 const p=spawnSync(bin,args,{env,cwd,stdio:read?'pipe':'inherit',encoding:'utf8'})
 if(p.status!==0)throw Error(p.error?.message||p.stderr||bin+' feilet')
 return p.stdout?.trim()
}
const compose=(...args)=>run('docker',['compose','-p','eksamen-lokal','-f','docker-compose.yml','-f','local.yml',...args])
async function start(){
 mkdirSync(base,{recursive:true,mode:0o700})
 if(cmd!=='preview'){
 const db=join(base,'database.txt')
 if(!existsSync(db))writeFileSync(db,randomBytes(24).toString('hex'),{mode:0o600,flag:'wx'})
 env.PERSISTENCE_POSTGRES_PASSWORD=readFileSync(db,'utf8').trim()
 if(!/^[a-f0-9]{48}$/.test(env.PERSISTENCE_POSTGRES_PASSWORD))throw Error('Ugyldig databasepassord')
 }
 if(cmd==='stop'){compose('down');return}
 if(cmd!=='preview'){
 run('docker',['compose','version'],false,base)
 if(!existsSync(join(dir,'.git')))run('git',['init',dir],false,base)
 if(!existsSync(join(dir,'docker-compose.yml'))){
 run('git',['fetch','--depth=1','https://github.com/THU-MAIC/OpenMAIC.git',ref])
 run('git',['checkout','--detach',ref])
 }
 if(run('git',['rev-parse','HEAD'],true)!==ref)throw Error('Uventet OpenMAIC-versjon')
 for(const name of ['openmaic.yml','local.yml','eksamen.html','eksamen-ki.js']){
 copyFileSync(new URL(name,import.meta.url),join(dir,name.startsWith('eksamen')?'public':'',name))
 }
 const secret=join(base,'tilgang.txt')
 if(!existsSync(secret))writeFileSync(secret,randomBytes(24).toString('hex'),{mode:0o600,flag:'wx'})
 const code=readFileSync(secret,'utf8').trim()
 if(!/^[a-f0-9]{48}$/.test(code))throw Error('Ugyldig lokal tilgangskode')
 writeFileSync(join(dir,'.env.local'),'ACCESS_CODE='+code+'\n',{mode:0o600})
 compose('config','--quiet')
 compose('up','-d','--wait','ollama')
 compose('exec','-T','ollama','ollama','pull','qwen3:8b')
 compose('up','-d','--build','openmaic')
 for(let i=0;i<90;i++){
 try{if((await fetch('http://127.0.0.1:3217/api/health',{signal:AbortSignal.timeout(2000)})).ok)break}catch{}
 if(i===89)throw Error('OpenMAIC svarte ikke. Se logger i Docker.')
 await wait(2000)
 }
 const result=await fetch('http://127.0.0.1:3217/api/generate-classroom/capabilities')
 if(result.status!==401)throw Error('Fikk ikke bekreftet tilgangskontroll. Stopp serveren.')
 console.log('Tilgangskoden ligger kun på maskinen i',secret)
 }
 const types={html:'text/html',js:'text/javascript',css:'text/css'}
 const assets=readFileSync(new URL('index.html',files),'utf8')
 const allowed=new Set(['index.html',...Array.from(assets.matchAll(/(?:href|src)="([a-z0-9-]+\.(?:js|css))/g),m=>m[1])])
 createServer((req,res)=>{
 const path=req.url.split('?')[0].slice(1)||'index.html'
 if(req.headers.host!=='127.0.0.1:4180'||!allowed.has(path)){res.writeHead(404).end();return}
 try{const file=readFileSync(new URL(path,files))
 res.writeHead(200,{'Content-Type':types[path.split('.').pop()]+'; charset=utf-8','Cache-Control':'no-store'}).end(file)}
 catch{res.writeHead(404).end()}
 }).listen(4180,'127.0.0.1',()=>console.log('Åpne http://127.0.0.1:4180/#ki'))
}
start().catch(e=>{console.error(e.message);process.exitCode=1})
