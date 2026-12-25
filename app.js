const grid = document.querySelector('#fish-grid');
function renderFish(filter = 'all') {
  const fish = window.FISH.filter(item => filter === 'all' || item.category === filter);
  grid.innerHTML = fish.map((item, index) => `<article class="fish-card" style="--i:${index}"><div class="fish-photo"><img src="${item.image}" alt="${item.alt}" loading="lazy"><span class="fish-number">${item.number}</span><a class="fish-call" href="tel:9491081040" aria-label="Call about ${item.name}">↗</a></div><div class="fish-meta"><span>${item.label}</span><span>${item.available === false ? 'CURRENTLY UNAVAILABLE' : item.price ? `₹${item.price}` : 'ASK FOR PRICE'}</span></div><h3>${item.name}</h3><p>${item.description}</p></article>`).join('');
}
renderFish();
const diveStory = document.querySelector('.dive-story');
function updateDive() {
  if (!diveStory) return;
  const rect = diveStory.getBoundingClientRect();
  const range = Math.max(1, diveStory.offsetHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, -rect.top / range));
  diveStory.style.setProperty('--dive', progress.toFixed(4));
  diveStory.querySelector('.dive-progress span').style.transform = `scaleY(${progress})`;
}
window.addEventListener('scroll', updateDive, {passive:true});
window.addEventListener('resize', updateDive);
updateDive();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active'); button.classList.add('active'); renderFish(button.dataset.filter);
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible'); observer.unobserve(entry.target);} }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// Gentle depth shift as the collection enters the waterline.
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = Math.min(window.scrollY, window.innerHeight);
    document.documentElement.style.setProperty('--scroll-depth', `${y * .08}px`);
    ticking = false;
  });
}, { passive: true });
grid.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) event.target.closest('.fish-photo')?.classList.add('image-unavailable');
}, true);
