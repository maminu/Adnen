(function () {
  var galleries = document.querySelectorAll('[data-gallery]');

  galleries.forEach(function (gallery) {
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.gallery__slide'));
    var dots = Array.prototype.slice.call(gallery.querySelectorAll('.gallery__dot'));
    var counter = gallery.querySelector('[data-counter-current]');
    var prevBtn = gallery.querySelector('.gallery__arrow--prev');
    var nextBtn = gallery.querySelector('.gallery__arrow--next');
    var count = slides.length;
    var index = 0;

    function render() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle('gallery__slide--active', i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('gallery__dot--active', i === index);
      });
      if (counter) counter.textContent = String(index + 1);
    }

    function goTo(i) {
      index = ((i % count) + count) % count;
      render();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); });
    });
  });
})();
