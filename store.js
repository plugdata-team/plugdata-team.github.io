// Loads store.json and fills the carousel with featured patches, for the home page and the store

const FEATURED = [
  { title: 'N-CURVE COMP', image: 'curvecomp', colors: 'rgb(64 46 28), rgb(35 26 16)' },
  { title: 'HOLO-106 Lite', image: 'holo106', colors: 'rgb(131 33 44), rgb(90 22 30)' }
];

const esc = text => text.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const thumbUrl = name => `thumbnails/webp/${encodeURIComponent(name)}.webp`;
const itemUrl = patch => `/store#item/${encodeURIComponent(patch.Title)}`;

// Newest first
const storePatches = fetch('store.json')
  .then(response => response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`)))
  .then(({ Patches }) => Patches.sort((a, b) => new Date(b['Release date']) - new Date(a['Release date'])));

storePatches.then(patches => {
  const slides = FEATURED.flatMap(featured => {
    const patch = patches.find(p => p.Title === featured.title);
    return patch ? { ...featured, patch } : [];
  });
  if (!slides.length) return;

  const carousel = document.querySelector('.carousel');
  const track = carousel.querySelector('.carousel-track');
  const dots = carousel.querySelector('.carousel-dots');

  track.innerHTML = slides.map(({ patch, image, colors }) => `
    <a class="carousel-slide" href="${itemUrl(patch)}" style="background: linear-gradient(135deg, ${colors});">
      <div class="slide-inner">
        <div class="slide-text">
          <h3>${esc(patch.Title)}</h3>
          <p class="author">By ${esc(patch.Author)}</p>
        </div>
        <div class="slide-art"><img src="${thumbUrl(image)}" alt="" /></div>
      </div>
    </a>`).join('');
  dots.innerHTML = slides.map((_, i) => `<button type="button" class="carousel-dot" aria-label="Go to slide ${i + 1}"></button>`).join('');

  let current;
  function goTo(i) {
    current = (i + slides.length) % slides.length;
    track.style.transform = `translateX(${-100 * current}%)`;
    [...track.children].forEach((slide, j) => slide.inert = j !== current);
    [...dots.children].forEach((dot, j) => dot.classList.toggle('active', j === current));
  }
  goTo(0);

  carousel.querySelector('.prev').addEventListener('click', () => goTo(current - 1));
  carousel.querySelector('.next').addEventListener('click', () => goTo(current + 1));
  [...dots.children].forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!document.hidden && !carousel.matches(':hover, :focus-within')) goTo(current + 1);
    }, 6000);
  }
  carousel.closest('section').hidden = false;
}).catch(error => console.error('Failed to load store.json:', error));
