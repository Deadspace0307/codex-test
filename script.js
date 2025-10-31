const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navLinks.setAttribute('data-open', 'false');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.getAttribute('data-open') === 'true';
    navLinks.setAttribute('data-open', String(!isOpen));
    navToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.setAttribute('data-open', 'false');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const form = document.querySelector('.cta__form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');

    const message = document.createElement('div');
    message.className = 'toast';
    message.role = 'status';
    message.ariaLive = 'polite';
    message.textContent = `${name || 'ゲスト'} 様、${email} へ確認メールを送信しました（ダミー）。`;

    document.body.appendChild(message);
    requestAnimationFrame(() => {
      message.classList.add('is-visible');
    });

    setTimeout(() => {
      message.classList.remove('is-visible');
      message.addEventListener('transitionend', () => {
        message.remove();
      }, { once: true });
    }, 3600);

    form.reset();
  });
}
