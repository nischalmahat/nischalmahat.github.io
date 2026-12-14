/* Local icon set.
   Replaces every <i data-lucide="name"></i> with an inline SVG.
   Kept in the repository on purpose: the icons used to come from a CDN,
   and if that CDN was slow or blocked the whole site lost its icons. */
(function () {
  'use strict';

  var P = {
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    'arrow-left':     '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    'arrow-up':       '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    'image':          '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    'clock':          '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'mail':           '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
    'map-pin':        '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'info':           '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'printer':        '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    'download':       '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    'eye':            '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    'zoom-in':        '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    'bar-chart-3':    '<path d="M3 3v18h18"/><path d="M8 17V10"/><path d="M13 17V6"/><path d="M18 17v-4"/>',
    'sigma':          '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    'graduation-cap': '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
    'git-branch':     '<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    'flask-conical':  '<path d="M10 2v7.5L4.2 19.4A1 1 0 0 0 5 21h14a1 1 0 0 0 .8-1.6L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    'code-2':         '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    'dna':            '<path d="M5 3c0 4.5 14 4.5 14 9s-14 4.5-14 9"/><path d="M19 3c0 4.5-14 4.5-14 9s14 4.5 14 9"/><path d="M8 7h8"/><path d="M8 17h8"/>',
    'workflow':       '<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M6.5 9v4a2 2 0 0 0 2 2H14"/>',
    'microscope':     '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 0 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1 2-2h1V5a2 2 0 0 0-2-2H9"/><path d="M12 5v5"/>'
  };

  function draw() {
    var nodes = document.querySelectorAll('[data-lucide]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var body = P[el.getAttribute('data-lucide')];
      if (!body) { el.remove(); continue; }   /* never leave an empty gap */
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      svg.innerHTML = body;
      if (el.getAttribute('style')) svg.setAttribute('style', el.getAttribute('style'));
      if (el.className) svg.setAttribute('class', el.className);
      el.parentNode.replaceChild(svg, el);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', draw);
  } else {
    draw();
  }
})();
