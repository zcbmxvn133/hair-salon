/* 依老師範例初始化 WOW；保留原 app.js 的會員及預約邏輯 */
if (typeof WOW !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new WOW({animateClass: 'animate__animated', live: false}).init();
} else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.style.visibility = 'visible';
      target.classList.add('animate__animated');
      observer.unobserve(target);
    });
  });
  document.querySelectorAll('.wow').forEach(el => {
    el.style.animationDuration = el.dataset.wowDuration || '1s';
    el.style.animationDelay = el.dataset.wowDelay || '0s';
    el.style.visibility = 'hidden';
    observer.observe(el);
  });
}
/* jQuery：導覽目前區塊提示，不攔截原本的點擊事件 */
if (window.jQuery) {
  jQuery(function ($) {
    const links = $('.nav-list .nav-link');
    function update() {
      let current = '';
      $('main section[id]').each(function () {
        if (this.getBoundingClientRect().top <= 130) current = this.id;
      });
      links.removeClass('classroom-current');
      links.filter(function () { return this.getAttribute('href') === '#' + current; }).addClass('classroom-current');
    }
    $(window).on('scroll resize', update); update();
  });
}

/* 品牌實績：CounterUp2 優先，離線時使用原生計數動畫 */
(() => {
  const section = document.getElementById('brand-stats');
  if (!section) return;
  const years = document.getElementById('brand-years');
  const now = new Date();
  years.dataset.value = Math.max(0, now.getFullYear() - 2019 - (now.getMonth() < 4 ? 1 : 0));
  const counters = [...section.querySelectorAll('.brand-counter')];
  const format = (el, value) => Number(value).toLocaleString('en-US', {minimumFractionDigits:Number(el.dataset.decimals || 0),maximumFractionDigits:Number(el.dataset.decimals || 0)});
  counters.forEach(el => el.textContent = format(el, el.dataset.value));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function start() {
    const counterUp = window.counterUp && (window.counterUp.default || window.counterUp);
    if (typeof counterUp === 'function') {
      try { counters.forEach(el => counterUp(el, {duration:2000,delay:16})); return; } catch (err) { /* fallback */ }
    }
    const begin = performance.now();
    function tick(time) {
      const progress = Math.min(1,(time-begin)/2000);
      counters.forEach(el => el.textContent = format(el, Number(el.dataset.value)*progress));
      if(progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if(entries.some(entry => entry.isIntersecting)){ observer.disconnect(); start(); }
    }, {threshold:0.25});
    observer.observe(section.querySelector('.brand-stats-grid'));
  } else start();
})();
