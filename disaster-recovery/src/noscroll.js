/* NO AUTO-SCROLL : la page reste en haut tant que l'utilisateur n'a rien touché (chargement + 3 s). */
(function () {
  if (window.__noAutoScroll) return;
  window.__noAutoScroll = true;
  try { if (location.hash || /(?:^|;\s*)top=/.test(document.cookie)) return; } catch (e) {}   // ancre ou retour de formulaire : défilement voulu
  var armed = true, timer = 0;
  function disarm() { armed = false; }
  ['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, disarm, { capture: true, passive: true, once: true });
  });
  function arm_end() { clearTimeout(timer); timer = setTimeout(disarm, 3000); }
  if (document.readyState === 'complete') arm_end(); else window.addEventListener('load', arm_end);
  setTimeout(disarm, 30000);                                                                    // filet de sécurité
  var sIV = Element.prototype.scrollIntoView, focus = HTMLElement.prototype.focus;
  Element.prototype.scrollIntoView = function () { if (armed) return; return sIV.apply(this, arguments); };
  HTMLElement.prototype.focus = function (o) { return focus.call(this, armed ? { preventScroll: true } : o); };
  ['scrollTo', 'scroll', 'scrollBy'].forEach(function (n) {
    var f = window[n];
    window[n] = function () { if (armed) return; return f.apply(window, arguments); };
  });
  document.addEventListener('scroll', function (e) {                                            // scrollTop direct (jQuery…) sur la page
    if (!armed || e.target !== document) return;
    var se = document.scrollingElement || document.documentElement;
    if (se.scrollTop > 0) se.scrollTop = 0;
  }, { capture: true, passive: true });
})();
