const cards = [...document.querySelectorAll('.card')];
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
    const trigger = card.querySelector('[data-project]');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const visual = card.querySelector('.art').cloneNode(true);
      visual.classList.add(card.classList[1]);
      body.replaceChildren(visual, card.querySelector('template').content.cloneNode(true));
      const closeAtEnd = document.createElement('button');
      closeAtEnd.type = 'button';
      closeAtEnd.className = 'close-at-end';
      closeAtEnd.textContent = 'Закрыть';
      closeAtEnd.addEventListener('click', () => modal.close());
      body.append(closeAtEnd);
      modal.showModal();
      closeAtEnd.hidden = modal.scrollHeight <= modal.clientHeight + 1;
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
