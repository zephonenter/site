// ── BURGER MENU ──
const burger = document.querySelector('.burger');
const drawer = document.querySelector('.nav-drawer');

if (burger && drawer) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    drawer.classList.toggle('open');
  });
  // close on outside click
  document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !drawer.contains(e.target)) {
      burger.classList.remove('open');
      drawer.classList.remove('open');
    }
  });
  // highlight active
  const links = drawer.querySelectorAll('a');
  links.forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
  });
}

// ── MODAL ──
const overlay   = document.querySelector('.modal-overlay');
const btnReq    = document.querySelector('.btn-request');
const modalClose = document.querySelector('.modal-close');

function openModal() {
  if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal() {
  if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
}

if (btnReq)    btnReq.addEventListener('click', openModal);
if (modalClose) modalClose.addEventListener('click', closeModal);
if (overlay)   overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ── FORM SUBMIT ──
const form = document.querySelector('.modal-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Sent! ✓';
    btn.style.background = 'linear-gradient(135deg, #00C896, #00A87A)';
    setTimeout(() => { closeModal(); btn.textContent = 'Send Request'; btn.style.background = ''; }, 1800);
  });
}

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .step, .team-card, .contact-card, .stat-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
