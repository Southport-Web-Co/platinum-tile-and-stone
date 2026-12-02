// form.js: inline validation and submit state for estimate forms.
// Forms submit normally (Netlify Forms), so everything still works with JS off.
(function () {
  var MAX_BYTES = 8 * 1024 * 1024;
  var rules = {
    name: function (el) { return el.value.trim().length >= 2; },
    phone: function (el) { return el.value.replace(/\D/g, '').length >= 10; },
    email: function (el) { return !el.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()); },
    photos: function (el) {
      var total = 0;
      for (var i = 0; i < el.files.length; i++) total += el.files[i].size;
      return total <= MAX_BYTES;
    }
  };

  function check(el) {
    var rule = rules[el.name];
    if (!rule) return true;
    var ok = rule(el);
    var field = el.closest('.field');
    var err = field && field.querySelector('.field-error');
    field.classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    if (err) {
      var ids = (el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
      var has = ids.indexOf(err.id) > -1;
      if (!ok && !has) ids.push(err.id);
      if (ok && has) ids.splice(ids.indexOf(err.id), 1);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
    }
    return ok;
  }

  document.querySelectorAll('form[data-estimate-form]').forEach(function (form) {
    var submit = form.querySelector('[data-submit]');
    var status = form.querySelector('[data-status]');
    var label = submit.textContent;
    var fields = Array.prototype.filter.call(form.elements, function (el) { return rules[el.name]; });
    form.noValidate = true;

    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) check(el); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('has-error')) check(el); });
      el.addEventListener('change', function () { if (el.type === 'file') check(el); });
    });

    form.addEventListener('submit', function (e) {
      var invalid = fields.filter(function (el) { return !check(el); });
      if (invalid.length) {
        e.preventDefault();
        status.className = 'form-status is-error';
        status.textContent = invalid.length === 1
          ? 'Please fix the highlighted field and try again.'
          : 'Please fix the ' + invalid.length + ' highlighted fields and try again.';
        invalid[0].focus();
        return;
      }
      status.className = 'form-status';
      status.textContent = 'Sending your request…';
      submit.disabled = true;
      submit.textContent = 'Sending…';
    });

    // Re-enable if the visitor comes back with the browser's back button.
    window.addEventListener('pageshow', function () {
      submit.disabled = false;
      submit.textContent = label;
      status.textContent = '';
    });
  });
})();
