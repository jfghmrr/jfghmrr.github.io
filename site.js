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
  theme.setAttribute('aria-pressed', String(value));
  document.querySelector('meta[name=theme-color]').content = value ? '#151932' : '#c7c9f1';
}
try { setNight(localStorage.getItem('night') === 'true'); } catch {}
theme.addEventListener('click', () => {
  const night = !hero.classList.contains('night');
  setNight(night);
  try { localStorage.setItem('night', String(night)); } catch {}
});

const clock = document.querySelector('#clock');
const formatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit'
});
function updateTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = formatter.format(now);
}
updateTime();
setInterval(updateTime, 15000);
