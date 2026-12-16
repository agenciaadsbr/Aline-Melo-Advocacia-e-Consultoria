/* Visitas, leads e WhatsApp da LP (Supabase "ADS BR CLIENTES") */
(function () {
  const CFG = window.LP_CONFIG || {};
  const L = Object.assign({}, CFG.leads || {});
  if (window.LP_SITE) L.site = window.LP_SITE; // cada página grava no seu próprio site
  const qs = new URLSearchParams(location.search);

  function post(table, row) {
    if (!L.supabaseUrl || !L.supabaseAnonKey) return Promise.reject(new Error('Supabase não configurado'));
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), L.timeoutMs || 4000);
    return fetch(L.supabaseUrl + '/rest/v1/' + table, {
      method: 'POST',
      headers: {
        apikey: L.supabaseAnonKey,
        Authorization: 'Bearer ' + L.supabaseAnonKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row),
      keepalive: true,
      signal: ctrl.signal
    }).then((r) => { clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); });
  }

  // Origem do lead: UTM > clique de anúncio > site de onde veio > direto
  function origem() {
    const src = qs.get('utm_source'), camp = qs.get('utm_campaign');
    if (src) return camp ? src + ' / ' + camp : src;
    if (qs.get('gclid') || qs.get('gbraid') || qs.get('wbraid')) return 'google ads';
    if (qs.get('fbclid')) return 'meta';
    try {
      const ref = document.referrer && new URL(document.referrer).hostname;
      if (ref && ref !== location.hostname) return ref.replace(/^www\./, '');
    } catch (e) {}
    return 'direto';
  }

  // 1 visita por carregamento
  post('lp_visits', { site: L.site, referrer: document.referrer || null, path: location.pathname + location.search }).catch(() => {});

  // Links de WhatsApp: número configurado, ou levam ao formulário enquanto não houver número
  const num = String(CFG.whatsappNumber || '').replace(/\D/g, '');
  const waUrl = num.length >= 12 ? 'https://wa.me/' + num + '?text=' + encodeURIComponent(CFG.whatsappMessage || '') : null;
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
    if (waUrl) { a.href = waUrl; a.target = '_blank'; a.rel = 'noopener'; }
    else {
      const mobile = !!a.closest('.v-m');
      a.href = mobile ? '#contato-m' : '#contato';
    }
  });

  // Envio do formulário: grava o lead e segue para /redirect (mantendo UTMs)
  window.LP = {
    submit(root, done) {
      const nameEl = root.querySelector('input[autocomplete="name"]');
      const telEl = root.querySelector('input[type="tel"]');
      const btn = root.querySelector('[data-send]');
      const err = root.querySelector('[data-err]');
      const nome = (nameEl.value || '').trim().replace(/\s+/g, ' ');
      const digits = (telEl.value || '').replace(/\D/g, '');
      const show = (m) => { if (err) err.textContent = m; };
      show('');
      if (nome.length < 2) { show('Informe o seu nome.'); nameEl.focus(); return; }
      if (digits.length < 10 || digits.length > 13) { show('Informe um WhatsApp com DDD.'); telEl.focus(); return; }
      if (btn) { btn.disabled = true; btn.textContent = 'Enviando…'; }
      const lead = { site: L.site, nome: nome.slice(0, 120), whatsapp: digits, origem: origem() };
      try { sessionStorage.setItem('lp_lead', JSON.stringify({ nome: nome.split(' ')[0] })); } catch (e) {}
      post('lp_leads', lead)
        .catch((e) => console.error('lead', e))
        .finally(() => { location.href = (window.LP_REDIRECT || '/redirect') + location.search; });
    }
  };

  // Máscara simples de telefone
  document.querySelectorAll('input[type="tel"]').forEach((el) => {
    el.addEventListener('input', () => {
      let d = el.value.replace(/\D/g, '').slice(0, 11);
      if (d.length > 6) el.value = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      else if (d.length > 2) el.value = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      else el.value = d;
    });
  });

  // Menu do celular
  const mb = document.querySelector('[data-menu-btn]'), mp = document.querySelector('[data-menu]');
  if (mb && mp) {
    const set = (open) => { mp.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', () => set(mp.hidden));
    mp.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }
})();
