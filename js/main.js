/* ============================================================
   ZACHOMOTERE — Private NGO
   Global Scripts
   ============================================================ */

// ─── SCROLL REVEAL ───
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(
    '.area-card, .story-card, .involve-card, .impact-num-card, .team-card, .program-card, .value-card'
  ).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ─── ACTIVE NAV LINK ───
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('nav ul a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

// ─── DONATE AMOUNT BUTTONS ───
function setActive(btn) {
  document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const amount = btn.textContent === 'Custom' ? '' : btn.textContent;
  const donateBtn = document.querySelector('.donate-btn-main');
  if (donateBtn) {
    donateBtn.textContent = amount ? `Donate ${amount} →` : 'Enter Custom Amount →';
  }
}
