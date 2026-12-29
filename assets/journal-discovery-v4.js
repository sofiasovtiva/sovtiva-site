/* Sovtiva Editorial 05: progressive search and reading layouts. No calls or tracking. */
(() => {
 'use strict';
 const tools=document.getElementById('discovery-tools'),search=document.getElementById('discovery-search'),
 count=document.getElementById('discovery-count'),surprise=document.getElementById('discovery-surprise'),
 empty=document.getElementById('discovery-empty');
 if(!tools||!search||!count||!surprise||!empty)return;
 const ids=['videos','latest','guides','ai-services','partner-desk'];
 const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
 const cards=sections.flatMap(section=>Array.from(section.querySelectorAll('.cards .card')).map(card=>({
  card,group:section.id,text:((card.textContent||'')+' '+(card.dataset.articleSearch||'')).toLocaleLowerCase(),languages:(card.dataset.articleLanguages||'').split(' '),
  links:Array.from(card.querySelectorAll('a[href^="/journal/"]')),link:card.querySelector('a[href^="/journal/"]')
 })));
 if(!cards.length)return;
 const buttons=Array.from(tools.querySelectorAll('[data-journal-filter]'));
 const viewButtons=Array.from(tools.querySelectorAll('[data-journal-view]'));
 const languageButtons=Array.from(tools.querySelectorAll('[data-journal-language]')); let active='all',language='all',visible=[];
 const shelf=document.getElementById('videos'),more=document.getElementById('videos-more'); let expanded=false;
 function update(){
  const q=search.value.trim().toLocaleLowerCase();
  visible=cards.filter(item=>{
   const match=(active==='all'||item.group===active)&&(language==='all'||item.languages.includes(language))&&(!q||item.text.includes(q));
   item.card.hidden=!match; return match;
  });
  if(shelf&&more){const short=!expanded&&active==='all'&&language==='all'&&!q;shelf.classList.toggle('is-short',short);more.hidden=!short;}
  sections.forEach(s=>s.hidden=!visible.some(item=>item.group===s.id));
  count.textContent=(document.documentElement.lang||'en').startsWith('es')?visible.length+(visible.length===1?' artículo para explorar':' artículos para explorar'):visible.length+(visible.length===1?' story':' stories')+' to explore';
  empty.hidden=visible.length!==0;
  surprise.disabled=!visible.some(item=>item.link);
 }
 if(more)more.addEventListener('click',()=>{expanded=true;const first=Array.from(shelf.querySelectorAll('.card')).find(c=>!c.offsetParent);update();const link=first&&first.querySelector('a:not([tabindex])');if(link)link.focus();});
 const localized=()=>{
  const spanish=(document.documentElement.lang||'en').toLowerCase().startsWith('es');
  const labels=spanish?{all:'Todo',videos:'De nuestros videos',latest:'Recientes',guides:'Guías', 'ai-services':'IA y sistemas','partner-desk':'Partners'}:{all:'Everything',videos:'From our videos',latest:'Latest',guides:'Field guides','ai-services':'AI & systems','partner-desk':'Partner desk'};
  buttons.forEach(b=>{b.textContent=labels[b.dataset.journalFilter]||b.textContent;});
  languageButtons.forEach(b=>{b.textContent=b.dataset.journalLanguage==='all'?(spanish?'Todos los idiomas':'All languages'):b.dataset.journalLanguage==='en'?'English':'Español';});
  viewButtons.forEach(b=>{b.textContent=spanish?(b.dataset.journalView==='list'?'Lista':'Tarjetas'):(b.dataset.journalView==='list'?'List':'Cards');});
  search.placeholder=spanish?'Busca un tema, idea o tecnología…':'Search a topic, idea or technology…';
  surprise.textContent=spanish?'Sorpréndeme ↗':'Surprise me ↗';
  empty.textContent=spanish?'No encontramos coincidencias. Prueba otra frase o selecciona Todo.':'No stories match that search. Try another phrase or choose Everything.';
 };
 const langObserver=new MutationObserver(()=>{localized();update();});
 langObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 localized();
 tools.hidden=false;
 buttons.forEach(b=>b.addEventListener('click',()=>{
  active=b.dataset.journalFilter;
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
  update();
 }));
 languageButtons.forEach(b=>b.addEventListener('click',()=>{language=b.dataset.journalLanguage;languageButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));update();}));
 viewButtons.forEach(b=>b.addEventListener('click',()=>{
   const list=b.dataset.journalView==='list';
   document.body.classList.toggle('journal-list-view',list);
   viewButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
 }));
 search.addEventListener('input',update);
 search.addEventListener('keydown',e=>{if(e.key==='Escape'){search.value='';update();}});
 surprise.addEventListener('click',()=>{
  const hits=visible.filter(item=>item.link);
  if(!hits.length)return;
  const pick=hits[Math.floor(Math.random()*hits.length)];const chosen=language==='all'?pick.link:pick.links.find(a=>{const lang=a.getAttribute('lang');if(lang)return lang===language;return language==='es'?a.pathname.endsWith('/es/'):!a.pathname.endsWith('/es/');});window.location.assign((chosen||pick.link).href);
 });
 update();
})();