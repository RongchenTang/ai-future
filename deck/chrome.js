/* 1) 图标：<i class="ic" data-i="gear"></i> 换成线条图标
   2) 每页套上显示器：屏幕、深蓝菜单栏（五章导航 + 金色标签 + 页码）、底座
   3) 换章时小机器人沿菜单栏走过去，金色标签跟着它滑到新的一章 */
(function () {
  const P = {
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    chart: '<path d="M3 21h18"/><path d="M6 17v-5M11 17V7M16 17v-8M21 17v-3"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
    cloud: '<path d="M16 16l-4-4-4 4M12 12v9"/><path d="M20.4 18.4A5 5 0 0 0 18 9h-1.3A8 8 0 1 0 3 16.3"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    git: '<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2M14 18h2"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.7-4 3-9 3s-9-1.3-9-3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
    search: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4"/><path d="M14 2v6h6v2"/><circle cx="16" cy="16" r="4"/><path d="m22 22-3.2-3.2"/>',
    ruler: '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>',
    sprout: '<path d="M7 21h10M12 21V11"/><path d="M12 11C12 6 8.5 4 4 4c0 4.5 3 7 8 7zM12 11c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 2-.8 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A5.6 5.6 0 0 0 22 10c0-4.4-4.5-8-10-8z"/>',
    graph: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="M10.5 7.6 6.5 16.4M13.5 7.6l4 8.8M8 19h8"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    award: '<circle cx="12" cy="8" r="7"/><path d="M8.2 13.9 7 23l5-3 5 3-1.2-9.1"/>',
    coins: '<ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v12c0 1.7 2.7 3 6 3 1 0 2-.1 2.8-.4M3 12c0 1.7 2.7 3 6 3 .6 0 1.2 0 1.7-.1M15 6v4"/><circle cx="17" cy="16" r="5"/><path d="m15.5 14 1.5 2 1.5-2M17 16v3M15.5 17h3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    brain: '<path d="M9.5 2a2.5 2.5 0 0 0-2.5 2.5v.3A3 3 0 0 0 4 7.8a3 3 0 0 0-1 5.7A3 3 0 0 0 6 18a3 3 0 0 0 3.5 3A2.5 2.5 0 0 0 12 19.5v-15A2.5 2.5 0 0 0 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.3a3 3 0 0 1 3 3 3 3 0 0 1 1 5.7 3 3 0 0 1-3 4.5 3 3 0 0 1-3.5 3 2.5 2.5 0 0 1-2.5-1.5"/>',
    sun: '<path d="M2 20h20M5 16a7 7 0 0 1 14 0"/><path d="M12 3v3M4.2 7.2l2 2M19.8 7.2l-2 2M1 13h3M20 13h3"/>',
    brush: '<path d="M18.4 2.6a2 2 0 0 1 3 3L12 15l-3-3z"/><path d="M9 12c-2 0-4 1.5-4 4 0 1.5-1 3-3 3 1 1.5 3 2 5 2 3 0 5-2 5-5"/>',
    cube: '<path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6M2 13v3M22 13v3"/><circle cx="12" cy="3" r="1"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  };
  document.querySelectorAll('i.ic[data-i]').forEach(el => { el.innerHTML = `<svg viewBox="0 0 24 24">${P[el.dataset.i] || ''}</svg>`; });

  const CH = ['课程与学情', '教学痛点', '创新举措', '成效与推广', '展望'];
  const all = [...document.querySelectorAll('#deck > .slide')], total = all.length, pad = n => String(n).padStart(2, '0');
  all.forEach(s => {
    const page = [...s.children].find(c => c.classList.contains('page'));
    if (!page) return;
    const n = +s.dataset.p || 0, ch = +s.dataset.ch || 0;
    const mon = document.createElement('div'); mon.className = 'mon';
    mon.innerHTML = `<div class="scr"><div class="bar"><span class="brand">唐榕辰<small>《人工智能与未来》</small></span><i class="sep"></i>`
      + `<nav><span class="gold"></span>${CH.map((t, i) => `<b class="${i + 1 === ch ? 'on' : ''}">${t}</b>`).join('<em>/</em>')}<span class="navbot"></span></nav>`
      + `<span class="no">${pad(n)} / ${pad(total)}</span></div></div><div class="chin"><i></i></div>`;
    mon.firstElementChild.appendChild(page);
    s.prepend(mon); mon.insertAdjacentHTML('afterend', '<div class="stand"></div>');
  });

  // 金色标签放到第 ch 章（ch=0 时放在课程名后面、宽度为 0）
  const tabBox = (nav, ch) => {
    const b = nav.querySelectorAll('b')[ch - 1];
    return b ? { x: b.offsetLeft, w: b.offsetWidth } : { x: -10, w: 0 };
  };
  const place = (nav, ch) => { const g = nav.querySelector('.gold'), t = tabBox(nav, ch); g.style.left = t.x + 'px'; g.style.width = t.w + 'px'; };
  all.forEach(s => { const nav = s.querySelector('.bar nav'); if (nav) place(nav, +s.dataset.ch || 0); });

  let lastCh = 0;
  function onActive(s) {
    const nav = s.querySelector('.bar nav'), ch = +s.dataset.ch || 0;
    if (!nav) { lastCh = 0; return; }
    const from = lastCh; lastCh = ch;
    const g = nav.querySelector('.gold'), bot = nav.querySelector('.navbot');
    g.getAnimations().forEach(a => a.cancel()); bot.getAnimations().forEach(a => a.cancel()); clearInterval(bot._t);
    place(nav, ch);
    if (from === ch || document.documentElement.classList.contains('allsteps') || !window.Bot) return;
    const a = tabBox(nav, from), b = tabBox(nav, ch);
    const dist = Math.abs(b.x - a.x), dur = Math.max(700, Math.min(1500, dist * 2.4)), dir = b.x >= a.x ? 1 : -1;
    const ax = a.x + a.w / 2 - 15, bx = b.x + b.w / 2 - 15;
    // 金色标签：先跟着机器人移动，最后落到新的一章
    g.animate([{ left: a.x + 'px', width: Math.max(a.w, 4) + 'px', opacity: from ? 1 : 0 }, { left: b.x + 'px', width: b.w + 'px', opacity: 1 }],
      { duration: dur, delay: 250, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'backwards' });
    let f = 0; bot.innerHTML = Bot.svg({}); bot._t = setInterval(() => { bot.innerHTML = Bot.svg({ step: f++ % 2 === 0, armL: 2, armR: 2 }); }, 120);
    const fl = dir < 0 ? ' scaleX(-1)' : '';
    bot.animate([
      { opacity: 0, transform: `translateX(${ax}px) translateY(-8px)${fl}` },
      { opacity: 1, transform: `translateX(${ax}px) translateY(0)${fl}`, offset: .12 },
      { opacity: 1, transform: `translateX(${bx}px) translateY(0)${fl}`, offset: .82 },
      { opacity: 1, transform: `translateX(${bx}px) translateY(-10px)${fl}`, offset: .9 },
      { opacity: 0, transform: `translateX(${bx}px) translateY(-14px)${fl}` }],
      { duration: dur + 600, easing: 'linear' }).onfinish = () => clearInterval(bot._t);
  }
  all.forEach(s => new MutationObserver(() => {
    if (s.classList.contains('active') && !s._on) { s._on = true; onActive(s); }
    else if (!s.classList.contains('active')) s._on = false;
  }).observe(s, { attributes: true, attributeFilter: ['class'] }));
})();
