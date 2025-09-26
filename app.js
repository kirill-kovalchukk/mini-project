const API_KEY = '51972421-790f08ba986d01fd32d1cbe2c'; 
const BASE_URL = 'https://pixabay.com/api/';

const form = document.getElementById('search-form');
const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('load-more');

let query = '';
let page = 1;

form.addEventListener('submit', async e => {
  e.preventDefault();
  query = e.target.elements.query.value.trim();
  if (!query) return;
  page = 1;
  gallery.innerHTML = '';
  await fetchImages();
});

loadMoreBtn.addEventListener('click', fetchImages);

async function fetchImages() {
  try {
    const url = `${BASE_URL}?image_type=photo&orientation=horizontal&q=${encodeURIComponent(query)}&page=${page}&per_page=12&key=${API_KEY}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('HTTP error ' + resp.status);
    const data = await resp.json();

    if (data.hits.length === 0 && page === 1) {
      alert('Ничего не найдено');
      loadMoreBtn.style.display = 'none';
      return;
    }

    renderImages(data.hits);
    page++;

    loadMoreBtn.style.display = data.hits.length === 12 ? 'block' : 'none';

    if (page > 2) {
      gallery.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  } catch (err) {
    console.error(err);
    alert('Помилка загрузки зображення');
  }
}

function renderImages(images) {
  const markup = images.map(img => `
    <li>
      <div class="photo-card">
        <img src="${img.webformatURL}" alt="${img.tags}" />
        <div class="stats">
          <p class="stats-item"><i class="material-icons">thumb_up</i>${img.likes}</p>
          <p class="stats-item"><i class="material-icons">visibility</i>${img.views}</p>
          <p class="stats-item"><i class="material-icons">comment</i>${img.comments}</p>
          <p class="stats-item"><i class="material-icons">cloud_download</i>${img.downloads}</p>
        </div>
      </div>
    </li>
  `).join('');
  gallery.insertAdjacentHTML('beforeend', markup);
}
