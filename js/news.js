const newsListEl   = document.getElementById('newsList');
const paginationEl = document.getElementById('pagination');
const searchEl     = document.getElementById('search');

let currentPage = 1;

async function loadNews(page = 1) {
    currentPage = page;

    const body = new URLSearchParams({
        action: 'list',
        page: page,
        query: searchEl.value.trim()
    });

    const res  = await fetch('news_ajax.php', { method: 'POST', body });
    const json = await res.json();

    newsListEl.innerHTML = '';
    json.items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
      <div class="news-card-head">${item.title}</div>
      <div class="news-card-body">${item.short}</div>
      <button class="news-more" data-id="${item.id}">More info</button>
    `;
        newsListEl.appendChild(card);
    });

    newsListEl.querySelectorAll('.news-more').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.id));
    });

    renderPagination(json.pages, json.page);
}

function renderPagination(pages, activePage) {
    paginationEl.innerHTML = '';
    if (pages <= 1) return;

    const prev = document.createElement('button');
    prev.textContent = 'Prev';
    prev.disabled = activePage <= 1;
    prev.addEventListener('click', () => loadNews(activePage - 1));
    paginationEl.appendChild(prev);

    for (let i = 1; i <= pages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        if (i === activePage) btn.classList.add('active');
        btn.addEventListener('click', () => loadNews(i));
        paginationEl.appendChild(btn);
    }

    const next = document.createElement('button');
    next.textContent = 'Next';
    next.disabled = activePage >= pages;
    next.addEventListener('click', () => loadNews(activePage + 1));
    paginationEl.appendChild(next);
}

const modalOverlay = document.getElementById('modalOverlay');
const modalTitle   = document.getElementById('modalTitle');
const modalBody    = document.getElementById('modalBody');

async function openModal(id) {
    modalOverlay.classList.add('open');
    modalTitle.textContent = 'Загрузка...';
    modalBody.textContent  = '';

    const body = new URLSearchParams({ action: 'detail', id });
    const res  = await fetch('news_ajax.php', { method: 'POST', body });
    const item = await res.json();

    modalTitle.textContent = item.title;
    modalBody.textContent  = item.full;
}

document.getElementById('modalClose').addEventListener('click', () => {
    modalOverlay.classList.remove('open');
});
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('open');
});

let timer;
searchEl.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => loadNews(1), 300);
});

loadNews(1);