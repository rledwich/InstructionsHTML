// Click or touch any image with a data-full attribute to see a larger version.
(function () {
  var thumbs = document.querySelectorAll('img[data-full]');
  if (!thumbs.length) return;

  thumbs.forEach(function (img) {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', (img.alt || 'Photo') + ' (open larger view)');
  });

  var overlay = null;
  var lastFocus = null;

  function open(src, alt) {
    lastFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', alt || 'Photo');

    var big = document.createElement('img');
    big.src = src;
    big.alt = alt || '';

    var close = document.createElement('button');
    close.className = 'lightbox-close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.innerHTML = '&times;';

    // Scale small images up on tall screens so they are worth opening.
    big.addEventListener('load', function () {
      var target = Math.min(560, Math.round(window.innerHeight * 0.8));
      if (big.naturalHeight < target && window.innerHeight > 700) {
        big.style.height = target + 'px';
        big.style.width = 'auto';
      }
    });

    overlay.appendChild(big);
    overlay.appendChild(close);
    document.body.appendChild(overlay);
    document.body.classList.add('lightbox-open');
    close.focus();

    overlay.addEventListener('click', closeBox);
  }

  function closeBox() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.classList.remove('lightbox-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('img[data-full]');
    if (img) open(img.getAttribute('data-full'), img.alt);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBox();
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement &&
        document.activeElement.matches && document.activeElement.matches('img[data-full]')) {
      e.preventDefault();
      open(document.activeElement.getAttribute('data-full'), document.activeElement.alt);
    }
  });
})();
