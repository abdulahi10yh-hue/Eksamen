window.graphLab=(el,preset='base')=>{
const sets={base:['IS–RR–PK',0,0,0],down:['Lavere konsum',-3,0,0],up:['Økt offentlig etterspørsel',3,0,0],cost:['Kostnadssjokk',0,2,0],rate0:['IS og PK',0],rate:['Renteøkning',2],key:['Keynes · åpen økonomi',16,20,.8,.2],export:['Eksportfall',14,20,.8,.2],gov:['Økt G',16,22,.8,.2],both:['Begge tiltak',14,22,.8,.2]}
let id=Object.hasOwn(sets,preset)?preset:'base'
const fmt=x=>x.toLocaleString('nb-NO',{maximumFractionDigits:2}),blue='#4576ff',orange='#df7325'
function show(){
const [, ...v]=sets[id],k=v.length===4,f=v.length===1
const controls=k?[['Eksport X',10,22,1],['Offentlige utgifter G',14,26,1],['Konsumtilbøyelighet c',.4,.9,.05],['Importandel a',.1,.5,.05]]:f?[['Renteendring',-3,3,.25]]:[['Etterspørsel · IS',-4,4,.25],['Kostnader · PK',-2,2,.25],['Renteregel · RR',-2,2,.25]]
el.innerHTML='<div class="graphBox"><div><label>Velg modell eller sjokk<select>'+Object.entries(sets).map(([key,[title]])=>'<option value="'+key+'" '+(key===id?'selected':'')+'>'+title+'</option>').join('')+'</select></label>'+controls.map(([t,min,max,step],i)=>'<label>'+t+' <output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v[i]+'"></label>').join('')+'<button>Nullstill</button><p>Stiplet linje og punkt A viser utgangspunktet. B viser ny likevekt.</p></div><div class="drawing"></div></div>'
el.querySelector('select').onchange=e=>{id=e.target.value;show()}
el.querySelector('button').onclick=()=>{id=k?'key':f?'rate0':'base';show()}
function draw(){
el.querySelectorAll('output').forEach((o,j)=>o.textContent=fmt(v[j]))
let [d,z=0,r=0,a]=v
const gap=f?-2*d:(d-z-r)/1.2,i=f?4+d:4+.7*gap+z+r,pi=2+.4*gap+z
const y=k?(4-20*r+20+d+z)/(1-r+a):100+gap
function plot(label,lo,hi,low,high,lines,x0,y0,now){
const X=x=>60+470*(x-lo)/(hi-lo),Y=x=>222-182*(x-low)/(high-low)
const line=(x,b,t,u,col='currentColor',dash='',w=1)=>`<path d="M${x} ${b} L${t} ${u}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
const mark=(x,b,s,col)=>line(X(x),Y(b),X(x),222,col,'4 4')+line(60,Y(b),X(x),Y(b),col,'4 4')+`<circle cx="${X(x)}" cy="${Y(b)}" fill="${col}" r="5"/><text x="${X(x)+(s==='A'?-20:9)}" y="${Y(b)-7}">${s}</text>`
return `<svg viewBox="0 0 575 266" role="img" aria-label="${label} mot BNP"><svg x="60" y="40" width="470" height="182" viewBox="60 40 470 182" overflow="hidden">${lines.map(([name,fn,old],j)=>line(60,Y(old(lo)),530,Y(old(hi)),'currentColor','5 5',1.4)+line(60,Y(fn(lo)),530,Y(fn(hi)),j?orange:blue,'',3)).join('')}</svg>${line(60,30,60,222)+line(60,222,545,222)}<text x="10" y="20">${label}</text>${lines.map(([name],j)=>`<text x="${340+j*130}" y="20" style="fill:${j?orange:blue}">${name}</text>`).join('')}${mark(x0,y0,'A','currentColor')+mark(y,now,'B',blue)}<text x="546" y="243">Y</text><text x="${X(y)}" y="247" text-anchor="middle">${fmt(y)}</text><text x="52" y="${Y(now)+5}" text-anchor="end">${fmt(now)}</text></svg>`
}
let html
if(k){
const max=Math.max(150,Math.ceil(y*1.3))
html=plot('Etterspørsel',0,max,0,max,[['Planlagt',x=>4-20*r+20+d+z+(r-a)*x,x=>44+.6*x],['45°',x=>x,x=>x]],110,110,y)+`<h3>BNP ${fmt(y)} · NX ${fmt(d-a*y)}</h3><p>Multiplikator = 1 / (1 − c + a) = ${fmt(1/(1-r+a))}. Importen er ${fmt(a*y)}. T og I er 20, og zC er 4.</p><p>På 45°-linjen er produksjon lik planlagt etterspørsel. Øk G og se hvor mye BNP øker. Prøv deretter en større importandel.</p>`
}else{
const IS=x=>4-.5*(x-100),RR=x=>4+.7*(x-100),PK=x=>2+.4*(x-100)
html=plot('Rente i (%)',91,109,-1,9,[['IS',x=>IS(x)+(f?0:d),IS],f?['Gitt rente',x=>i,x=>4]:['RR',x=>RR(x)+z+r,RR]],100,4,i)+plot('Inflasjon π (%)',91,109,-3,7,[['PK',x=>PK(x)+z,PK]],100,2,pi)+`<h3>BNP ${fmt(y)} · Rente ${fmt(i)} % · Inflasjon ${fmt(pi)} %</h3><p>${f?'Når renta er gitt utenfra, flyttes punktet langs IS. Les av samme BNP på PK.':[d?'Etterspørselen flytter IS '+(d>0?'til høyre.':'til venstre.'):'IS ligger fast.',z?'Kostnadssjokket flytter PK og påvirker renteregelen.':'PK ligger fast.',z+r?'RR flyttes '+(z+r>0?'opp.':'ned.'):'RR ligger fast.'].join(' ')} ${gap<0?'BNP er under potensielt nivå og ledigheten øker.':gap>0?'BNP er over potensielt nivå og ledigheten faller.':'BNP er lik potensielt nivå.'}</p><small>Forenklet regneeksempel med potensielt BNP satt til 100. Samme vannrette skala i begge diagrammene.</small>`
}
el.querySelector('.drawing').innerHTML=html
}
el.querySelectorAll('input').forEach((s,j)=>s.oninput=()=>{v[j]=+s.value;draw()});draw()
}show()
}
