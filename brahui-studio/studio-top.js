/* The header of every studio page, put where its script tag stands: <script src="studio-top.js" data-page="words">.
   Opened by double-click there is no server beside the page, so the links go to where the studio usually runs. */
(()=>{const me=document.currentScript,home=location.protocol.startsWith('http')?'':'http://localhost:4310/';
const pages=[['translate','translator.html','Translate'],['words','review.html','Words'],['verbs','verbs.html','Verbs'],['record','record.html','Record']];
me.insertAdjacentHTML('beforebegin',`
<svg hidden aria-hidden="true">
  <symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V6a2 2 0 0 1 2-2h9v1"/></symbol>
  <symbol id="i-yes" viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></symbol>
  <symbol id="i-no" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></symbol>
  <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8.5v.01"/></symbol>
</svg>
<header class="top">
  <div>
    <a class="brand" href="${home}translator.html">
      <svg viewBox="0 0 36 36" aria-hidden="true"><path fill="var(--act)" d="M18 1 35 18 18 35 1 18z"/><path fill="var(--card)" d="m18 8 10 10-10 10L8 18z"/><path fill="var(--ok)" d="m18 12 6 6-6 6-6-6z"/><path fill="var(--card)" d="m18 16 2 2-2 2-2-2z"/></svg>
      <span><b>Brahui studio</b><span class="nast" lang="ur" dir="rtl">براہوئی</span></span>
    </a>
    <nav aria-label="Studio pages">${pages.map(([id,file,name])=>`<a href="${home}${file}"${id===me.dataset.page?' aria-current="page"':''}>${name}</a>`).join('')}</nav>
  </div>
  <svg class="band" aria-hidden="true"><defs><pattern id="stitch" width="24" height="12" patternUnits="userSpaceOnUse"><path fill="var(--t1)" d="M0 0h24v12H0z"/><path fill="var(--t2)" d="m12 1 5 5-5 5-5-5zM0 1l5 5-5 5zm24 0-5 5 5 5z"/><path fill="var(--t3)" d="m12 3.5 2.5 2.5L12 8.5 9.5 6z"/><path fill="var(--t1)" d="m0 3.5 2.5 2.5L0 8.5zm24 0L21.5 6 24 8.5z"/></pattern></defs><rect width="100%" height="12" fill="url(#stitch)"/></svg>
</header>`)})();
