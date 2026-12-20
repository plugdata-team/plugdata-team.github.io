// Shared by every page: mobile menu, active nav link, footer year and OS detection

const OS_NAMES = { macos: 'macOS', windows: 'Windows', linux: 'Linux', ios: 'iOS' };

function detectOS() {
  const ua = navigator.userAgent;
  // An iPad reports itself as a Mac, and Android as Linux
  if (/iPhone|iPad|iPod/.test(ua) || /Mac/.test(ua) && navigator.maxTouchPoints > 1) return 'ios';
  if (/Android/.test(ua)) return null;
  return /Mac/.test(ua) ? 'macos' : /Win/.test(ua) ? 'windows' : /Linux|X11/.test(ua) ? 'linux' : null;
}

{
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-nav');
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', menu.classList.toggle('open')));

  const path = location.pathname.replace(/(index)?(\.html)?$/, '');
  document.querySelectorAll(`.nav a[href="${path}"], .mobile-nav a[href="${path}"]`).forEach(a => a.classList.add('active'));

  document.querySelector('[data-year]').textContent = new Date().getFullYear();
}
