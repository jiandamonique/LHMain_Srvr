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
