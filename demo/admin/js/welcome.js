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
   const page=Number(document.documentElement.dataset.page);
   const progress='p2x-page-'+page;
   const sections=()=>Array.from(document.querySelectorAll('.card .section:has(.arrow)'));
   const visible=()=>sections().filter(row=>!row.querySelector('input')||row.querySelector('input').checked).map(row=>row.querySelector('b').textContent);
   function overview(){
     const names=visible();
     const list=new Intl.ListFormat('et').format(names.map(n=>'„'+n+'“'));
     return (names.length===1?'Praegu on nähtav ainult ':'Praegu on nähtavad ')+list+'. Avaleht on alati nähtav. Teisi osi saad lülitist näidata või peita.';
   }
   const allSteps=[
     [0,'.card:has(.locked)','Mida külastaja näeb?',overview],
     [0,'.section:has([onclick="go(3)"]) input','Kas pakud teenuseid?', 'Kirjelda, millega saad klienti aidata. Lisa teenused menüüs „Teenused“. Kui oled valmis, lülita „Teenused“ siin sisse.'],
     [0,'.section:has([onclick="go(4)"]) input','Kas müüd tooteid?', 'Lisa menüüs „Tooted“ fotod, kirjeldused ja hinnad. Lülita „Tooted“ sisse, et kliendid saaksid valikut sirvida. Võid näidata ka teenuseid ja tooteid korraga.'],
     [0,'.section:has(.locked) .arrow','Kust alustada?', 'Rea lõpus olev nool avab vastava lehe muutmiseks. Proovime koos! Vajuta avalehe noolt või vali „Edasi“.'],
     [1,'#cms-fields','Ütle kohe, mida pakud', 'Kirjuta avalehe pealkirja, mida teed ja kellele. Näiteks „Rajame ja hooldame koduaedu Tartumaal“. Lisa pilt, mis näitab sinu töö tulemust.'],
     [1,'#cms-frame','Vaata tulemust', 'Eelvaates näed, kuidas tekst ja pilt kokku sobivad. Kas külastaja saab kohe aru, mida pakud ja kuidas sinuga ühendust võtta?'],
     [2,'[data-field="meist:0"]','Lingi nimi menüüs','Siin lood oma „Meist“ lehe. Pane menüülingile nimi, näiteks „Meie lugu“ või „Meeskond“.'],
     [3,'#catalog-fields','Lisa oma esimene teenus', 'Kirjuta teenuse nimi ja vali „Lisa teenus“. Selgita, mida klient saab, kui kaua töö kestab ja kuidas pakkumist küsida. Kui sa teenuseid ei paku, vali „Edasi“.'],
     [4,'#catalog-fields','Too tooted esile', 'Sisesta toote nimi ja vali „Lisa toode“. Lisa selge foto, peamised omadused ja hind. Kui tooteid pole, võid selle sammu vahele jätta.'],
     [5,'#cms-fields','Tee küsimine lihtsaks', 'Tagasisidevormi kaudu saab klient sulle kirjutada. Kontrolli, kuhu päringud peaksid jõudma. Demo ei saada päris kirju.'],
     [6,'#cms-fields','Aita kliendil sind leida', 'Lisa telefon, e-post ja aadress. Kui võtad kliente kohapeal vastu, märgi ka lahtiolekuajad.'],
     [7,'#editor .setting','Anna lehele oma nägu', 'Lisa logo ning vali ettevõttega sobivad värvid ja kirjatüüp. Kontrolli eelvaates, et tekst eristuks taustast ja nupud oleksid hästi nähtavad.'],
     [8,'[data-k="seoTitle0"]','Kuidas sind otsingust leida?', 'Kirjuta igale lehele lühike pealkiri ja kirjeldus. Kasuta sõnu, millega klient sind otsiks, näiteks „Aiahooldus Tartus“. Siin saad seadistada ka külastuste analüüsi.'],
     [0,'.card:has(.locked)','Kontrolli oma valikut', 'Lülita valmis jaotised sisse ja jäta pooleliolevad peitu. Lüliti muudab nähtavust, sinu sisestatud tekstid ja pildid jäävad alles.'],
     [0,'.global-save','Salvesta oma töö', 'Vajuta „Salvesta“, et muudatused demokeskkonnas alles jääksid. Õpetus sinu eest midagi ei salvesta.'],
     [0,'header [onclick="preview()"]','Vaata lehte kliendi pilguga', 'Pärast salvestamist vali „Vaata veebilehte“. Kontrolli tekste, pilte ja kontaktandmeid. Õpetuse jätkamiseks tule siia vahelehele tagasi.'],
     [0,'.history-toggle','Tahad muudatuse tagasi võtta?', 'Kellaikoon avab muudatuste ajaloo. Sealt saad vaadata varasemaid muudatusi ja vajadusel eelmise seisu taastada.'],
     [0,'aside a[href="abi.html"]','Kust leiad abi?', 'Külgmenüü „Abi“ avab otsinguga kasutusjuhendi. Ülariba „Abi“ toob minu õpetuse tagasi sinna, kus pooleli jäid.'],
     [0,'.purchase-action','Oledki ringi peale teinud!', 'Kui soovid sellist kodulehte enda ettevõttele, vali „Soovin endale sellist kodulehte“. Võid ka demos edasi katsetada.']
   ];
   const intro=[
     [0,'.section:has(.locked)','Avaleht on alati nähtav','Avaleht on sinu kodulehe esimene mulje. Seda ei saa peita, aga sina otsustad, milliseid tekste ja pilte seal näitad.'],
     allSteps[0],
     [0,'.card:has(.locked)','Teenused, tooted või mõlemad?', 'Lisa oma pakkumised vasakust menüüst. Kui need on valmis, lülita „Teenused“ või „Tooted“ siin sisse. Väljalülitamine jätab sisu alles.'],
     [0,'aside nav','Nüüd on sinu kord!', 'Vali vasakust menüüst leht, mida soovid muuta. Minu poolt praegu kõik! Kui vajad mind, vajuta selle lehe ülaribal „Abi“.']
   ];
   const extra={
     1:[['#cms-fields','Anna külastajale järgmine samm','Lisa lühike tutvustus ja kutse ühendust võtta. Näiteks „Küsi oma aia jaoks pakkumist“.']],
     2:[
       ['[data-field="meist:showTitle"]','Kas näitame ka pealkirja?', 'Märgi „Kuva lehe pealkiri“, et menüülingi nimi ilmuks ka lehe ülaossa. Kui eemaldad linnukese, jääb link menüüsse alles.'],
       ['[data-field="meist:1"]','Tutvusta end avalehel','Kirjuta paari lausega, kes te olete ja mida oma klientidele pakute. Seda lühitutvustust näeb külastaja avalehel.'],
       ['[data-field="index:42"]','Lisa tutvustuse juurde foto','Vali avalehele pilt oma meeskonnast või tehtud tööst. Kontrolli eelvaates, kuidas foto ja tutvustus kokku sobivad.'],
       ['.block-tools','Pane „Meist“ leht kokku','Siin algab eraldi „Meist“ lehe sisu. Valida saad nelja komponendi vahel. Need on „Pealkiri“, „Tekst“, „Pilt ja tekst“ ning „Pildirida“. Võid neid lisada endale sobivas järjekorras ja korduvalt.'],
       ['.block-tools button:nth-child(1)','Pealkiri','Vali „Pealkiri“ ja kirjuta näiteks „Kuidas me alustasime“. Pealkirjade stiili saad muuta seadetes vahekaardil „Tekst ja lingid“.'],
       ['.block-tools button:nth-child(2)','Tekst','Vali „Tekst“, et avada tekstiredaktor. Märgi tekst ja kasuta tööriistariba, et muuta kirjastiili, joondada teksti või lisada link. Nupp „Tx“ eemaldab valitud teksti vorminduse.'],
       ['.block-tools button:nth-child(3)','Pilt ja tekst','Lisa foto ja kirjuta selle kõrvale tekst. Sama tekstiredaktor aitab sul seda vormindada. Nupuga „Pilt paremal“ või „Pilt vasakul“ saad foto teisele poole tõsta.'],
       ['.block-tools button:nth-child(4)','Pildirida','Soovid näidata mitut fotot kõrvuti? Vali „Pildirida“ ja lisa näiteks pilte oma meeskonnast või valminud töödest.']
     ],
     3:[['#catalog-fields','Näita oma töö tulemust','Lisa tehtud töö foto ja hind. Kui hind sõltub tellimusest, kirjelda, mida klient võiks pakkumise saamiseks täpsustada. Teenused saad nähtavaks teha startlehel.']],
     4:[['#catalog-fields','Tee valimine lihtsaks','Näita toodet eri nurkade alt ja kirjelda selle mõõte või materjali. Et kliendid tooteid näeksid, lülita „Tooted“ startlehel sisse.']],
     5:[['#cms-fields','Millist infot sa vajad?', 'Ütle vormi juures, mida klient võiks täpsustada. Näiteks „Kirjelda oma aeda ja lisa asukoht“.']],
     6:[['#cms-fields','Millal saab külla tulla?', 'Kontrolli lahtiolekuaegu ja lisa vajadusel erandid. Kui töötad kokkuleppel, ütle seda siin.']],
     7:[
       ['[data-k="company"]','Sinu ettevõtte nimi','Kirjuta siia ettevõtte nimi. Näiteks „Roheline Aed OÜ“.',0],
       ['[data-file="logo"]','Lisa logo','Vali oma logofail. Soovituslik suurus on 600 × 200 pikslit.',0],
       ['[data-k="logoWidth"]','Leia sobiv logo laius','Lohista liugurit või sisesta laius pikslites. Vaata eelvaatest, et menüüle jääks piisavalt ruumi.',0],
       ['#settings-tab-1','Vali värvid','Alusta oma põhivärvist või vali valmis värvipalett. Veendu, et tekst eristuks taustast.',1],
       ['#settings-tab-2','Tekst ja lingid','Vali loetav kirjatüüp ja teksti suurus. Tee lingid värvi või allajoonimisega märgatavaks.',2],
       ['[data-k="imageRadius"]','Pildid ja nupud','Suurem arv teeb piltide nurgad ümaramaks. Kaartide ja nuppude nurki saad muuta eraldi. Vaata tulemust näidispildil.',3],
       ['#settings-tab-4','Suure pildi vaade','Lightbox näitab pilti suurelt lehe kohal. Vali, kui tume on pildi taga olev taust.',4],
       ['#settings-tab-5','Üldseaded','Kontrolli jaluse teksti. See on info, mida külastaja näeb lehe allservas.',5]],
     8:[['[data-k="seoDesc0"]','Kirjelda lehte lühidalt','Anna ühe või kahe lausega teada, mida klient lehelt leiab. Kirjuta iga lehe jaoks oma kirjeldus.']],
     9:[['.help-card','Leia vastus kiiresti','Sisesta otsingusse märksõna, näiteks „logo“. Konkreetse lehe õpetuse jaoks ava see leht ja vajuta ülaribal „Abi“.']]
   };
   const local=allSteps.filter(s=>s[0]===page);
   if(page===7)local[0]=[7,'#settings-panel-0','Loo oma kodulehe esmamulje','Alustame ettevõtte nimest ja logost. Seejärel valime värvid ning vaatame üle pildid ja nupud.',0];
   const tips=(extra[page]||[]).map(s=>[page,...s]);
   if(page===1)local.splice(1,0,...tips);else local.push(...tips);
   if(page>0&&page<9)local.push([page,'.global-save','Salvesta muudatused','Kui oled tulemusega rahul, vajuta „Salvesta“. Nupuga „Vaata veebilehte“ saad kontrollida, mida külastaja näeb.']);
   let steps=local,target=null,industry=-1,pos=-1;
   let short=false;
   const title=guide.querySelector('strong'),copy=guide.querySelector('.f-copy');
   const count=guide.querySelector('small');
   guide.hidden=true;
   function clear(){
     target?.classList.remove('p2x-focus');
     target=null;
     guide.classList.remove('p2x-left','p2x-bottom');
   }
   function dismiss(){
     guide.hidden=true;
     clear();

     help.focus({preventScroll:true});
   }
   function align(){
     if(!target||guide.hidden)return;
     const r=target.getBoundingClientRect();
     const bottom=r.top+r.height/2<innerHeight/2;
     guide.classList.toggle('p2x-bottom',bottom);
     guide.classList.toggle('p2x-left',innerWidth>850&&r.left+r.width/2>innerWidth*.58);
   }
   window.addEventListener('resize',align);
   window.addEventListener('scroll',align,{passive:true});
   function showStep(n){
     clear();
     pos=n;
     const step=steps[n];

     localStorage.setItem(progress,JSON.stringify({short,industry,n}));
     if(step?.[4]!==undefined)document.getElementById('settings-tab-'+step[4])?.click();
     guide.hidden=false;
     guide.classList.toggle('f-intro',!step);
     back.hidden=n===0&&(!short||!prompts[industry]);
     back.textContent=step?'← Tagasi':'Saan ise hakkama';
     next.textContent=!step?'Jah, jätkame →':n===steps.length-1?'Valmis':'Edasi →';
     title.textContent=step?step[2]:prompts[industry];
     copy.textContent=!step?'Hea valik! Kas jätkame õpetusega?':typeof step[3]==='function'?step[3]():step[3];
     count.textContent=step?(n+1)+' / '+steps.length:'';
     if(step){
       target=document.querySelector(step[1])||document.querySelector('aside a.active');
       if(target){
         target.classList.add('p2x-focus');
         target.scrollIntoView({block:target.offsetHeight>innerHeight*.7?'start':'center',inline:'nearest'});
         align();
         requestAnimationFrame(align);
       }
     }
     next.focus({preventScroll:true});
   }
   document.addEventListener('change',()=>{
     if(!guide.hidden&&steps[pos]?.[3]===overview)copy.textContent=overview();
   });
   back.onclick=()=>pos<0?dismiss():showStep(pos-1);
   next.onclick=()=>{
     if(pos===steps.length-1){
       localStorage.removeItem(progress);
       dismiss();
     }else showStep(pos+1);
   };
   offerGuide=index=>{
     localStorage.removeItem(progress);
     if(localStorage.getItem(guideKey)?.startsWith('paused'))return;
     industry=index;
     short=true;
     steps=intro;
     showStep(-1);
   };
   help.onclick=()=>{
     let saved;
     try{saved=JSON.parse(localStorage.getItem(progress))}catch{}
     short=page===0&&saved?.short===true;
     industry=saved?.industry??-1;
     steps=short?intro:local;
     showStep(steps[saved?.n]?saved.n:0);
   };
   close.onclick=dismiss;
   guide.onkeydown=e=>{if(e.key==='Escape')dismiss()};
   window.addEventListener('pagehide',()=>{guide.hidden=true;clear()});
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
installGuide(null);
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
