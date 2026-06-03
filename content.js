(function () {
  const BTN_ID = 'trmnl-intercom-edit-btn';
  let restoreTimer = null;

  function ensureButton() {
    let btn = document.getElementById(BTN_ID);
    if (!btn) {
      btn = document.createElement('button');
      btn.id = BTN_ID;
      btn.type = 'button';
      btn.textContent = '✎ Edit in Intercom';
      btn.addEventListener('click', onClick);
      document.body.appendChild(btn);
    }
    return btn;
  }

  function updateVisibility() {
    const btn = ensureButton();
    btn.style.display = isArticlePath(location.pathname) ? 'block' : 'none';
  }

  async function onClick() {
    clearTimeout(restoreTimer);
    const btn = ensureButton();
    const original = '✎ Edit in Intercom';
    btn.disabled = true;
    btn.textContent = 'Opening…';
    try {
      const res = await fetch(location.href, { credentials: 'same-origin' });
      if (!res.ok) throw new Error('FETCH_FAILED_' + res.status);
      const html = await res.text();
      const url = buildEditorUrl(html);
      window.open(url, '_blank', 'noopener');
      btn.textContent = original;
    } catch (e) {
      console.error('[Edit in Intercom]', e);
      btn.textContent = "Couldn't find article ID";
      restoreTimer = setTimeout(function () {
        btn.textContent = original;
      }, 2500);
    } finally {
      btn.disabled = false;
    }
  }

  // Re-evaluate the button on client-side navigation (Next.js SPA routing).
  function onLocationChange() {
    updateVisibility();
  }
  if (!history._trmnlPatched) {
    history._trmnlPatched = true;
    ['pushState', 'replaceState'].forEach(function (method) {
      const original = history[method];
      history[method] = function () {
        const result = original.apply(this, arguments);
        window.dispatchEvent(new Event('trmnl-locationchange'));
        return result;
      };
    });
  }
  window.addEventListener('popstate', onLocationChange);
  window.addEventListener('trmnl-locationchange', onLocationChange);

  updateVisibility();
})();
