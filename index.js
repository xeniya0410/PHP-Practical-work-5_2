const artifacts = [
  { id: 1, title: "Амфора", image: "https://swn.ru/upload/medialibrary/47e/cf4102mjf2rw1zvon8vpe44wtrbfmc4d.jpg", description: "Древняя керамическая амфора.", category: "ancient", clicks: 0 },
  { id: 2, title: "Щит рыцаря", image: "https://crosti.ru/patterns/00/21/38/20_picture_b739e933.jpg", description: "Средневековый щит с гербом.", category: "medieval", clicks: 0 },
  { id: 3, title: "Портрет современника", image: "https://admomsk.ru/image/image_gallery?img_id=575859", description: "Современное полотно.", category: "modern", clicks: 0 },
  { id: 4, title: "Монета", image: "https://antiqueland.ru/userfiles/%D0%A1%D0%BE%D0%B2%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D0%BD%D1%8B%D0%B5%20%D0%BF%D0%BE%D0%B4%D0%B4%D0%B5%D0%BB%D0%BA%D0%B8%20%D0%B0%D0%BD%D1%82%D0%B8%D1%87%D0%BD%D1%8B%D1%85%20%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%20%D0%B8%20%D0%BC%D0%B5%D1%82%D0%BE%D0%B4%D1%8B%20%D0%B8%D1%85%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F_%20%D0%A7%D0%B0%D1%81%D1%82%D1%8C%20II1.jpg", description: "Древняя монета.", category: "ancient", clicks: 0 },
  { id: 5, title: "Канделябр", image: "https://www.eli.ru/img/articles/candela1.jpg", description: "Средневековый канделябр.", category: "medieval", clicks: 0 }
];

const cardsContainer = document.getElementById('cards');
const filterSelect = document.getElementById('filter-select');
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalDescription = document.getElementById('modal-description');
const reviewForm = document.getElementById('review-form');
const reviewInput = document.getElementById('review-input');
const toTopBtn = document.getElementById('to-top');

function renderCards(list) {
  cardsContainer.innerHTML = '';
  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.id = item.id;
    card.dataset.category = item.category;
    card.innerHTML = `
      <img src="${item.image}" 
           alt="${item.title}" 
           draggable="false" 
           style="width:300px; height:250px; object-fit:cover; border-radius:6px;" />
      <h3 class="title">${item.title}</h3>
      <p class="desc">${item.description}</p>
      <div class="meta">
        <span class="clicks">Кликов: <strong>${item.clicks}</strong></span>
        <button class="btn more" data-id="${item.id}">Подробнее</button>
      </div>
    `;
    cardsContainer.appendChild(card);
  });
}

cardsContainer.addEventListener('click', (ev) => {
  const moreBtn = ev.target.closest('.more');
  const card = ev.target.closest('.card');
  if (card) {
    const id = Number(card.dataset.id);
    const artifact = artifacts.find(a => a.id === id);
    if (artifact) {
      artifact.clicks += 1;
      const span = card.querySelector('.clicks strong');
      if (span) span.textContent = artifact.clicks;
    }
  }

  if (moreBtn) {
    const id = Number(moreBtn.dataset.id);
    const artifact = artifacts.find(a => a.id === id);
    if (artifact) openModal(artifact);
  }
});

cardsContainer.addEventListener('mouseover', (ev) => {
  const title = ev.target.closest('.card')?.querySelector('.title');
  if (title && ev.target.closest('.card')) title.style.textDecoration = 'underline';
});
cardsContainer.addEventListener('mouseout', (ev) => {
  const title = ev.target.closest('.card')?.querySelector('.title');
  if (title && ev.target.closest('.card')) title.style.textDecoration = 'none';
});

cardsContainer.addEventListener('dblclick', (ev) => {
  const card = ev.target.closest('.card');
  if (!card) return;
  card.classList.toggle('enlarged');
});

cardsContainer.addEventListener('contextmenu', (ev) => {
  const img = ev.target.closest('img');
  if (img) {
    ev.preventDefault();
    alert('Просмотр контекстного меню для изображений отключён.');
  }
});

function openModal(item) {
  modalTitle.textContent = item.title;
  modalImage.src = item.image;
  modalImage.alt = item.title;

  // фикс: ограничение размера
  modalImage.style.maxWidth = "600px";
  modalImage.style.width = "100%";
  modalImage.style.height = "auto";
  modalImage.style.objectFit = "contain";

  modalDescription.textContent = item.description;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (ev) => {
  if (ev.target === modal) closeModal();
});

filterSelect.addEventListener('change', (ev) => {
  const value = ev.target.value;
  if (value === 'all') renderCards(artifacts);
  else renderCards(artifacts.filter(a => a.category === value));
});

reviewInput.addEventListener('focus', () => {
  reviewInput.style.border = '2px solid #007bff';
  reviewInput.style.outline = 'none';
});
reviewInput.addEventListener('blur', () => {
  reviewInput.style.border = '1px solid #ddd';
});

reviewForm.addEventListener('submit', (ev) => {
  if (!reviewInput.value.trim()) {
    ev.preventDefault();
    alert('Поле отзыва не должно быть пустым.');
    return;
  }
  ev.preventDefault();
  alert('Спасибо за отзыв: ' + reviewInput.value.trim());
  reviewInput.value = '';
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 200) toTopBtn.classList.remove('hidden');
  else toTopBtn.classList.add('hidden');
});

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

renderCards(artifacts);
