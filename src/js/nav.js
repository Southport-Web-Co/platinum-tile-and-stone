// nav.js: js flag, sticky header state, mobile menu, services dropdown.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('[data-header]');
  if (!header) return;
  var toggle = header.querySelector('.menu-toggle');
  var panel = document.getElementById('site-nav');
  var body = document.body;
  var desktop = window.matchMedia('(min-width: 1200px)');

  // Header turns solid once the page scrolls.
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }
  function setOpen(open, returnFocus) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    header.classList.toggle('menu-is-open', open);
    body.classList.toggle('menu-open', open);
    if (open) {
      var first = panel.querySelector('a');
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }
  toggle.addEventListener('click', function () { setOpen(!isOpen()); });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a') && isOpen()) setOpen(false);
  });
  desktop.addEventListener('change', function (e) { if (e.matches && isOpen()) setOpen(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (isOpen()) { setOpen(false, true); return; }
      var openSub = header.querySelector('.has-sub.is-open, .has-sub:focus-within');
      if (openSub) closeSub(openSub, true);
    }
    // Keep focus inside the open mobile menu.
    if (e.key === 'Tab' && isOpen()) {
      var items = [toggle].concat(Array.prototype.slice.call(panel.querySelectorAll('a, button:not([hidden])')))
        .filter(function (el) { return el.offsetParent !== null; });
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Services dropdown (desktop): button toggles, hover/focus also show it via CSS.
  function closeSub(li, focusBtn) {
    var btn = li.querySelector('.sub-toggle');
    li.classList.remove('is-open');
    li.classList.add('is-closed');
    btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  }
  header.querySelectorAll('.has-sub').forEach(function (li) {
    var btn = li.querySelector('.sub-toggle');
    btn.addEventListener('click', function () {
      var open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      li.classList.toggle('is-closed', !open);
      btn.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('mouseleave', function () { li.classList.remove('is-closed'); });
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) {
        li.classList.remove('is-open', 'is-closed');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('click', function (e) {
    header.querySelectorAll('.has-sub.is-open').forEach(function (li) {
      if (!li.contains(e.target)) closeSub(li, false);
    });
  });
});
