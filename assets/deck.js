(function () {
  var main = document.querySelector('main');
  var slides = Array.prototype.slice.call(main.children);
  var dotsBox = document.querySelector('.slider-dots');
  var prev = document.querySelector('[data-step="-1"]');
  var next = document.querySelector('[data-step="1"]');
  var dots = slides.map(function (slide, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', (i + 1) + '번째 슬라이드');
    b.addEventListener('click', function () { go(i); });
    dotsBox.appendChild(b);
    return b;
  });
  function current() { return Math.round(main.scrollLeft / main.clientWidth); }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    main.scrollTo({ left: i * main.clientWidth });
  }
  var last = 0;
  function sync() {
    var c = current();
    last = c;
    dots.forEach(function (d, i) { d.setAttribute('aria-current', i === c ? 'true' : 'false'); });
    prev.disabled = c === 0;
    next.disabled = c === slides.length - 1;
  }
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });
  main.addEventListener('scroll', sync, { passive: true });
  // 리사이즈 시 현재 슬라이드 위치 유지
  window.addEventListener('resize', function () { main.style.scrollBehavior = 'auto'; main.scrollLeft = last * main.clientWidth; main.style.scrollBehavior = ''; });
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(current() + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current() - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  });
  sync();
})();
