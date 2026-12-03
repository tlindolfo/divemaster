const track = document.getElementById('registros');
const cards = [...track.children];
const periods = document.querySelectorAll('[data-period]');
const previous = document.getElementById('prev');
const next = document.getElementById('next');
const position = document.getElementById('position');
let visible = cards;

function pageSize() {
  const space = parseFloat(getComputedStyle(track).gap);
  return Math.max(1, Math.round((track.clientWidth + space) / (visible[0].getBoundingClientRect().width + space)));
}

function firstIndex() {
  const index = visible.findIndex(card => card.offsetLeft + card.offsetWidth / 2 > track.scrollLeft);
  return Math.max(0, index);
}

function refresh() {
  const first = firstIndex();
  const last = Math.min(first + pageSize(), visible.length);
  position.textContent = first + 1 === last ? `${last} de ${visible.length}` : `${first + 1}–${last} de ${visible.length}`;
  previous.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
}

function move(direction) {
  const target = Math.min(visible.length - 1, Math.max(0, firstIndex() + direction * pageSize()));
  track.scrollTo({left: visible[target].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}

previous.onclick = () => move(-1);
next.onclick = () => move(1);
for (const button of periods) {
  button.onclick = () => {
    for (const option of periods) option.setAttribute('aria-pressed', String(option === button));
    for (const card of cards) card.hidden = button.dataset.period !== 'all' && card.dataset.month !== button.dataset.period;
    visible = cards.filter(card => !card.hidden);
    track.scrollLeft = 0;
    refresh();
  };
}
track.addEventListener('scroll', refresh, {passive: true});
new ResizeObserver(refresh).observe(track);
refresh();
