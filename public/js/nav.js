(function () {
  var burger = document.querySelector('.site-nav__burger');
  var dropdown = document.querySelector('.site-nav__dropdown');
  if (!burger || !dropdown) return;

  function closeMenu() {
    burger.classList.remove('site-nav__burger--open');
    dropdown.classList.remove('site-nav__dropdown--open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    var isOpen = dropdown.classList.toggle('site-nav__dropdown--open');
    burger.classList.toggle('site-nav__burger--open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1550) closeMenu();
  });
})();
