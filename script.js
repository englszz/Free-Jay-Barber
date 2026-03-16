  // ── Scroll reveal ──
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObs.observe(el));

  // ── Smooth nav ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── Lightbox ──
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const lb       = document.getElementById('lightbox');
  const lbName   = document.getElementById('lbName');
  const lbType   = document.getElementById('lbType');
  const lbIcon   = document.getElementById('lbIcon');
  const lbCounter= document.getElementById('lbCounter');
  const lbClose  = document.getElementById('lbClose');
  const lbPrev   = document.getElementById('lbPrev');
  const lbNext   = document.getElementById('lbNext');
  let current = 0;

  function openLightbox(idx) {
    current = idx;
    updateLightbox();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    const card = cards[current];
    lbName.textContent   = card.dataset.name;
    lbType.textContent   = card.dataset.type;
    lbIcon.textContent   = card.dataset.icon;
    lbCounter.textContent = `${current + 1} / ${cards.length}`;
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', () => openLightbox(i));
  });

  lbClose.addEventListener('click', closeLightbox);

  lbPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    current = (current - 1 + cards.length) % cards.length;
    updateLightbox();
  });

  lbNext.addEventListener('click', (e) => {
    e.stopPropagation();
    current = (current + 1) % cards.length;
    updateLightbox();
  });

  // Close on backdrop click
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')  { current = (current - 1 + cards.length) % cards.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { current = (current + 1) % cards.length; updateLightbox(); }
  });

  // Touch swipe support
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      current = dx < 0
        ? (current + 1) % cards.length
        : (current - 1 + cards.length) % cards.length;
      updateLightbox();
    }
  });

  const buttons = document.querySelectorAll(".plan-btn");

buttons.forEach(button => {

  button.addEventListener("click", async () => {

    const plan = button.dataset.plan;

    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ plan: plan })
    });

    const data = await response.json();

    window.location.href = data.url;

  });

});