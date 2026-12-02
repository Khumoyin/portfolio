// Kichik ekranda menyuni boshqarish; JS bo‘lmasa havolalar ochiq qoladi.
const menuButton = document.querySelector('#menu-toggle');
const menuLinks = document.querySelector('#nav-links');
const mobile = window.matchMedia('(max-width: 760px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (menuButton && menuLinks) {
  document.documentElement.classList.add('js-ready');
  menuButton.hidden = false;

  const setMenuOpen = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  mobile.addEventListener('change', () => setMenuOpen(false));

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setMenuOpen(false);
      history.pushState(null, '', `#${id}`);
      target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    });
  });
}

// Namuna forma: ma’lumot yuborilmaydi va maydonlar o‘chirilmaydi.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
if (contactForm && formStatus) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = false;
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    formStatus.textContent = 'Rahmat! Bu demo forma; xabaringiz hech qayerga yuborilmadi.';
  });
  contactForm.addEventListener('input', () => { formStatus.textContent = ''; });
}
