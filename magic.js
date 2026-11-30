document.querySelectorAll('.magic-card, .m-card, .edu-card, .t-item, .h-tag, .contact-strip').forEach(card => {
  card.classList.add('magic-card');
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  });
  card.addEventListener('touchmove', e => {
    const t = e.touches;
    const r = card.getBoundingClientRect();
    const x = (t.clientX - r.left) / r.width - 0.5;
    const y = (t.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  }, {passive:true});
  card.addEventListener('touchend', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
  });
});
