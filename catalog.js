document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('course-grid');
  const items = Array.from(grid.querySelectorAll('[data-course-item]'));
  const catSel = document.getElementById('f-category');
  const levelSel = document.getElementById('f-level');
  const sortSel = document.getElementById('f-sort');
  const countEl = document.getElementById('f-count');
  const emptyEl = document.getElementById('empty-state');

  function courseWord(n){
    if (n % 10 === 1 && n % 100 !== 11) return 'курс';
    if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'курси';
    return 'курсів';
  }

  function apply(){
    const cat = catSel.value;
    const level = levelSel.value;
    const sort = sortSel.value;

    let visible = items.filter(el => {
      const matchesCat = cat === 'all' || el.dataset.category === cat;
      const matchesLevel = level === 'all' || el.dataset.level === level;
      return matchesCat && matchesLevel;
    });

    visible.sort((a, b) => {
      if (sort === 'price-asc') return Number(a.dataset.price) - Number(b.dataset.price);
      if (sort === 'price-desc') return Number(b.dataset.price) - Number(a.dataset.price);
      return Number(b.dataset.discount) - Number(a.dataset.discount);
    });

    items.forEach(el => { el.style.display = 'none'; });
    visible.forEach(el => {
      el.style.display = '';
      grid.appendChild(el);
    });

    countEl.textContent = `Знайдено ${visible.length} ${courseWord(visible.length)}`;
    emptyEl.style.display = visible.length === 0 ? 'block' : 'none';
  }

  [catSel, levelSel, sortSel].forEach(sel => sel.addEventListener('change', apply));
  apply();
});
