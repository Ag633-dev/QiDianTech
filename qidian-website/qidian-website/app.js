const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];const menu=$('.menu'),nav=$('#navigation');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});$('#year').textContent=new Date().getFullYear();document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
if($('#product-search')){const filter=()=>{let n=0;for(const c of $$('.products .card')){c.hidden=!(c.textContent.toLowerCase().includes($('#product-search').value.toLowerCase())&&(!$('#product-category').value||c.querySelector('.category').textContent===$('#product-category').value));if(!c.hidden)n++}$('#product-count').textContent=n+' products found'};$('#product-search').addEventListener('input',filter);$('#product-category').addEventListener('change',filter);filter()}
if($('#workload'))$('#workload').addEventListener('change',e=>{for(const r of $$('tbody tr'))r.hidden=!!e.target.value&&r.cells[0].textContent!==e.target.value;$('#compute-enquire').href='contact.html?provider=aws&product='+encodeURIComponent('Amazon EC2 '+e.target.value)});
if($('#faq-search')){const f=()=>{let n=0;for(const d of $$('.faq details')){d.hidden=!d.textContent.toLowerCase().includes($('#faq-search').value.toLowerCase());if(!d.hidden)n++}$('#faq-count').textContent=n+' questions found'};$('#faq-search').addEventListener('input',f);f()}
if($('#enquiry')){const form=$('#enquiry'),product=new URLSearchParams(location.search).get('product');const provider=new URLSearchParams(location.search).get('provider');if(provider&&[...$('#service').options].some(o=>o.value===provider))$('#service').value=provider;if(product)$('#message').value='Interested in: '+product+'\n';const body=()=>{const d=new FormData(form);return ['Name: '+d.get('name'),'Email: '+d.get('email'),'Company: '+d.get('company'),'Service: '+$('#service').selectedOptions[0].textContent,'','Requirements:',d.get('message')].join('\n')};const status=t=>{$('#enquiry-status').hidden=false;$('#enquiry-status').textContent=t};form.addEventListener('submit',e=>{e.preventDefault();status('Your email application will open. Send the message there to submit your enquiry.');location.href='mailto:sales@xinqidian.co?subject='+encodeURIComponent('Cloud services enquiry - '+$('#service').selectedOptions[0].textContent)+'&body='+encodeURIComponent(body())});$('#copy-enquiry').addEventListener('click',async()=>{if(!form.reportValidity())return;try{await navigator.clipboard.writeText(body());status('Enquiry copied. Send it to sales@xinqidian.co.')}catch{status('Clipboard unavailable. Use the compose email button instead.')}})}
const closeDrops=()=>{$$('.dropdown').forEach(d=>{d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false')})};$$('.dropbtn').forEach(b=>b.addEventListener('click',()=>{const d=b.parentElement,was=d.classList.contains('open');closeDrops();if(!was){d.classList.add('open');b.setAttribute('aria-expanded','true')}}));document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))closeDrops()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=$('.dropdown.open .dropbtn');closeDrops();if(active)active.focus()}});
if($('#traffic')){const estimate=()=>{const t=Math.max(0,Number($('#traffic').value)||0),r=Number($('#cache-rate').value);$('#cache-label').textContent=r+'%';$('#edge-total').textContent=(t*r/100).toLocaleString(undefined,{maximumFractionDigits:2})+' GB';$('#origin-total').textContent=(t*(1-r/100)).toLocaleString(undefined,{maximumFractionDigits:2})+' GB'};$('#traffic').addEventListener('input',estimate);$('#cache-rate').addEventListener('input',estimate);estimate()}

// Direct WhatsApp contact link.
const whatsapp = document.createElement('a');
whatsapp.href = 'https://wa.me/85268561065?text=' + encodeURIComponent('Hello Qidian Tech, I would like to enquire about your services.');
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
whatsapp.setAttribute('aria-label', 'Contact Qidian Tech on WhatsApp (opens in a new tab)');
whatsapp.title = 'Chat on WhatsApp';
whatsapp.style.cssText = 'position:fixed;right:22px;bottom:22px;right:max(22px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));z-index:9999;width:62px;height:62px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#25D366;color:white;box-shadow:0 5px 20px #0b1f3a35;transition:transform .18s ease;text-decoration:none;';
whatsapp.innerHTML = `<svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.148-.174.198-.298.297-.496.1-.199.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.003-5.45 4.438-9.884 9.888-9.884a9.82 9.82 0 0 1 6.987 2.898 9.83 9.83 0 0 1 2.894 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.89 11.89 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"/></svg>`;
whatsapp.addEventListener('mouseenter', () => whatsapp.style.transform = 'scale(1.08)');
whatsapp.addEventListener('mouseleave', () => whatsapp.style.transform = '');
document.body.append(whatsapp);

// CDN pricing: approved rates can be updated in cdn.html data-price attributes.
const CDN_ANNUAL_DISCOUNT = 0.20;
if ($('#cdn-region') && $('#cdn-period')) {
 const money = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 const updateCDN = () => {
  const period = $('#cdn-period').value, annual = period === 'Annually';
  $$('.billing-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.period === period)));
  $$('.cdn-buy').forEach(a => {
   const d = a.dataset, card = a.closest('.cdn-plan'), base = Number(d.price), custom = !d.price;
   const rate = annual ? base * (1-CDN_ANNUAL_DISCOUNT) : base;
   const total = annual ? rate*12 : rate;
   if (!custom) {
    card.querySelector('[data-price]').textContent = money(rate);
    card.querySelector('[data-billed]').textContent = money(total) + (annual?' billed annually':' billed monthly');
    const saving=card.querySelector('[data-saving]'); saving.hidden=!annual;
    saving.textContent=annual?'Save '+money(base*12-total)+' / year':'';
   }
   const msg = `Hello Qidian Tech, I would like to purchase the ${d.name} CDN plan.\nDelivery option: ${$('#cdn-region').value}\nTraffic allowance: ${d.traffic} per month\nDomains: ${d.domains}\nBilling period: ${period}\n${custom?'Pricing: Custom':`Displayed price: USD ${money(total)} ${annual?'per year':'per month'}`}\nPlease confirm final pricing, availability and activation steps.`;
   a.href='https://wa.me/85268561065?text='+encodeURIComponent(msg);
  });
 };
 $$('.billing-switch button').forEach(b=>b.addEventListener('click',()=>{$('#cdn-period').value=b.dataset.period;updateCDN()}));
 $('#cdn-region').addEventListener('change',updateCDN);updateCDN();
}
