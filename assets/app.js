(() => {
  const q = (s, p = document) => p.querySelector(s);
  const qa = (s, p = document) => [...p.querySelectorAll(s)];

  const setFocusTrap = (container, active) => {
    if (!active) return;
    const focusable = qa('a,button,input,[tabindex]:not([tabindex="-1"])', container).filter(el => !el.disabled);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    container.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  };

  qa('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });
  document.addEventListener('click', e => {
    qa('.lang-dropdown').forEach(drop => {
      if (!drop.contains(e.target)) drop.classList.remove('open');
    });
  });

  const drawer = q('#mobileDrawer');
  const openBtn = q('#burgerBtn');
  const closeBtn = q('#drawerClose');
  if (drawer && openBtn && closeBtn) {
    const open = () => { drawer.classList.add('open'); document.body.classList.add('nav-open'); closeBtn.focus(); };
    const close = () => { drawer.classList.remove('open'); document.body.classList.remove('nav-open'); openBtn.focus(); };
    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    q('.drawer-backdrop', drawer).addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) close(); });
    setFocusTrap(drawer, true);
  }

  qa('.faq-item').forEach(item => {
    q('.faq-q', item).addEventListener('click', () => {
      qa('.faq-item').forEach(other => other !== item && other.classList.remove('open'));
      item.classList.toggle('open');
    });
  });

  const modal = q('#privacyModal');
  if (modal) {
    const openers = qa('[data-open-privacy]');
    const closer = () => { modal.classList.remove('open'); document.body.classList.remove('modal-open'); };
    openers.forEach(link => link.addEventListener('click', e => { e.preventDefault(); modal.classList.add('open'); document.body.classList.add('modal-open'); q('.close-icon', modal).focus(); }));
    qa('[data-close-modal]', modal).forEach(btn => btn.addEventListener('click', closer));
    modal.addEventListener('click', e => { if (e.target === modal) closer(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closer(); });
    setFocusTrap(modal, true);
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.16 });
  qa('[data-animate]').forEach(el => io.observe(el));
})();
