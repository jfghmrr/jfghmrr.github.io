const cards = [...document.querySelectorAll('[data-project]')];
const filters = document.querySelector('.filters');
const options = filters.querySelectorAll('button');
const count = document.querySelector('#count');
const feedback = document.querySelector('#filter-note');

filters.hidden = false;
for (const option of options) {
  option.addEventListener('click', () => {
    const key = option.dataset.filter;
    for (const other of options) other.setAttribute('aria-pressed', String(other === option));
    let total = 0;
    for (const card of cards) {
      card.hidden = key !== 'all' && !card.dataset.cats.split(' ').includes(key);
      if (!card.hidden) total++;
    }
    count.textContent = String(total).padStart(2, '0');
    feedback.textContent = 'Показано проектов — ' + total;
  });
}


const modal = document.querySelector('dialog');
const body = modal.querySelector('.case');
if (modal.showModal) {
  for (const card of cards) {
    const trigger = card.querySelector('[data-open]');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const visual = card.querySelector('.art').cloneNode(true);
      const content = card.querySelector('template').content.cloneNode(true);
      const role = content.querySelector('.credit');
      modal.querySelector('.dialog-bar .credit').replaceWith(role);
      content.querySelector('.stack').after(visual);
      body.replaceChildren(content);
      modal.showModal();
      modal.scrollTop = 0;
    });
  }
  modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}

const toggle = document.querySelector('#toggle');
const header = document.querySelector('header');
toggle.hidden = false;
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
toggle.addEventListener('click', event => {
  menu(!header.classList.contains('open'));
  if (event.detail === 0 && header.classList.contains('open')) {
    header.querySelector('nav a').focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget) && event.relatedTarget) menu(false);
});

const theme = document.querySelector('#theme');
const hero = document.querySelector('.hero');
theme.hidden = false;
function setNight(value) {
  hero.classList.toggle('night', value);
  document.body.classList.toggle('dark', value);
  theme.setAttribute('aria-pressed', String(value));
  document.querySelector('meta[name=theme-color]').content = value ? '#191723' : '#f8f5ec';
}
try { setNight(localStorage.getItem('night') === 'true'); } catch {}
theme.addEventListener('click', () => {
  const night = !hero.classList.contains('night');
  setNight(night);
  try { localStorage.setItem('night', String(night)); } catch {}
});

const portrait = document.querySelector('.portrait');
const mode = document.querySelector('#portrait-mode');
if (CSS.supports('background-clip', 'text') || CSS.supports('-webkit-background-clip', 'text')) {
  mode.hidden = false;
  mode.addEventListener('click', event => {
    if (event.detail && event.target !== mode) {
      const wantsType = event.target === mode.lastElementChild;
      if (wantsType === portrait.classList.contains('type-view')) return;
    }
    const active = portrait.classList.toggle('type-view');
    mode.setAttribute('aria-pressed', String(active));
    const text = portrait.querySelector('.letters');
    if (!text.textContent) {
      const pattern = '<>##&&@{{/0x1}}React/*[]*/API+===()PostgreSQL42?TypeScript#Rust@';
      text.textContent = pattern.repeat(180);
    }
  });
}
