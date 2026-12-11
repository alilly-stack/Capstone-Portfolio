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


// Accessible front-end contact form validation (demonstration only).
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const fields = [
    { input: form.elements.name, error: document.querySelector('#name-error'), message: 'Enter at least 2 characters for your name.' },
    { input: form.elements.email, error: document.querySelector('#email-error'), message: 'Enter a valid email address.' },
    { input: form.elements.message, error: document.querySelector('#message-error'), message: 'Enter a message with at least 10 characters.' }
  ];
  const status = document.querySelector('#form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;
    let valid = true;

    fields.forEach(({ input, error, message }) => {
      const fieldValid = input.checkValidity() && input.value.trim().length > 0;
      input.setAttribute('aria-invalid', String(!fieldValid));
      error.textContent = fieldValid ? '' : message;
      if (!fieldValid) {
        valid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!valid) {
      status.textContent = 'Please correct the highlighted fields and try again.';
      firstInvalid.focus();
      return;
    }

    status.textContent = 'Your form passed validation. This demo does not send or store messages.';
    form.reset();
    fields.forEach(({ input }) => input.removeAttribute('aria-invalid'));
  });

  fields.forEach(({ input, error }) => {
    input.addEventListener('input', () => {
      if (input.checkValidity() && input.value.trim().length > 0) {
        input.setAttribute('aria-invalid', 'false');
        error.textContent = '';
      }
    });
  });
});
