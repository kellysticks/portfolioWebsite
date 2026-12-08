// Mobile navigation
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Program buttons pre-select the program in the booking form
(function () {
  const select = document.getElementById('program');
  if (!select) return;
  document.querySelectorAll('[data-program]').forEach(function (link) {
    link.addEventListener('click', function () {
      select.value = link.getAttribute('data-program');
    });
  });
})();

// Booking form: validate, then open the visitor's email app with the details.
// Swap this for a form service (Formspree, Netlify Forms, etc.) to receive submissions directly.
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const COACH_EMAIL = 'coach@example.com';
  const status = document.getElementById('form-status');

  function setError(input, message) {
    const error = document.getElementById(input.id + '-error');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    let firstInvalid = null;

    setError(name, name.value.trim() ? '' : 'Please enter your name.');
    if (!name.value.trim()) firstInvalid = name;

    if (!email.value.trim()) {
      setError(email, 'Please enter your email.');
      firstInvalid = firstInvalid || email;
    } else if (!email.validity.valid) {
      setError(email, 'Please enter a valid email address.');
      firstInvalid = firstInvalid || email;
    } else {
      setError(email, '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const program = form.elements.program.value;
    const body = [
      'Name: ' + name.value.trim(),
      'Email: ' + email.value.trim(),
      'Player age: ' + (form.elements.age.value || 'n/a'),
      'Program: ' + program,
      '',
      form.elements.message.value.trim()
    ].join('\n');

    window.location.href = 'mailto:' + COACH_EMAIL +
      '?subject=' + encodeURIComponent('Assessment request: ' + program) +
      '&body=' + encodeURIComponent(body);

    status.textContent = 'Thanks, ' + name.value.trim() + '! Your email app should open with your request ready to send.';
  });
})();
