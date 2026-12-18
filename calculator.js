(() => {
  'use strict';
  const panel=document.createElement('section');
  panel.id='calculator';panel.popover='manual';panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','calcTitle');
  panel.innerHTML='<div class="calc-heading"><h2 id="calcTitle">Kalkulator</h2><button type="button" data-close aria-label="Lukk kalkulator">×</button></div><label for="calcExpression">Regnestykke</label><input id="calcExpression" type="text" autocomplete="off" spellcheck="false" maxlength="240" placeholder="0"><output aria-label="Resultat" aria-live="polite"></output><div class="calc-keys"></div><div class="calc-foot"><button type="button" data-copy disabled>Kopier resultat</button><small>Enter = regn ut</small></div>';
  document.body.append(panel);
  const input=panel.querySelector('input'),result=panel.querySelector('output'),copy=panel.querySelector('[data-copy]');
  const keys=[['AC','Tøm'],['⌫','Slett siste tegn'],['√','Kvadratrot'],['^','Potens'],['(','Venstre parentes'],[')','Høyre parentes'],['%','Prosent'],['÷','Del på'],['7'],['8'],['9'],['×','Gang med'],['4'],['5'],['6'],['−','Minus'],['1'],['2'],['3'],['+','Pluss'],['0'],[',','Desimaltegn'],['Ans','Forrige resultat'],['=','Regn ut']];
  const pad=panel.querySelector('.calc-keys');
  for(const [label,name] of keys){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.key=label;if(name)b.setAttribute('aria-label',name);pad.append(b);}
  let answer=null,finished=false,opener=null;
  const printed=n=>String(Number(n.toPrecision(13))).replace('.',',');
  function calculate(){
    const expression=input.value.replace(/Ans/gi,()=>answer===null?'?':'('+answer+')');
    const n=window.StatSim.scalar(expression,true);
    if(!Number.isFinite(n)){result.textContent='Sjekk uttrykket';copy.disabled=true;finished=false;return;}
    answer=n;finished=true;result.textContent=printed(n);copy.disabled=false;copy.textContent='Kopier resultat';
  }
  function put(key){
    input.focus();
    if(key==='='){calculate();return;}
    if(key==='AC'){input.value='';result.textContent='';copy.disabled=true;finished=false;return;}
    if(key==='Ans'&&answer===null){result.textContent='Regn ut et svar først';return;}
    if(finished&&key!=='⌫'){input.value=['+','−','×','÷','^','%'].includes(key)?'Ans':'';}
    finished=false;result.textContent='';copy.disabled=true;
    const start=input.selectionStart,end=input.selectionEnd;
    if(key==='⌫'){input.setRangeText('',start===end?Math.max(0,start-1):start,end,'end');return;}
    const value=key==='√'?'√(':key;if(input.value.length-end+start+value.length<=240)input.setRangeText(value,start,end,'end');
  }
  pad.onclick=e=>{const key=e.target.closest('[data-key]')?.dataset.key;if(key)put(key);};
  input.oninput=()=>{finished=false;result.textContent='';copy.disabled=true;};
  input.onkeydown=e=>{
    if(e.key==='Enter'||e.key==='='){e.preventDefault();calculate();return;}
    if(finished&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      input.value=/^[+\-*/^%×÷−]$/.test(e.key)?'Ans':'';finished=false;
    }
  };
  function open(button){
    if(panel.matches(':popover-open')){panel.hidePopover();return;}
    opener=button||document.activeElement;
    const parent=document.fullscreenElement||document.body;
    if(panel.parentElement!==parent)parent.append(panel);
    panel.showPopover();input.focus();
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-calculator]');if(b)open(b);});
  panel.querySelector('[data-close]').onclick=()=>{panel.hidePopover();opener?.focus();};
  document.addEventListener('keydown',e=>{if(e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();open();}if(e.key==='Escape'&&panel.matches(':popover-open')){panel.hidePopover();opener?.focus();e.preventDefault();}});
  copy.onclick=async()=>{if(answer===null)return;try{await navigator.clipboard.writeText(printed(answer));copy.textContent='Kopiert';}catch{const r=document.createRange();r.selectNodeContents(result);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);copy.textContent='Bruk Ctrl/Cmd + C';}};
})();
