const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (nav) {
  const isEnglish = (document.documentElement.lang || '').toLowerCase().startsWith('en') || /\/en\//.test(window.location.pathname);
  let joinLink = nav.querySelector('[data-collabora-link]');

  if (!joinLink) {
    joinLink = document.createElement('a');
    joinLink.setAttribute('data-collabora-link', '');
    joinLink.href = isEnglish ? 'join.html' : 'collabora.html';
    joinLink.textContent = isEnglish ? 'Join us' : 'Collabora';

    const languageSwitch = nav.querySelector('.language-switch');
    const umiLink = nav.querySelector('.umi-link');
    nav.insertBefore(joinLink, languageSwitch || umiLink || null);
  }

  const page = window.location.pathname.split('/').pop() || 'index.html';
  if ((isEnglish && page === 'join.html') || (!isEnglish && page === 'collabora.html')) {
    joinLink.classList.add('active');
    joinLink.setAttribute('aria-current', 'page');
  }
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
