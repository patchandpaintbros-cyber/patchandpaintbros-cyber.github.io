/* Cover photos: one side changes at a time. Visitors can pause it. */
(function () {
  var y = new Date().getFullYear();
  document.querySelectorAll('.copyright').forEach(function (c) { if (y > 2026) c.innerHTML = c.innerHTML.replace(/©\s*2026/, '© ' + y); });
  var box = document.querySelector('.cover-photos'); if (!box) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), btn = box.querySelector('.cover-pause');
  var sides = [].slice.call(box.querySelectorAll('.cover-side')), turn = 0, timer = null, stopped = false;
  var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>', PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function change(side) {
    var pics = [].slice.call(side.querySelectorAll('img')), now = pics.findIndex(function (p) { return p.classList.contains('on'); }), next = pics[(now + 1) % pics.length];
    if (side.querySelector('.next') || !next.complete || !next.naturalWidth) return;
    next.classList.add('next');
    side.querySelector('figcaption span').textContent = next.dataset.job;
    setTimeout(function () { pics[now].classList.remove('on'); next.classList.remove('next'); next.classList.add('on'); }, 1150);
  }
  function tick() { if (!document.hidden) { change(sides[turn % sides.length]); turn++; } }
  function run() { clearInterval(timer); timer = (stopped || calm.matches) ? null : setInterval(tick, 3200); btn.innerHTML = stopped ? PLAY : PAUSE; btn.setAttribute('aria-label', stopped ? 'Play the changing photos' : 'Pause the changing photos'); }
  btn.addEventListener('click', function () { stopped = !stopped; run(); });
  if (calm.addEventListener) calm.addEventListener('change', run);
  function start() { box.querySelectorAll('img[data-src]').forEach(function (i) { i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-src'); }); run(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
