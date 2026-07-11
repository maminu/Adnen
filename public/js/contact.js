(function () {
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var errorNote = form.querySelector('[data-contact-error]');
  var confirm = document.querySelector('[data-contact-confirm]');
  var confirmEmail = document.querySelector('[data-contact-confirm-email]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (errorNote) errorNote.style.display = 'none';

    var formData = new FormData(form);
    var payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(function () {
        if (confirmEmail) confirmEmail.textContent = payload.email;
        form.style.display = 'none';
        if (confirm) confirm.style.display = 'block';
      })
      .catch(function () {
        if (errorNote) errorNote.style.display = 'block';
      });
  });
})();
