document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation: open/close the menu and keep its state accessible.
  const menuButton = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('#site-nav');
  if (menuButton && siteNav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      siteNav.classList.toggle('open', !isOpen);
    });
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
      });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menuButton.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
        menuButton.focus();
      }
    });
  }

  // Project category filter.
  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');
  const status = document.querySelector('#filter-status');
  if (filterButtons.length && projectCards.length && status) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        let visibleCount = 0;
        filterButtons.forEach(item => {
          const selected = item === button;
          item.classList.toggle('active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        projectCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });
        status.textContent = filter === 'all'
          ? `Showing all ${visibleCount} projects.`
          : `Showing ${visibleCount} ${filter} project${visibleCount === 1 ? '' : 's'}.`;
      });
    });
  }
});
