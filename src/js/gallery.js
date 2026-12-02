// gallery.js: category filter chips + accessible lightbox (keyboard + swipe).
(function () {
  // Filter chips: <button data-filter="showers" aria-pressed> and items with data-category.
  var chips = document.querySelectorAll('[data-filter]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var cat = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      document.querySelectorAll('[data-category]').forEach(function (item) {
        item.hidden = cat !== 'all' && item.getAttribute('data-category') !== cat;
      });
    });
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Project photo viewer');
  dlg.innerHTML =
    '<div class="lightbox-bar"><span class="lightbox-count" aria-live="polite"></span>' +
    '<button class="lb-btn lb-close" type="button" aria-label="Close photo viewer">' +
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
    '<div class="lightbox-stage">' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg></button>' +
    '<img alt="">' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next photo"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg></button>' +
    '</div><div class="lightbox-caption"><p></p></div>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('img');
  var caption = dlg.querySelector('.lightbox-caption p');
  var count = dlg.querySelector('.lightbox-count');
  var current = 0;

  function visible() { return links.filter(function (l) { return !l.closest('[hidden]'); }); }
  function show(i) {
    var list = visible();
    current = (i + list.length) % list.length;
    var link = list[current];
    var thumb = link.querySelector('img');
    img.src = link.href;
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = link.getAttribute('data-caption') || '';
    count.textContent = 'Photo ' + (current + 1) + ' of ' + list.length;
  }
  function step(d) { show(current + d); }

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(visible().indexOf(link));
      dlg.showModal();
    });
  });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  dlg.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  dlg.addEventListener('close', function () {
    var link = visible()[current];
    if (link) link.focus();
  });
  // Click on the dark area (not the photo or buttons) closes.
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.classList.contains('lightbox-stage')) dlg.close();
  });

  // Swipe
  var startX = null;
  var stage = dlg.querySelector('.lightbox-stage');
  stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
  stage.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
})();
