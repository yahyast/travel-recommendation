const recommendations = {
  beach: [
    { category: 'Beach', name: 'Whitehaven Beach, Australia', description: 'Soft white silica sand and clear turquoise water in the Whitsunday Islands.', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', alt: 'Tropical beach with turquoise water' },
    { category: 'Beach', name: 'Navagio Beach, Greece', description: 'A striking cove on Zakynthos, known for its dramatic cliffs and blue sea.', image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=80', alt: 'Sunny tropical beach and ocean' }
  ],
  temple: [
    { category: 'Temple', name: 'Angkor Wat, Cambodia', description: 'A remarkable historic temple complex surrounded by the landscape of Siem Reap.', image: 'https://images.unsplash.com/photo-1606293926075-69a00db57783?auto=format&fit=crop&w=900&q=80', alt: 'Ancient temple architecture' },
    { category: 'Temple', name: 'Tanah Lot, Indonesia', description: 'A famous Balinese sea temple set on a rocky outcrop by the ocean.', image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=900&q=80', alt: 'Temple in Bali surrounded by greenery' }
  ],
  country: [
    { category: 'Country', name: 'Japan', description: 'Experience a mix of modern cities, mountain scenery, gardens, and cultural heritage.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80', alt: 'Traditional Japanese street and architecture' },
    { category: 'Country', name: 'Italy', description: 'Discover historic cities, coastal villages, art, and celebrated regional cuisine.', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80', alt: 'Colorful coastal village in Italy' }
  ]
};


const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const clearButton = document.getElementById('clearButton');
const results = document.getElementById('results');
const searchMessage = document.getElementById('searchMessage');

function renderRecommendations(items, label) {
  if (!results || !searchMessage) return;
  results.innerHTML = items.map(item => `
    <article class="destination-card">
      <img src="${item.image}" alt="${item.alt}" loading="lazy">
      <div class="card-content"><span class="tag">${item.category}</span><h3>${item.name}</h3><p>${item.description}</p></div>
    </article>`).join('');
  searchMessage.textContent = label;
}

if (searchForm && searchInput && results) {
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const term = searchInput.value.trim().toLowerCase();
    if (term.includes('beach')) {
      renderRecommendations(recommendations.beach, 'Here are two beach recommendations.');
    } else if (term.includes('temple')) {
      renderRecommendations(recommendations.temple, 'Here are two temple recommendations.');
    } else if (term.includes('country') || term.includes('countries')) {
      renderRecommendations(recommendations.country, 'Here are two country recommendations.');
    } else {
      renderRecommendations([], term ? `No results for “${term}”. Try beach, temple, or country.` : 'Enter beach, temple, or country to find recommendations.');
    }
  });
  clearButton?.addEventListener('click', () => {
    searchInput.value = '';
    renderRecommendations([
      ...recommendations.beach,
      ...recommendations.temple
    ], 'Showing popular destinations.');
  });
}
