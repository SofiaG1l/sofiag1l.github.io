// Filters the items on a page by category. #climate etc. in the URL preselects one.
const bar = document.querySelector('.filter');
const buttons = [...bar.querySelectorAll('button')];
function apply(id) {
  buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === id));
  document.querySelectorAll('[data-cats]').forEach(el => { el.hidden = !!id && !el.dataset.cats.split(' ').includes(id); });
  document.querySelectorAll('.year').forEach(g => { g.hidden = !g.querySelector('[data-cats]:not([hidden])'); });
}
function fromHash() {
  const id = location.hash.slice(1);
  if (buttons.some(b => b.dataset.f === id)) apply(id);
  else apply('');
}
bar.hidden = false;
bar.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  apply(b.dataset.f);
  history.replaceState(null, '', b.dataset.f ? '#' + b.dataset.f : location.pathname);
});
addEventListener('hashchange', fromHash);
fromHash();
