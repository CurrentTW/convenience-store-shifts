/* Current embed resize v1: exact approved parents, no content or credentials. */
(() => {
  'use strict';
  if (window.parent === window) return;
  const parents = new Set(['https://current-preview.pages.dev', 'https://thecurrentsnews.com']);
  const content = document.querySelector('main');
  if (!content) return;
  let session;
  let origin;
  let previous;
  let timer;
  let animation;
  let stopped = false;
  const report = () => {
    timer = undefined;
    if (stopped || !session) return;
    animation = requestAnimationFrame(() => {
      animation = undefined;
      if (stopped || !session) return;
      const rect = content.getBoundingClientRect();
      const style = getComputedStyle(content);
      // Intrinsic main includes its padding, even when iframe viewport is taller.
      const height = Math.ceil(rect.height + content.offsetTop + (parseFloat(style.marginBottom) || 0));
      if (!Number.isFinite(height) || height < 100 || height > 6000 || height === previous) return;
      previous = height;
      window.parent.postMessage({ type: 'current:embed:height', version: 1, session, height }, origin);
    });
  };
  const schedule = () => {
    if (!stopped && session && timer === undefined && animation === undefined) timer = setTimeout(report, 100);
  };
  const receive = (event) => {
    if (event.source !== window.parent || !parents.has(event.origin)) return;
    const data = event.data;
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).sort().join(',') !== 'session,type,version' ||
      data.type !== 'current:embed:init' || data.version !== 1 ||
      typeof data.session !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.session)) return;
    session = data.session;
    origin = event.origin;
    previous = undefined;
    schedule();
  };
  const observer = new ResizeObserver(schedule);
  observer.observe(content);
  window.addEventListener('message', receive);
  window.addEventListener('resize', schedule);
  document.fonts.ready.then(schedule);
  document.fonts.addEventListener('loadingdone', schedule);
  window.addEventListener('pagehide', () => {
    stopped = true;
    observer.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(animation);
    window.removeEventListener('message', receive);
    window.removeEventListener('resize', schedule);
    document.fonts.removeEventListener('loadingdone', schedule);
  }, { once: true });
})();
