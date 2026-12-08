/* FOXPIPO v0.17.3.3 — articles on the home page (featured card + moving archive) and the article reader
   file: js/ui/articles.js   styles: css/articles.css   views: views/articles.view.js   content: content/articles/ (+ live loader js/ui/content-loader.js)
   Add an article with NO code change: put  NN-name.<image>  and  NN-name.txt  in content/articles/ (docs/CONTENT.md).
   v0.17.3.3:
   - the FEATURED article is chosen automatically = newest real publish date (date= in the .txt); equal dates -> higher number wins (stable). Never fixed by hand.
   - status=draft (or hidden / deleted) in the .txt keeps an article off the site completely.
   - the featured article is never repeated in the archive; the archive is newest -> oldest, two cards visible at a time, drifting left -> right (CSS animation only).
     The loop is used only when there are enough cards (ART_LOOP_MIN); with fewer, the archive is a plain still row. Cards are never duplicated to "fake" content:
     the second copy needed for a seamless loop is aria-hidden / not focusable and exists only while the animation runs. */
const ART_LOOP_MIN=3;
function artTime(a){const m=String(a&&a.date||'').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);return m?Date.UTC(+m[1],+m[2]-1,+m[3]):0}
function artPublished(a){return!/^(draft|hidden|deleted|off|no|false|0)$/i.test(String(a&&a.status||'').trim())}
function artList(){const A=(FP.content&&FP.content.articles)||[];return A.filter(artPublished).sort((a,b)=>artTime(b)-artTime(a)||b.n-a.n)}
function artText(a){const x=a[lang]||{},fa=a.fa||a.en||{};return{title:x.title||fa.title||a.name,summary:x.summary||fa.summary||'',body:x.body||fa.body||''}}
function artDate(s){if(!s)return'';try{const d=new Date(s+'T12:00:00');if(isNaN(d))return s;return d.toLocaleDateString(lang==='fa'?'fa-IR':lang==='ar'?'ar':'en-US',{year:'numeric',month:'long',day:'numeric'})}catch(e){return s}}
function artHtml(src){
  const out=[];let ul=false;
  String(src||'').split('\n').forEach(raw=>{
    const s=raw.trim();
    if(!s){if(ul){out.push('</ul>');ul=false}return}
    if(s.startsWith('## ')){if(ul){out.push('</ul>');ul=false}out.push('<h3>'+esc(s.slice(3))+'</h3>');return}
    if(s.startsWith('- ')){if(!ul){out.push('<ul>');ul=true}out.push('<li>'+esc(s.slice(2))+'</li>');return}
    if(ul){out.push('</ul>');ul=false}
    out.push('<p>'+esc(s)+'</p>');
  });
  if(ul)out.push('</ul>');
  return out.join('');
}
function artCard(a,clone){
  const x=artText(a);
  return`<button class="art-card" type="button" data-art="${a.n}"${clone?' tabindex="-1" aria-hidden="true"':''}>${a.image?`<img src="${esc(a.image)}" alt="${clone?'':esc(x.title)}" loading="lazy" decoding="async" width="1200" height="675" />`:'<span class="art-noimg"></span>'}<span class="art-ct"><b>${esc(x.title)}</b><small>${esc(artDate(a.date))}</small></span></button>`;
}
function renderArticles(){
  const box=$('homeArticles');if(!box)return;
  const L=artList();
  if(!L.length||!FP.config.app.articlesOnHome){box.innerHTML='';return}
  const f=L[0],ft=artText(f),rest=L.slice(1),loop=rest.length>=ART_LOOP_MIN;
  box.innerHTML=`<h2 class="art-h" id="artHomeTitle">${esc(t('art_title'))}</h2>
    <article class="art-feat" data-art="${f.n}">
      ${f.image?`<img class="art-img" src="${esc(f.image)}" alt="${esc(ft.title)}" loading="lazy" decoding="async" width="1200" height="675" />`:''}
      <div class="art-body"><span class="art-tag"><i class="art-new">NEW</i>${esc(t('art_latest'))}</span><h3 class="art-title">${esc(ft.title)}</h3>
        <p class="art-sum">${esc(ft.summary)}</p><span class="art-date">${esc(artDate(f.date))}</span>
        <button class="btn hero-cta" type="button" data-art="${f.n}">${esc(t('art_read'))}</button></div>
    </article>
    <div class="art-arch"><h2 class="art-h">${esc(t('art_archive'))}</h2>
      ${rest.length?`<div class="art-marq${loop?' is-loop':''}" id="artMarq" dir="ltr" style="--dur:${Math.max(24,rest.length*7)}s"><div class="art-track">${rest.map(a=>artCard(a,false)).join('')}${loop?rest.map(a=>artCard(a,true)).join(''):''}</div></div>`:`<p class="art-empty">${esc(t('art_empty'))}</p>`}
    </div>`;
}
function openArticle(n){
  const a=artList().find(x=>x.n===Number(n));if(!a)return;
  const x=artText(a);
  $('artReader').innerHTML=`${a.image?`<img class="art-img" src="${esc(a.image)}" alt="${esc(x.title)}" width="1200" height="675" />`:''}<div class="art-in"><h1>${esc(x.title)}</h1><span class="art-date" style="margin:0 0 12px">${esc(artDate(a.date))}</span>${artHtml(x.body)}</div>`;
  $('artReader').dataset.n=a.n;
  show('article');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-art]');if(b&&b.closest('#homeArticles'))openArticle(b.dataset.art)});
function refreshArticleView(){const r=$('artReader');if(r&&r.dataset.n&&!$('view-article').hidden)openArticle(r.dataset.n)}

/* archive: hover pauses (CSS). Touch: the finger freezes the drift and the strip becomes a normal swipeable row; ~2 s after the finger leaves, the drift resumes from where it stopped.
   These handlers run only on touch / scroll events — nothing runs per frame. */
(function(){
  let tm=0,down=false;
  const mq=e=>{const m=e.target&&e.target.closest?e.target.closest('.art-marq.is-loop'):null;return m};
  function freeze(m){if(m.classList.contains('man'))return;const tr=m.firstElementChild,tx=new DOMMatrix(getComputedStyle(tr).transform).m41;m.classList.add('man');m.scrollLeft=-tx}
  function resume(m){const tr=m.firstElementChild,W=tr.scrollWidth/2,dur=parseFloat(m.style.getPropertyValue('--dur'))||30;if(!W)return;const sl=((m.scrollLeft%W)+W)%W;m.classList.remove('man');tr.style.animationDelay=(-(1-sl/W)*dur)+'s';m.scrollLeft=0}
  function arm(m){clearTimeout(tm);tm=setTimeout(()=>{if(!down&&m.classList.contains('man'))resume(m)},2200)}
  document.addEventListener('touchstart',e=>{const m=mq(e);if(!m)return;down=true;clearTimeout(tm);freeze(m)},{passive:true});
  const up=e=>{const m=mq(e)||document.querySelector('.art-marq.man');down=false;if(m)arm(m)};
  document.addEventListener('touchend',up,{passive:true});document.addEventListener('touchcancel',up,{passive:true});
  document.addEventListener('scroll',e=>{const m=e.target&&e.target.classList&&e.target.classList.contains('art-marq')?e.target:null;if(m&&m.classList.contains('man')&&!down)arm(m)},{capture:true,passive:true});
})();

FP.mod('js/ui/articles.js');
