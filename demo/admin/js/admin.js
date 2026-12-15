const buttons=[...document.querySelectorAll('nav a')];const pages=['index', 'avaleht', 'meist', 'teenused', 'tooted', 'tagasiside', 'kontakt', 'seaded', 'seo', 'abi']; function go(i){location.href=pages[i]+".html"} function selectPage(b){go(buttons.indexOf(b))} let timer;function notify(t){let n=document.getElementById('notice');n.textContent=t;n.classList.toggle('saved-success',t.startsWith('✓'));n.setAttribute('role','status');n.style.display='block';clearTimeout(timer);timer=setTimeout(()=>n.style.display='none',4000)}function preview(){notify('Veebilehe eelvaade ühendatakse järgmises etapis.')}
function savedState(){return JSON.parse(cmsStore.getItem('2799saved')||'null')||{content:JSON.parse(localStorage.getItem('2799content')||'{}'),settings:JSON.parse(localStorage.getItem('2799settings')||'{}')};}
async function saveAll(){try{await Promise.all([...cmsUploads]);const old=savedState();const content=window.currentContent||JSON.parse(cmsStore.getItem('2799contentDraft')||'null')||old.content;const settings=typeof cfg!=='undefined'?{...cfg}:JSON.parse(cmsStore.getItem('2799draft')||'null')||old.settings;Object.keys(settings).filter(k=>/^noindex\d+$/.test(k)).forEach(k=>delete settings[k]);await cmsStore.setItem('2799saved',JSON.stringify({content,settings}));localStorage.setItem('2799signal',String(Date.now()));notify('✓ Muudatused salvestatud');}catch(e){notify('Salvestamine ebaõnnestus. Kontrolli brauseri salvestusruumi.');return;}window.cmsAfterSave?.();}

document.addEventListener('click',e=>{const a=e.target.closest('nav a');if(a&&a.href&&!e.ctrlKey&&!e.metaKey){e.preventDefault();cmsStore.flush().then(()=>location.href=a.href).catch(()=>notify('Salvestamine ebaõnnestus.'))}},true);
async function exportJSON(){try{await Promise.all([...cmsUploads]);await cmsStore.flush();const old=savedState();const state={content:window.currentContent||JSON.parse(cmsStore.getItem("2799contentDraft")||"null")||old.content,settings:typeof cfg!=="undefined"?{...cfg}:JSON.parse(cmsStore.getItem("2799draft")||"null")||old.settings};const clean=JSON.parse(JSON.stringify(state),(k,v)=>/password|passwd|salasõna|parool|smtpPass/i.test(k)?undefined:v);const url=URL.createObjectURL(new Blob([JSON.stringify(clean,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='2799-koduleht.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return true}catch(e){notify('JSON-faili loomine ebaõnnestus.');return false}}
async function resetAll(){if(!confirm('Kustuta kõik andmed?\nKõik salvestatud ja salvestamata muudatused kustutatakse. Seda ei saa tagasi võtta.'))return;try{await Promise.allSettled([...cmsUploads]);await cmsStore.flush().catch(()=>{});for(const k of ['2799saved','2799contentDraft','2799draft','2799content','2799settings','2799publishedContent','2799publishedSettings']){localStorage.removeItem(k);sessionStorage.removeItem(k)}for(const k of ['2799saved','2799contentDraft','2799draft','2799history'])await cmsStore.removeItem(k);pages.forEach((_,i)=>localStorage.removeItem('p2x-page-'+i));localStorage.removeItem('2799Foksi');localStorage.removeItem('2799industryChosen');localStorage.setItem('2799signal',String(Date.now()));location.reload()}catch(e){notify('Andmete kustutamine ebaõnnestus.')}}
{const header=document.querySelector('main > header');if(header){const anchor=header.querySelector('button');for(const [label,fn,cls] of [['Soovin endale sellist kodulehte',openPurchaseForm,'action purchase-action'],['Kustuta andmed',resetAll,'action danger']]){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;if(fn===openPurchaseForm){b.setAttribute('aria-controls','purchase-panel');b.setAttribute('aria-expanded','false')}header.insertBefore(b,anchor)}}}

// The demo does not send order details or take payments.
function openPurchaseForm(event) {
  const button = event.currentTarget;
  const header = button.closest('header');
  const content = header?.parentElement.querySelector(':scope > .content:not(.purchase-content)');
  if (!content) return;
  let panel = document.getElementById('purchase-panel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'purchase-panel';
    panel.className = 'content purchase-content';
    panel.setAttribute('aria-labelledby', 'purchase-heading');
    panel.innerHTML = `
      <div class="card purchase-card">
        <button type="button" class="action purchase-back">← Tagasi muutma</button>
        <h1 id="purchase-heading" tabindex="-1">Telli oma koduleht</h1>
        <p>Ühekordne hind: <strong>27,99 €</strong></p>
        <p id="purchase-demo-note" class="purchase-demo-note">Demovorm. Andmeid ei saadeta ja makset ei võeta.</p>
        <form class="purchase-form" aria-describedby="purchase-demo-note">
          <fieldset class="purchase-domain">
            <legend>Kas sul on domeen juba olemas?</legend>
            <div class="purchase-domain-choices">
              <label><input type="radio" name="hasDomain" value="yes" required> Jah</label>
              <label><input type="radio" name="hasDomain" value="no" required> Ei</label>
            </div>
            <div class="purchase-domain-address" hidden>
              <label for="purchase-domain-name">Domeeni aadress</label>
              <input id="purchase-domain-name" name="domain" type="text" inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="260" placeholder="minuettevote.ee" aria-describedby="purchase-domain-help" disabled>
              <small id="purchase-domain-help">Seda aadressi läheb vaja hiljem domeeni omandi kinnitamiseks.</small>
            </div>
          </fieldset>
          <fieldset class="purchase-details" hidden disabled>
            <legend>Tellija andmed</legend>
            <div class="purchase-details-grid">
              <label>Sinu nimi <input name="name" autocomplete="name" required maxlength="120"></label>
              <label>E-posti aadress <input type="email" name="email" autocomplete="email" required maxlength="254"></label>
              <label>Ettevõtte nimi (valikuline) <input name="company" autocomplete="organization" maxlength="160"></label>
              <label>Telefon (valikuline) <input type="tel" name="phone" autocomplete="tel" maxlength="40"></label>
            </div>
            <button type="submit" class="action purchase-action">Kontrolli tellimuse andmeid</button>
          </fieldset>
          <div class="purchase-buttons">
            <button type="button" class="action purchase-backup">Laadi alla oma töö varukoopia</button>
          </div>
          <p class="purchase-status" role="status"></p>
        </form>
      </div>`;
    content.after(panel);
    const form = panel.querySelector('form');
    const status = panel.querySelector('.purchase-status');
    const domain = form.querySelector('#purchase-domain-name');
    const domainAddress = form.querySelector('.purchase-domain-address');
    const details = form.querySelector('.purchase-details');
    const updateDomainFields = () => {
      const answer = form.querySelector('[name="hasDomain"]:checked')?.value;
      const needsDomain = answer === 'yes';
      domainAddress.hidden = domain.disabled = !needsDomain;
      domain.required = needsDomain;
      domain.setCustomValidity('');
      details.hidden = details.disabled = !answer;
    };
    form.querySelectorAll('[name="hasDomain"]').forEach(radio =>
      radio.addEventListener('change', updateDomainFields));
    updateDomainFields();
    domain.addEventListener('input', () => domain.setCustomValidity(''));
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!domain.disabled) {
        const name = parsePurchaseDomain(domain.value);
        if (!name) {
          domain.setCustomValidity('Sisesta domeeni aadress, näiteks minuettevote.ee.');
          domain.reportValidity();
          return;
        }
        domain.value = name;
      }
      status.textContent = 'Andmed on vormis olemas. Tellimust ei esitatud: makselahendus pole ühendatud.';
    });
    form.addEventListener('input', () => { status.textContent = ''; });
    panel.querySelector('.purchase-backup').addEventListener('click', async event => {
      const backup = event.currentTarget;
      backup.disabled = true;
      const exported = await exportJSON();
      backup.disabled = false;
      status.textContent = exported ? 'Varukoopia allalaadimine algas.' : 'Varukoopia loomine ebaõnnestus. Proovi uuesti.';
    });
    panel.querySelector('.purchase-back').addEventListener('click', () => {
      panel.hidden = true;
      content.hidden = false;
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    });
  }
  content.hidden = true;
  panel.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  panel.querySelector('h1').focus({preventScroll: true});
  panel.scrollIntoView({block: 'start'});
}

// Validate the address format only; ownership verification happens separately.
function parsePurchaseDomain(value) {
  const name = value.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
  if (!name || /[\s\/\\:@?#%]/u.test(name)) return '';
  try {
    const host = new URL('https://' + name).hostname.toLowerCase().replace(/\.$/, '');
    if (host.length > 253) return '';
    const labels = host.split('.');
    if (labels.length < 2 || !/[a-z]/.test(labels.at(-1))) return '';
    return labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ? host : '';
  } catch {
    return '';
  }
}
