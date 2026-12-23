/* Click-to-enlarge in a native <dialog>, with previous/next through the whole collection (buttons, arrow keys, swipe). */
(function () {
  var open = document.querySelector('.photo-open');
  var box = document.getElementById('lightbox');
  if (!open || !box || typeof box.showModal !== 'function') return;   // without <dialog> support the photograph simply stays inline
  var big = box.querySelector('img'), stage = box.querySelector('.lightbox-stage');
  var links = Array.prototype.slice.call(document.querySelectorAll('.filmstrip ol a'));
  var start = links.findIndex(function (a) { return a.hasAttribute('aria-current'); }), j = start;
  var multi = links.length > 1 && start > -1;
  var prev, next, cap, swiped = false;
  function slug(a) { return a.getAttribute('href').replace(/\.html$/, ''); }
  function src(k) { return 'large/' + slug(links[k]) + '.jpg'; }
  function warm(k) { if (k >= 0 && k < links.length) { var im = new Image(); im.src = src(k); } }
  if (multi) {
    prev = document.createElement('button'); prev.type = 'button'; prev.className = 'lightbox-nav lightbox-prev'; prev.setAttribute('aria-label', 'Previous photograph'); prev.innerHTML = '&lsaquo;';
    next = document.createElement('button'); next.type = 'button'; next.className = 'lightbox-nav lightbox-next'; next.setAttribute('aria-label', 'Next photograph'); next.innerHTML = '&rsaquo;';
    cap = document.createElement('div'); cap.className = 'lightbox-cap'; cap.setAttribute('aria-live', 'polite');
    box.appendChild(prev); box.appendChild(next); box.appendChild(cap);
    prev.addEventListener('click', function (ev) { ev.stopPropagation(); go(-1); });
    next.addEventListener('click', function (ev) { ev.stopPropagation(); go(1); });
  }
  function show() {
    if (!multi || j === start) { big.src = open.querySelector('img').src; big.alt = open.querySelector('img').alt; }
    else { big.src = src(j); big.alt = links[j].getAttribute('title') || ''; }
    if (multi) {
      cap.innerHTML = ''; var t = document.createElement('div'); t.textContent = (links[j].getAttribute('title') || '') + '  \u00b7  ' + (j + 1) + ' of ' + links.length; var h = document.createElement('div'); h.className = 'lightbox-help'; h.textContent = 'Use the arrows or swipe. ' + ((window.matchMedia && matchMedia('(hover: none)').matches) ? 'Tap' : 'Click') + ' anywhere else to close.'; cap.appendChild(t); cap.appendChild(h);
      prev.hidden = j === 0; next.hidden = j === links.length - 1;
      warm(j - 1); warm(j + 1);
    }
  }
  function go(d) { var k = j + d; if (k < 0 || k >= links.length) return; j = k; show(); }
  open.addEventListener('click', function () { j = start; show(); box.showModal(); document.documentElement.style.overflow = 'hidden'; });
  box.addEventListener('click', function () { if (swiped) { swiped = false; return; } box.close(); });   // click anywhere else (image, backdrop) closes
  box.addEventListener('keydown', function (ev) {
    if (!multi || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(-1); }
    if (ev.key === 'ArrowRight') { ev.preventDefault(); go(1); }
  });
  var x0 = null;
  stage.addEventListener('touchstart', function (ev) { x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null; }, {passive: true});
  stage.addEventListener('touchend', function (ev) {
    if (x0 === null || !multi) return;
    var dx = ev.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { swiped = true; go(dx < 0 ? 1 : -1); setTimeout(function () { swiped = false; }, 400); }
  });
  box.addEventListener('close', function () {
    document.documentElement.style.overflow = ''; big.removeAttribute('src');
    if (multi && j !== start) location.href = links[j].getAttribute('href');   // the page behind always matches the last photograph viewed
  });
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
