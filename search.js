const products = [
  "Smartphone X",
  "Wireless Earbuds Pro",
  "Smartwatch Z",
  "Portable Charger 20,000mAh",
  "Gaming Headset GX",
  "Bluetooth Speaker Mini"
];

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById('searchInput');
  const suggestions = document.getElementById('suggestions');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      suggestions.innerHTML = '';

      if (query.length > 0) {
        const matches = products.filter(p => p.toLowerCase().includes(query));
        matches.forEach(match => {
          const item = document.createElement('a');
          item.classList.add('list-group-item', 'list-group-item-action');
          item.textContent = match;
          item.href = "product.html"; // later: link dynamically to correct product page
          suggestions.appendChild(item);
        });
      }
    });
  }
});
