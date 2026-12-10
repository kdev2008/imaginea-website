{
  // Mobile menu
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Services dropdown (click / tap)
  for (const hm of document.querySelectorAll('.has-menu')) {
    const b = hm.querySelector('button.dd');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = hm.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.addEventListener('click', (e) => {
    for (const hm of document.querySelectorAll('.has-menu.open')) {
      if (!hm.contains(e.target)) { hm.classList.remove('open'); hm.querySelector('button.dd').setAttribute('aria-expanded', 'false'); }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    for (const hm of document.querySelectorAll('.has-menu.open')) hm.classList.remove('open');
    if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // Footer year
  const y = document.getElementById('yr');
  if (y) y.textContent = String(new Date().getFullYear());

  // Contact form: validates, then opens the visitor's email app with the message prepared.
  const form = document.getElementById('contact-form');
  if (form) {
    const err = form.querySelector('.err');
    const status = document.getElementById('form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      const miss = [];
      if (!String(d.name || '').trim()) miss.push('your name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email || '').trim())) miss.push('a valid work email');
      if (!String(d.practice || '').trim()) miss.push('your practice name');
      if (miss.length) { err.textContent = 'Please add ' + miss.join(', ') + '.'; return; }
      err.textContent = '';
      const lines = [
        'Name: ' + d.name,
        'Email: ' + d.email,
        'Phone: ' + (d.phone || '-'),
        'Practice: ' + d.practice,
        'Practice type: ' + (d.type || '-'),
        'Providers / locations: ' + (d.size || '-'),
        'Interested in: ' + (d.service || '-'),
        '',
        String(d.message || '')
      ];
      const body = lines.join('\n');
      const subject = 'Consultation request - ' + d.practice;
      const href = 'mailto:hello@imagineabillingsolutions.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.classList.add('show');
      status.querySelector('pre').textContent = body;
      try { window.location.href = href; } catch (x) { /* email app not available */ }
    });
    const copy = document.getElementById('copy-msg');
    if (copy) copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(status.querySelector('pre').textContent); copy.textContent = 'Copied'; }
      catch (x) { copy.textContent = 'Select the text above to copy'; }
    });
  }
}
{
  // Journey explorer
  const jx = document.querySelector('.jx');
  if (jx) {
    const tabs = [...jx.querySelectorAll('.jx-steps button')];
    const panes = [...jx.querySelectorAll('.jp')];
    const show = (i) => {
      tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      panes.forEach((p, k) => p.classList.toggle('on', k === i));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % tabs.length; show(n); tabs[n].focus(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i - 1 + tabs.length) % tabs.length; show(n); tabs[n].focus(); }
      });
    });
    for (const b of jx.querySelectorAll('.seg button')) {
      b.addEventListener('click', () => {
        jx.dataset.mode = b.dataset.m;
        for (const o of jx.querySelectorAll('.seg button')) { const on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on ? 'true' : 'false'); }
      });
    }
    show(0);
  }
}
