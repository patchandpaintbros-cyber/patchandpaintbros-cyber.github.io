/* Gallery: tap a photo to see it big, swipe or use the arrows to see the rest of that job. */
(function () {
  var jobs = [].slice.call(document.querySelectorAll('.job-block'));
  var box = document.createElement('div');
  box.className = 'viewer'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Project photos');
  box.innerHTML = '<div class="viewer-stage"></div><p class="viewer-text" aria-live="polite"><b></b><span></span></p>' +
    '<button type="button" class="viewer-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="viewer-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<button type="button" class="viewer-next" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
  document.body.appendChild(box);
  var stage = box.querySelector('.viewer-stage'), title = box.querySelector('b'), count = box.querySelector('span');
  var close = box.querySelector('.viewer-close'), prev = box.querySelector('.viewer-prev'), next = box.querySelector('.viewer-next');
  var list = [], at = 0, job = '', back = null, x0 = null, y0 = null;

  function show(i) {
    at = (i + list.length) % list.length; var it = list[at], el;
    stage.innerHTML = '';
    if (it.video) { el = document.createElement('video'); el.controls = true; el.playsInline = true; el.setAttribute('playsinline', ''); el.setAttribute('aria-label', it.alt); el.src = it.video; }
    else { el = document.createElement('img'); el.src = it.src; el.alt = it.alt; el.draggable = false; }
    stage.appendChild(el); if (it.video) el.play().catch(function () {});
    title.textContent = job + (it.label ? ' · ' + it.label : ''); count.textContent = (at + 1) + ' of ' + list.length;
    var n = list[(at + 1) % list.length]; if (n.src) new Image().src = n.src;
  }
  function open(items, i, name) {
    list = items; job = name; back = document.activeElement; prev.hidden = next.hidden = items.length < 2;
    box.classList.add('open'); document.documentElement.style.overflow = 'hidden'; show(i); close.focus();
  }
  function shut() { box.classList.remove('open'); stage.innerHTML = ''; document.documentElement.style.overflow = ''; if (back) back.focus(); }
  close.addEventListener('click', shut);
  prev.addEventListener('click', function () { show(at - 1); });
  next.addEventListener('click', function () { show(at + 1); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target === stage) shut(); });
  box.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = e.touches.length === 1 && e.target.tagName !== 'VIDEO' ? t.clientX : null; y0 = t.clientY; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null || list.length < 2) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); shut(); }
    else if (e.key === 'ArrowLeft' && list.length > 1) { e.preventDefault(); show(at - 1); }
    else if (e.key === 'ArrowRight' && list.length > 1) { e.preventDefault(); show(at + 1); }
    else if (e.key === 'Tab') {
      var f = [].slice.call(box.querySelectorAll('button:not([hidden]), video')), k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }, true);

  var icon = '<span class="play-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>';
  jobs.forEach(function (j) {
    var name = j.querySelector('h4').textContent, tiles = [].slice.call(j.querySelectorAll('.job-tile')), items = [];
    tiles.forEach(function (t) {
      var first = items.length, img = t.querySelector('img');
      if (t.querySelector('.ba-slider')) {
        var b = t.querySelector('.ba-before'), a = t.querySelector('.ba-slider img:not(.ba-before)');
        items.push({ src: b.src, alt: b.alt, label: 'Before' }, { src: a.src, alt: a.alt, label: 'After' });
        var big = document.createElement('button'); big.type = 'button'; big.className = 'job-big'; big.setAttribute('aria-label', 'See bigger: ' + name + ', before and after');
        big.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>';
        big.addEventListener('click', function () { open(items, first, name); }); t.appendChild(big); return;
      }
      items.push(t.dataset.video ? { video: t.dataset.video, alt: img.alt } : { src: img.src, alt: img.alt });
      if (t.dataset.video) { t.classList.add('has-video'); t.insertAdjacentHTML('beforeend', icon); }
      t.tabIndex = 0; t.setAttribute('role', 'button'); t.classList.add('opens');
      t.setAttribute('aria-label', (t.dataset.video ? 'Play video: ' : 'See bigger: ') + img.alt);
      t.addEventListener('click', function () { open(items, first, name); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(items, first, name); } });
    });
    if (tiles.length > 2) {
      j.classList.add('short'); if (tiles.length > 4) j.classList.add('many');
      var more = document.createElement('button'); more.type = 'button'; more.className = 'job-more'; more.textContent = 'See all ' + tiles.length;
      more.setAttribute('aria-label', 'See all ' + tiles.length + ' from ' + name);
      more.addEventListener('click', function () { var hid = tiles.filter(function (t) { return !t.offsetParent; })[0]; j.classList.remove('short', 'many'); more.remove(); if (hid) (hid.querySelector('input') || hid).focus({ preventScroll: true }); });
      j.appendChild(more);
    }
  });
})();
