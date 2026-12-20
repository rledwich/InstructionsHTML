// Select any button with class "place-link" and a data-query to choose Apple Maps or Google Maps.
(function () {
  var buttons = document.querySelectorAll('button.place-link[data-query]');
  if (!buttons.length) return;

  var overlay = null;
  var lastFocus = null;

  function open(name, query) {
    lastFocus = document.activeElement;
    var encoded = encodeURIComponent(query);

    overlay = document.createElement('div');
    overlay.className = 'maps-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Open ' + name + ' in Maps');

    var sheet = document.createElement('div');
    sheet.className = 'maps-sheet';

    var handle = document.createElement('div');
    handle.className = 'maps-sheet-handle';

    var title = document.createElement('p');
    title.className = 'maps-sheet-title';
    title.textContent = 'Get directions to ' + name;

    var apple = document.createElement('a');
    apple.className = 'maps-sheet-option';
    apple.href = 'https://maps.apple.com/?q=' + encoded;
    apple.target = '_blank';
    apple.rel = 'noopener';
    apple.textContent = 'Open in Apple Maps';

    var google = document.createElement('a');
    google.className = 'maps-sheet-option';
    google.href = 'https://www.google.com/maps/search/?api=1&query=' + encoded;
    google.target = '_blank';
    google.rel = 'noopener';
    google.textContent = 'Open in Google Maps';

    var cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'maps-sheet-cancel';
    cancel.textContent = 'Cancel';

    sheet.appendChild(handle);
    sheet.appendChild(title);
    sheet.appendChild(apple);
    sheet.appendChild(google);
    sheet.appendChild(cancel);
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    document.body.classList.add('maps-open');
    cancel.focus();

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeSheet();
    });
    cancel.addEventListener('click', closeSheet);
  }

  function closeSheet() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.classList.remove('maps-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      open(btn.getAttribute('data-name') || btn.textContent.trim(), btn.getAttribute('data-query'));
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
  });
})();
