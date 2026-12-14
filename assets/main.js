document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.links');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.textContent = isOpen ? 'Close' : 'Menu';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu';
    }));
  }

  const form = document.querySelector('#enquiry');
  if (form) {
    const cfg = Object.assign({ email: 'hello@willowvalemedia.com', formEndpoint: '', paymentLinks: {} }, window.WVM_CONFIG || {});
    const PKG = {
      Sprout: 'Sprout: $600 one-off (up to 5 pages)',
      Grove: 'Grove: $1,200 + $150/month (up to 10 pages, ongoing care)',
      Canopy: 'Canopy: from $2,500, custom quote',
      'Not sure yet': 'No package chosen yet. We will recommend one.'
    };
    const summary = document.querySelector('#ordersum');
    const status = document.querySelector('#formstatus');
    const send = document.querySelector('#send');
    const chosen = () => (form.querySelector('input[name="package"]:checked') || {}).value || 'Not sure yet';
    const showSummary = () => { summary.textContent = 'Selected: ' + PKG[chosen()]; };
    const wanted = new URLSearchParams(location.search).get('package');
    const preset = form.querySelector('input[name="package"][value="' + wanted + '"]');
    if (preset) preset.checked = true;
    form.querySelectorAll('input[name="package"]').forEach(r => r.addEventListener('change', showSummary));
    showSummary();

    const mailtoFor = (d) => {
      const body = ['Name: ' + d.name, 'Email: ' + d.email, 'Business: ' + (d.business || 'Not provided'),
        'Package: ' + PKG[d.package], 'Services: ' + (d.services || 'Not specified'), '', 'Project details:', d.message || 'Not provided'].join('\n');
      return 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('Website enquiry (' + d.package + ') from ' + d.name) + '&body=' + encodeURIComponent(body);
    };
    const done = (d, viaEmail) => {
      const parts = [document.createTextNode(viaEmail
        ? 'Your email draft is ready. Review it and press Send. If it did not open, ' : 'Thanks, your enquiry has been sent. We aim to reply within two working days. ')];
      if (viaEmail) { const a = document.createElement('a'); a.href = mailtoFor(d); a.textContent = 'open the email draft directly'; parts.push(a, document.createTextNode('.')); }
      const pay = (cfg.paymentLinks || {})[d.package];
      if (pay) { const p = document.createElement('p'); const a = document.createElement('a'); a.className = 'btn'; a.href = pay; a.rel = 'noopener'; a.textContent = 'Pay securely to get started'; p.append(a); parts.push(p); }
      status.replaceChildren(...parts);
    };
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const f = new FormData(form);
      const d = { name: f.get('name'), email: f.get('email'), business: f.get('business'), package: chosen(),
        services: f.getAll('service').join(', '), message: f.get('message') };
      if (f.get('website')) { form.reset(); showSummary(); done(d, false); return; }
      const sb = cfg.supabaseUrl && cfg.supabaseAnonKey;
      if (!cfg.formEndpoint && !sb) { done(d, true); location.href = mailtoFor(d); return; }
      send.disabled = true; send.textContent = 'Sending...';
      try {
        const res = sb
          ? await fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/rest/v1/enquiries', {
              method: 'POST',
              headers: Object.assign({ 'Content-Type': 'application/json', apikey: cfg.supabaseAnonKey, Prefer: 'return=minimal' }, cfg.supabaseAnonKey.startsWith('eyJ') ? { Authorization: 'Bearer ' + cfg.supabaseAnonKey } : {}),
              body: JSON.stringify({ name: d.name, email: d.email, business: d.business || null, package: d.package, services: d.services || null, message: d.message || null })
            })
          : await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!res.ok) throw new Error('bad status');
        form.reset(); showSummary(); done(d, false);
      } catch (e) {
        status.textContent = 'Sorry, that did not send. Opening an email draft instead.'; done(d, true); location.href = mailtoFor(d);
      } finally { send.disabled = false; send.textContent = 'Send enquiry'; }
    });
  }

  const stage = document.querySelector('#demo-stage');
  document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => {
    if (stage) stage.classList.toggle('is-mobile', btn.dataset.view === 'mobile');
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  }));

  document.querySelectorAll('.copyright').forEach(el => {
    el.textContent = `© ${new Date().getFullYear()} Willow Vale Media. All rights reserved.`;
  });
});
