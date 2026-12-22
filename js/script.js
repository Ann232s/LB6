const resultsEl   = document.getElementById('results');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchBtn   = document.getElementById('searchBtn');
const queryEl     = document.getElementById('query');

let currentOffset = 0;
let total = 0;

async function loadData(reset = false) {
    if (reset) {
        currentOffset = 0;
        resultsEl.innerHTML = '';
    }

    const body = new URLSearchParams({
        offset: currentOffset,
        query: queryEl.value
    });

    const res  = await fetch('ajax.php', { method: 'POST', body });
    const json = await res.json();

    total = json.total;

    json.items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.id}. ${item.title}`;
        resultsEl.appendChild(li);
    });

    currentOffset += json.items.length;
    loadMoreBtn.style.display = currentOffset < total ? 'inline-block' : 'none';
}

searchBtn.addEventListener('click', () => loadData(true));

let timer;
queryEl.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => loadData(true), 300);
});

loadMoreBtn.addEventListener('click', () => loadData(false));

loadData(true);