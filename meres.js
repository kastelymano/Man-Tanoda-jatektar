(() => {
  const root = 'https://kastelymano.github.io/Man-Tanoda-jatektar/';
  if (!location.href.startsWith(root) || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const mobile = /Mobile|Android|iPhone|iPad/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function count(event) {
    fetch('https://mano-tanoda-meres-kastelymano.pithymile33.chatgpt.site/count', {
      method:'POST', mode:'no-cors', credentials:'omit', referrerPolicy:'origin',
      keepalive:true, body:[page,event,mobile?'m':'d'].join('/')
    }).catch(()=>{});
  }
  // Csak a tényleges befejezéskor, nem a jutalom megjelenítésekor.
  window.tanodaBefejezes = () => count('done');
  const nav = performance.getEntriesByType('navigation')[0];
  count(!document.referrer.startsWith(root) && (!nav || nav.type==='navigate') ? 'entry' : 'view');
})();
