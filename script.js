(function() {
  const filterButtons = document.querySelectorAll('#schedule-filters .filter-btn');
  const tableRows = document.querySelectorAll('#liturgical-table .schedule-row');

  if (!filterButtons.length || !tableRows.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      filterButtons.forEach(btn => {
        btn.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
        btn.classList.add('bg-surface', 'text-on-surface-variant');
      });

      button.classList.remove('bg-surface', 'text-on-surface-variant');
      button.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');

      tableRows.forEach(row => {
        const cat = row.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
})();
