document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');
  const status = document.querySelector('#filter-status');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.textContent.trim() === 'All Projects'
        ? 'all'
        : button.textContent.trim() === 'Capstone'
          ? 'capstone'
          : button.textContent.trim() === 'HTML & CSS'
            ? 'html-css'
            : 'responsive';

      let visibleCount = 0;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });

      projectCards.forEach((card) => {
        const show = category === 'all' || card.dataset.category === category;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (status) {
        status.textContent = category === 'all'
          ? `Showing all ${visibleCount} projects.`
          : `Showing ${visibleCount} ${button.textContent.trim()} project${visibleCount === 1 ? '' : 's'}.`;
      }
    });
  });
});
