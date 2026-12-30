// Shows one language of a post at a time. The choice is kept in the address (?lang=es), so it can be shared.
{
  const group = document.querySelector('.langs');
  const buttons = [...group.querySelectorAll('button')];
  const versions = [...document.querySelectorAll('[data-version]')];
  const main = buttons[0].dataset.setLang;
  const show = lang => {
    versions.forEach(v => { v.hidden = v.dataset.version !== lang; });
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.setLang === lang));
    const title = versions.find(v => v.dataset.version === lang).querySelector('h1').textContent;
    document.title = title + ' | Sofia Gil-Clavel';
  };
  const asked = new URLSearchParams(location.search).get('lang');
  show(buttons.some(b => b.dataset.setLang === asked) ? asked : main);
  group.hidden = false;
  group.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    show(b.dataset.setLang);
    history.replaceState(null, '', location.pathname + (b.dataset.setLang === main ? '' : '?lang=' + b.dataset.setLang));
  });
}
