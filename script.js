/* Portfolio interactions: mobile navigation and project filtering. */
(() => {
  const menuButton = document.querySelector(".nav-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      const currentlyOpen = menuButton.getAttribute("aria-expanded") === "true";
      if (currentlyOpen) {
        closeMenu();
      } else {
        navigation.classList.add("is-open");
        menuButton.setAttribute("aria-expanded", "true");
      }
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 761px)").matches) closeMenu();
    });
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.querySelector("#filter-status");

  if (filterButtons.length && projectCards.length && filterStatus) {
    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach(item => {
          const selected = item === button;
          item.classList.toggle("is-active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });

        projectCards.forEach(card => {
          const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
          card.hidden = !shouldShow;
          if (shouldShow) visibleCount += 1;
        });

        const label = visibleCount === 1 ? "project" : "projects";
        filterStatus.textContent = `Showing ${visibleCount} ${label}.`;
      });
    });
  }
})();
