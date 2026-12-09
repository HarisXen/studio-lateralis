/* Lateralis site behaviour: intro loader and mobile menu. */
(function () {
  var root = document.documentElement;

  /* Intro loader: full intro once per visit, afterwards only if images are slow to load. */
  var t0 = Date.now();
  var seen = root.className.indexOf('intro') === -1;
  function imagesReady() {
    try { return Array.prototype.every.call(document.images, function (im) { return im.complete; }); } catch (e) { return true; }
  }
  var poll = setInterval(function () {
    var el = Date.now() - t0, ok = imagesReady();
    if (seen) {
      if (!ok && el > 700) root.classList.add('slow');
      if (ok || el > 4000) { clearInterval(poll); root.classList.remove('slow'); }
    } else if ((ok && el > 1600) || el > 4000) {
      clearInterval(poll);
      try { sessionStorage.setItem('lateralis_intro', '1'); } catch (e) {}
      root.classList.remove('intro');
    }
  }, 150);

  /* Mobile menu */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('mnav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('open', open);
    });
  }
})();
