/* Pearl Smile · سلوكيات بسيطة: شريط تقدم القراءة + زر الرجوع لأعلى.
   مفيش أي اعتماد على مكتبات، ومفيش أي تعديل على محتوى الصفحة. */
(function () {
  'use strict';
  if (window.__psPremium) return;
  window.__psPremium = true;

  var bar = document.createElement('div');
  bar.className = 'ps-progress';
  bar.setAttribute('aria-hidden', 'true');
  var fill = document.createElement('span');
  bar.appendChild(fill);
  document.body.appendChild(bar);

  var top = document.createElement('button');
  top.className = 'ps-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'ارجع لأول الصفحة');
  top.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>';
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(top);

  var raf = false;
  function update() {
    raf = false;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    fill.style.width = Math.min(100, Math.max(0, pct * 100)) + '%';
    if ((h.scrollTop || document.body.scrollTop) > 600) top.classList.add('show');
    else top.classList.remove('show');
  }
  function onScroll() {
    if (!raf) { raf = true; window.requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
