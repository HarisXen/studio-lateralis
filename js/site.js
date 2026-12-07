/* Lateralis site behaviour: intro loader, mobile menu, project filter, project gallery. */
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

  /* Projects filter */
  var pills = document.querySelectorAll('.pill[data-filter]');
  var tiles = document.querySelectorAll('.tile[data-cat]');
  var PILL = 'border: 1px solid #4e1016; border-radius: 999px; padding: 10px 16px; min-height: 44px; font-size: 13px;';
  Array.prototype.forEach.call(pills, function (btn) {
    btn.addEventListener('click', function () {
      var sel = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(pills, function (b) {
        var on = b === btn;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('style', PILL + (on ? 'background:#4e1016;color:#efe9df;' : 'background:transparent;color:#3b0f12;'));
      });
      Array.prototype.forEach.call(tiles, function (t) {
        t.hidden = !(sel === 'Όλα' || t.getAttribute('data-cat') === sel);
      });
    });
  });

  /* Project gallery */
  var gallery = document.querySelector('.gallery');
  if (gallery) {
    var main = gallery.querySelector('.g-main');
    var cap = gallery.querySelector('.g-cap');
    var count = gallery.querySelector('.g-count');
    var thumbs = gallery.querySelectorAll('.g-thumb');
    var n = thumbs.length, i = 0;
    var go = function (k) {
      i = (k + n) % n;
      var t = thumbs[i];
      main.src = t.getAttribute('data-src');
      main.alt = t.getAttribute('data-alt');
      cap.textContent = t.getAttribute('data-alt');
      count.textContent = (i + 1) + ' / ' + n;
      Array.prototype.forEach.call(thumbs, function (b, j) {
        b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
        b.style.opacity = j === i ? '1' : '0.55';
        b.style.boxShadow = j === i ? '0 0 0 2px #3e0412' : 'none';
      });
    };
    Array.prototype.forEach.call(thumbs, function (b, j) { b.addEventListener('click', function () { go(j); }); });
    gallery.querySelector('.g-prev').addEventListener('click', function () { go(i - 1); });
    gallery.querySelector('.g-next').addEventListener('click', function () { go(i + 1); });
    document.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === 'ArrowRight') go(i + 1);
    });
  }
})();
