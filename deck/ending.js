/* P19 结尾：小机器人从右边走进来站在显示器前；按一下，它跳回屏幕里，屏幕像老电视一样关掉，只留下二维码 */
(function () {
  const s = document.querySelector('.slide.ending'); if (!s || !window.Bot) return;
  const bot = s.querySelector('.end-bot');
  const W = 96, H = 85, T = (x, y, k = 1, f = 1) => `translate(${x - W / 2}px,${y - H}px) scale(${k * f},${k})`;
  let loop = null, timers = [], state = -1;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const pose = o => { bot.innerHTML = Bot.svg(o || {}); };
  const move = (fr, ms, easing = 'ease-in-out') => bot.animate(fr.map(f => ({ transform: T(...f) })), { duration: ms, easing, fill: 'forwards' });
  const walk = () => { clearInterval(loop); let f = 0; loop = setInterval(() => pose({ step: f++ % 2 === 0 }), 140); };
  const idle = () => { clearInterval(loop); let t = 0; loop = setInterval(() => { t++; pose({ blink: t % 26 < 2, cursor: t % 8 < 4, armR: t % 30 < 10 ? 3 : 1 }); }, 110); };
  const clear = () => { timers.forEach(clearTimeout); timers = []; clearInterval(loop); bot.getAnimations().forEach(a => a.cancel()); };
  function enter() {
    clear(); s.classList.remove('off'); bot.style.opacity = 1; bot.style.transform = T(1330, 716, 1, -1); walk();
    move([[1330, 716, 1, -1], [1150, 716, 1, -1]], 1500, 'linear');
    at(1550, () => { bot.style.transform = T(1150, 716, 1, -1); idle(); });
  }
  function leave() {
    clear(); pose({ jump: true, armL: 3, armR: 3 });
    move([[1150, 716, 1, -1], [1060, 560, .8, -1], [990, 600, .55, -1]], 700, 'cubic-bezier(.3,0,.6,1)');
    at(720, () => { pose({ armL: 3, armR: 3 }); });
    at(1000, () => { bot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }); s.classList.add('off'); });
  }
  function still(off) { clear(); s.classList.toggle('off', off); bot.style.opacity = off ? 0 : 1; bot.style.transform = T(1150, 716, 1, -1); pose({}); }
  const sync = () => {
    const act = s.classList.contains('active'), step = +(s.dataset.step || 0);
    if (document.documentElement.classList.contains('allsteps')) { still(true); state = 1; return; }
    if (!act) { if (state !== -1) { clear(); s.classList.remove('off'); bot.style.opacity = 0; state = -1; } return; }
    if (state === -1) { state = step; step ? still(true) : enter(); return; }
    if (step !== state) { state = step; step ? leave() : enter(); }
  };
  new MutationObserver(sync).observe(s, { attributes: true, attributeFilter: ['class', 'data-step'] });
  sync();
})();
