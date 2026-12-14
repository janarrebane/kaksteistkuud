(()=>{
const key='2799industryChosen';
const guideKey='2799Foksi';
let offerGuide;
function installGuide(dialog){
 const guide=document.createElement('section'), help=document.createElement('button');
 guide.className='foksi';
 guide.setAttribute('aria-label','p2x-i õpetus');
 guide.innerHTML=`<button type="button" class="f-close" aria-label="Sulge õpetus">×</button>
 <div aria-live="polite"><strong></strong><div class="f-copy"></div></div>
 <div class="f-nav"><button type="button" class="f-back">← Tagasi</button><small></small><button type="button" class="f-next"></button></div>`;
 const [close,back,next]=guide.querySelectorAll('button');
 help.type='button';
 help.className='f-help';
 help.textContent='Abi';
 help.title='Jätka p2x-i õpetust';
 if(dialog) dialog.prepend(help,guide);
 else {
   document.querySelector('main > header .purchase-action')?.before(help);
   document.body.append(guide);
 }
 let current=0;
 if(!dialog){
   const prompts=[
     'Ahaa, tegeled ehituse ja remondiga?', 'Ahaa, tegeled ilu ja heaoluga?',
     'Ahaa, tegeled transpordi ja logistikaga?', 'Ahaa, tegeled aiandusega?',
     'Ahaa, tegeled IT ja tehnoloogiaga?', 'Ahaa, tegeled äri ja konsultatsiooniga?',
     'Ahaa, tegeled toitlustusega?', 'Valisid „Muu tegevusala“.'
   ];
   const homeLink=document.querySelector('aside a[href="avaleht.html"]');
   guide.hidden=true;
   guide.classList.add('f-intro');
   function dismiss(){
     guide.hidden=true;
     homeLink?.classList.remove('f-home-link');
     help.focus();
   }
   function renderHome(index,lesson){
     localStorage.setItem(guideKey,'home:'+index+':'+Number(lesson));
     guide.hidden=false;
     homeLink?.classList.toggle('f-home-link',lesson);
     guide.querySelector('strong').textContent=lesson?'Alustame avalehest':prompts[index];
     guide.querySelector('.f-copy').textContent=lesson?
       'Vali vasakust menüüst „Avaleht“. Seal saad muuta oma kodulehe tekste ja pilte.':
       'Hea valik! Kas jätkame õpetusega?';
     back.textContent=lesson?'← Tagasi':'Saan ise hakkama';
     next.textContent=lesson?'Selge':'Jah, jätkame →';
     back.hidden=!prompts[index];
     back.onclick=()=>lesson?renderHome(index,false):dismiss();
     next.onclick=()=>lesson?dismiss():renderHome(index,true);
     next.focus();
   }
   offerGuide=index=>{
     const paused=localStorage.getItem(guideKey)?.startsWith('paused');
     localStorage.setItem(guideKey,'home:'+index+':0');
     if(!paused)renderHome(index,false);
   };
   help.onclick=()=>{
     const [,index,step]=(localStorage.getItem(guideKey)||'').split(':');
     renderHome(Number(index),!prompts[index]||step==='1');
   };
   close.onclick=dismiss;
   guide.onkeydown=e=>{if(e.key==='Escape')dismiss()};
   return;
 }
 const choices=dialog?.querySelector('.industry-grid');
 const colors=dialog?.querySelector('.industry-switch');
 function position(step){
   if(!dialog)return;
   dialog.querySelector('.f-target')?.classList.remove('f-target');
   dialog.classList.toggle('f-walk',step>0);
   if(step<=0){help.after(guide);return}
   const target=step===1?choices.querySelector('[data-choice="0"]'):colors;
   target.classList.add('f-target');
   (step===1?choices:colors).before(guide);
   requestAnimationFrame(()=>{
     if(dialog.open&&current===step&&!guide.hidden)
       dialog.scrollTop+=guide.getBoundingClientRect().top-dialog.getBoundingClientRect().top-32;
   });
 }
 function show(step,focus=true){
   current=step;
   localStorage.setItem(guideKey,String(step));
   guide.hidden=false;
   help.hidden=!!dialog;
   guide.querySelector('strong').textContent=['Tere, mina olen p2x!','Vali tegevusala','Vaata värve'][step];
   guide.querySelector('.f-copy').textContent=step===0?'Näitan sulle, kuidas oma kodulehekülg luua. Kas alustame?':
     step===1?'Vali kaheksa tegevusala seast sobiv. Näiteks ehitusfirma puhul vali „Ehitus ja remont“.':
     'Lülita sisse „Näita värvivalikuid“, et näha iga tegevusala värve. Kui valik sobib, vajuta „Loo minu kodulehe kujundus“.';
   guide.querySelector('small').textContent=(step+1)+' / 3';
   guide.classList.toggle('f-intro',step===0);
   back.textContent=step?'← Tagasi':'Saan ise hakkama';
   next.textContent=['Okei →','Edasi →','Selge'][step];
   next.onclick=()=>step===2?hide(colors?.querySelector('input'),true):show(step+1);
   position(step);
   if(focus)next.focus();
 }
 function hide(target,completed=false){
   localStorage.setItem(guideKey,(completed?'done':'paused')+current);
   guide.hidden=true;
   help.hidden=false;
   position(-1);
   (target||help).focus();
 }
 back.onclick=()=>current?show(current-1):hide();
 close.onclick=()=>hide();
 guide.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();hide()}};
 const saved=()=>localStorage.getItem(guideKey)||'0';
 help.onclick=()=>show(Number(saved().slice(-1)));
 guide.hidden=true;
 if(/^[012]$/.test(saved()))show(Number(saved()),false);
}
if(document.documentElement.dataset.page==='0')installGuide(null);
async function applyIndustry(p,selected,isSettings){
 const old=savedState();
 const existing=window.currentContent||JSON.parse(cmsStore.getItem('2799contentDraft')||'null')||old.content;
 const content=isSettings?existing:{...existing, 'home:banner':`img/themes/${selected}.webp`, 'index:42':`img/themes/about-${selected}${selected===6?'-v55':''}.webp`, 'home:aboutCrop':[50,50]};
 const next={...cfg,base:p[2],primary:p[2],ink:p[3],soft:p[4],paper:p[5],accent:p[6],link:p[2],hoverColor:p[2],symbol:p[3]};
 window.currentContent=content; Object.assign(cfg,next);
 await Promise.all([cmsStore.setItem('2799contentDraft',JSON.stringify(content)),cmsStore.setItem('2799draft',JSON.stringify(next))]);
 if(isSettings){sync();palettes();update();document.querySelectorAll('iframe').forEach(f=>f.contentWindow?.postMessage({type:'cms-live',data:content,settings:next},location.protocol==='file:'?'*':location.origin));}
 else {await cmsStore.setItem('2799saved',JSON.stringify({content,settings:next}));localStorage.setItem('2799signal',String(Date.now()));}
}

window.openIndustryDialog=function(isSettings=false){
if(document.querySelector(".industry-dialog"))return;
const choices=[['Ehitus ja remont','hammer','#172c46','#182333','#f4f1eb','#ffffff','#94703e'],['Ilu ja heaolu','sparkles','#855568','#30242a','#f7edf0','#ffffff','#855568'],['Transport ja logistika','truck','#155565','#172d35','#e8f1f2','#ffffff','#155565'],['Loodus ja aiandus','leaf','#144436','#15171a','#e8efec','#ffffff','#144436'],['IT ja tehnoloogia','monitor','#3349a0','#20243a','#edf0fa','#ffffff','#3349a0'],['Äri ja konsultatsioon','briefcase','#30343b','#202328','#f1ede6','#ffffff','#806747'],['Toitlustus','utensils','#8b4934','#382820','#f8eee5','#ffffff','#8b4934'],['Muu tegevusala','grid','#62439a','#252033','#eae5f2','#ffffff','#62439a']];
const paths={hammer:'M14 5l5 5-3 3-5-5z M13 10L4 19l2 2 9-9 M13 4l3-2 6 6-2 3',sparkles:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',truck:'M2 5h13v13H2z M15 10h4l3 4v4h-7 M5 18v3 M18 18v3',leaf:'M3 21C3 8 8 3 21 3c0 13-5 18-15 15 M3 21L15 9',monitor:'M2 3h20v14H2z M12 17v4 M7 21h10',briefcase:'M2 7h20v14H2z M8 7V3h8v4 M2 13h20',utensils:'M4 2v7q0 4 4 4t4-4V2 M8 2v20 M20 2q-5 5-5 11h5v9z',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'};
const dlg=document.createElement('dialog');dlg.className='industry-dialog'+(isSettings?' palette-only show-colors':'');dlg.innerHTML=`<h2>${isSettings?"Vali teemavärvidest":"Tere tulemast!"}</h2>${isSettings?'':'<h3>Millega sinu ettevõte tegeleb?</h3><p>Vali tegevusala ja kohandame kodulehe värvid, banneripildi ja Meist foto sinu ettevõttele sobivaks.</p>'}<div class="industry-grid" role="group" aria-label="${isSettings?'Värvipaletid':'Tegevusala'}">${choices.map((p,i)=>`<button type="button" class="industry-choice" data-choice="${i}" aria-pressed="false" aria-label="${isSettings?'Värvipalett '+(i+1):p[0]}"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[p[1]]}"/></svg>${p[0]}</span><span class="industry-swatches" aria-hidden="${!isSettings}">${p.slice(2).map(c=>`<i style="background:${c}"></i>`).join('')}</span></button>`).join('')}</div><label class="section industry-switch"><input type="checkbox" role="switch"><span>Näita värvivalikuid</span></label><button type="button" class="industry-apply" disabled>${isSettings?"Rakenda teemavärvid":"Loo minu kodulehe kujundus"}</button><button type="button" class="industry-skip">${isSettings?"Loobu":"Jäta vahele – kujundan ise"}</button><p class="industry-error" role="alert"></p>`;
if(!isSettings)installGuide(dlg);
document.body.append(dlg);let selected=-1;const apply=dlg.querySelector('.industry-apply'),skip=dlg.querySelector('.industry-skip');const toggle=dlg.querySelector('.industry-switch input');toggle.onchange=()=>{const show=toggle.checked;dlg.classList.toggle('show-colors',show);dlg.querySelectorAll('.industry-swatches').forEach(el=>el.setAttribute('aria-hidden',String(!show)))};function finish(){if(!isSettings)localStorage.setItem(key,'1');dlg.close();dlg.remove()}dlg.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{selected=Number(b.dataset.choice);dlg.querySelectorAll('[data-choice]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply.disabled=false});skip.onclick=finish;dlg.addEventListener('cancel',e=>{e.preventDefault();finish()});apply.onclick=async()=>{if(selected<0)return;apply.disabled=skip.disabled=true;try{await applyIndustry(choices[selected],selected,isSettings);finish();if(!isSettings)offerGuide?.(selected);if(!isSettings)notify('✓ Kodulehe kujundus uuendatud')}catch(e){dlg.querySelector('.industry-error').textContent='Värvide salvestamine ebaõnnestus. Proovi uuesti.';apply.disabled=skip.disabled=false}};dlg.showModal();
};
if(Number(document.documentElement.dataset.page||0)===0&&!localStorage.getItem(key))window.openIndustryDialog();
})();
