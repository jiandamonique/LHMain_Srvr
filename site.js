/* Menu toggle on phones; touch devices see Tap instead of Click. */
(function () {
  var b = document.querySelector('.menu-btn'), n = document.getElementById('mainnav');
  if (b && n) b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); b.textContent = o ? 'Close' : 'Menu'; });
  if (window.matchMedia && matchMedia('(hover: none)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.navhint,.hint,.photo-hint,.fs-top span'), function (e) { e.innerHTML = e.innerHTML.replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap'); });
  }
})();
