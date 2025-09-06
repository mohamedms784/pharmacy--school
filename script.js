// script.js
const data = // انسخ هنا كامل محتوى الملف JSON اللي أرسلته

document.addEventListener('DOMContentLoaded', function () {
  const categoryGrid = document.querySelector('.category-grid');

  if (categoryGrid) {
    data.categories.forEach(cat => {
      const card = document.createElement('a');
      card.href = `categories/${cat.slug}.html`;
      card.className = 'category-card';

      const imgSrc = cat.image || 'https://via.placeholder.com/70';
      card.innerHTML = `
        <img src="${imgSrc}" alt="${cat.name}">
        <h3>${cat.name}</h3>
        <p>${cat.articles?.length || 0} مقال • ${cat.videos?.length || 0} فيديو</p>
      `;

      categoryGrid.appendChild(card);
    });
  }
});