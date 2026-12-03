/* P1 开场动画：屏幕亮起 → 打出启动命令 → 小机器人在屏幕里走到边上，跳到桌面 → 飞起一脚踹显示器 → 题目掉下来 */
(function () {
  const s = document.querySelector('.slide.opening'); if (!s || !window.Bot) return;
  const bot = s.querySelector('.op-bot'), shake = s.querySelector('.op-shake'), typed = s.querySelector('.op-type');
  const full = typed.dataset.text.replace('&gt;', '>');
  const W = 108, H = 96;
  const T = (x, y, k = 1) => `translate(${x - W / 2}px,${y - H}px) scale(${k})`;
  let timers = [], loop = null, playing = false;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const pose = o => { bot.innerHTML = Bot.svg(o || {}); };
  const move = (frames, ms, easing = 'ease-in-out') => bot.animate(frames.map(f => ({ transform: T(...f) })), { duration: ms, easing, fill: 'forwards' });
  function walk() { clearInterval(loop); let f = 0; loop = setInterval(() => pose({ step: f++ % 2 === 0 }), 140); }
  function idle() { clearInterval(loop); let t = 0; loop = setInterval(() => { t++; pose({ blink: t % 26 === 0 || t % 26 === 1, cursor: t % 8 < 4 }); }, 110); }
  function reset() {
    timers.forEach(clearTimeout); timers = []; clearInterval(loop); playing = false;
    s.classList.remove('on', 'kicked', 'done'); typed.textContent = '';
    bot.getAnimations().forEach(a => a.cancel()); shake.getAnimations().forEach(a => a.cancel());
    bot.style.opacity = 0; bot.style.transform = T(560, 505, .5); pose({});
  }
  function final() { reset(); s.classList.add('on', 'kicked', 'done'); bot.style.transform = T(1075, 552); bot.style.opacity = 1; idle(); }
  function play() {
    reset(); playing = true;
    at(250, () => s.classList.add('on'));
    at(800, () => { let i = 0; const t = setInterval(() => { typed.textContent = full.slice(0, ++i); if (i >= full.length) clearInterval(t); }, 45); timers.push(t); });
    // 屏幕里走到右下角
    at(1800, () => { bot.style.opacity = 1; walk(); move([[560, 505, .5], [930, 505, .5]], 1300, 'linear'); });
    // 跳出屏幕，落到桌上
    at(3150, () => { clearInterval(loop); pose({ jump: true, armL: 3, armR: 3 });
      move([[930, 505, .5], [985, 400, .75], [1040, 470, .9], [1075, 552, 1]], 650, 'cubic-bezier(.3,0,.6,1)'); });
    at(3800, () => { pose({}); bot.animate([{ transform: T(1075, 552) + ' scaleY(.86)' }, { transform: T(1075, 552) }], { duration: 220, fill: 'forwards' }); });
    at(4150, () => pose({ blink: true }));
    // 飞起一脚
    at(4450, () => { pose({ kick: true, armR: 3 }); move([[1075, 552], [1046, 520]], 170, 'ease-out'); });
    at(4620, () => {
      shake.animate([{ transform: 'none' }, { transform: 'translateX(-14px) rotate(-1.6deg)' }, { transform: 'translateX(8px) rotate(1deg)' },
        { transform: 'translateX(-4px) rotate(-.4deg)' }, { transform: 'none' }], { duration: 650, easing: 'ease-out' });
      s.classList.add('kicked');
    });
    at(4800, () => { pose({ jump: true }); move([[1046, 520], [1065, 500], [1075, 552]], 300, 'ease-in'); });
    at(5150, () => pose({}));
    // 高兴地蹦两下
    at(5500, () => { pose({ armL: 3, armR: 3 });
      move([[1075, 552], [1075, 526], [1075, 552], [1075, 530], [1075, 552]], 700, 'ease-in-out'); });
    at(6300, () => { idle(); playing = false; });
  }
  const sync = () => {
    const act = s.classList.contains('active'), step = +(s.dataset.step || 0);
    if (document.documentElement.classList.contains('allsteps')) { if (!s.classList.contains('done')) final(); return; }
    if (!act) { if (s._wasActive) { reset(); s._wasActive = false; } return; }
    if (!s._wasActive) { s._wasActive = true; step ? final() : play(); }
  };
  new MutationObserver(sync).observe(s, { attributes: true, attributeFilter: ['class', 'data-step'] });
  sync();
})();
