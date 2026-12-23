/* Click-to-enlarge: one embedded image, shown larger in a native <dialog>. */
(function () {
  var open = document.querySelector('.photo-open');
  var box = document.getElementById('lightbox');
  if (!open || !box || typeof box.showModal !== 'function') return;   // without <dialog> support the photograph simply stays inline
  var big = box.querySelector('img');
  open.addEventListener('click', function () {
    big.src = open.querySelector('img').src;      // same embedded data, no second copy in the file
    big.alt = open.querySelector('img').alt;
    box.showModal();                              // Esc closes; focus returns to the button
    document.documentElement.style.overflow = 'hidden';
  });
  box.addEventListener('click', function () { box.close(); });   // click anywhere (image, backdrop) closes
  box.addEventListener('close', function () { document.documentElement.style.overflow = ''; big.removeAttribute('src'); });
})();
/* Collection filmstrip: scroll buttons, current photograph centered, arrow keys move between photographs. */
(function () {
  var fs = document.querySelector('.filmstrip'); if (!fs) return;
  var ol = fs.querySelector('ol'), cur = fs.querySelector('[aria-current]');
  if (cur) { var x = cur.parentNode.offsetLeft - (ol.clientWidth - cur.parentNode.offsetWidth) / 2; ol.scrollTo({left: Math.max(0, x), behavior: 'auto'}); }
  Array.prototype.forEach.call(fs.querySelectorAll('.fs-btn'), function (b) {
    b.addEventListener('click', function () { ol.scrollBy({left: ol.clientWidth * 0.8 * Number(b.getAttribute('data-dir'))}); });
  });
  var links = Array.prototype.slice.call(ol.querySelectorAll('a')), i = links.indexOf(cur);
  document.addEventListener('keydown', function (ev) {
    var box = document.getElementById('lightbox');
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || (box && box.open)) return;
    var t = ev.target && ev.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    if (ev.key === 'ArrowLeft' && i > 0) location.href = links[i - 1].href;
    if (ev.key === 'ArrowRight' && i > -1 && i < links.length - 1) location.href = links[i + 1].href;
  });
})();
