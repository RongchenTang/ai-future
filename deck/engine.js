/* 答辩网页播放引擎（与风格无关）
   页面写法：<main id="deck"><section class="slide" data-title="封面" data-time="15"><aside class="notes">讲稿</aside>…</section>…</main>
   键盘：→ / 空格 / PageDown 下一步；← / PageUp 上一步；Home / End 首尾页；F 全屏；B 黑屏；P 讲者视图；T 计时条
   翻页笔一般发 PageDown / PageUp，可直接用。
   .step 元素按顺序逐个出现；.count[data-to][data-dec] 进入页面时数字滚动；页面里的 <video> 进入时从头播放，离开时暂停。 */
(function () {
  const W = 1280, H = 720;
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll(':scope > .slide')];
  let cur = 0, step = 0, t0 = null, blank = false;
  const ch = 'BroadcastChannel' in window ? new BroadcastChannel('defense-deck') : null;
  const isPresenter = location.hash === '#presenter';

  // ---- 缩放：舞台 1280×720 等比放进窗口 ----
  function fit() {
    const s = Math.min(innerWidth / W, innerHeight / H);
    deck.style.transform = `translate(${(innerWidth - W * s) / 2}px, ${(innerHeight - H * s) / 2}px) scale(${s})`;
  }
  addEventListener('resize', fit);

  // 默认按文档顺序；元素写了 data-order 时按它排序（左右页交错出现时用）
  const stepsOf = i => [...slides[i].querySelectorAll('.step')]
    .map((el, k) => [el, el.dataset.order ? +el.dataset.order : k + 1])
    .sort((a, b) => a[1] - b[1]).map(x => x[0]);

  function runCounts(root) {
    root.querySelectorAll('.count').forEach(el => {
      const to = +el.dataset.to, dec = +(el.dataset.dec || 0), start = performance.now();
      if (document.documentElement.classList.contains('allsteps')) { el.textContent = to.toFixed(dec); return; }
      // 放在还没出现的 .step 里的数字先归零，等这一步出现时再滚动
      const st = el.closest('.step');
      if (st && !st.classList.contains('shown')) { el.textContent = (0).toFixed(dec); return; }
      (function tick(t) {
        const p = Math.min(1, (t - start) / 1400), e = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * e).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      setTimeout(() => { el.textContent = to.toFixed(dec); }, 1600);
    });
  }

  function render(fromRemote) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === cur);
      s.classList.toggle('past', i < cur);
      s.querySelectorAll('video').forEach(v => {
        if (i === cur) { v.currentTime = 0; v.muted = true; v.play().catch(() => {}); } else v.pause();
      });
    });
    // 当前步数写到页面上（data-step），样式可据此让多个元素同步变化；?all 截图时视为全部展开
    const all = document.documentElement.classList.contains('allsteps');
    stepsOf(cur).forEach((el, k) => el.classList.toggle('shown', all || k < step));
    slides.forEach((s, i) => {
      const k = all || i < cur ? stepsOf(i).length : i === cur ? step : 0;
      s.dataset.step = k;
      // data-on="n"：到第 n 步时加上 .on（用于左右页同步高亮）
      // 还没翻到的页一律不亮，这样 data-on="0" 的元素在进入页面时也会有动画
      s.querySelectorAll('[data-on]').forEach(el => el.classList.toggle('on', all || i < cur || (i === cur && k >= +el.dataset.on)));
    });
    history.replaceState(null, '', isPresenter ? '#presenter' : '#' + (cur + 1));
    document.documentElement.style.setProperty('--progress', ((cur + 1) / slides.length * 100) + '%');
    const pg = document.getElementById('pageNo');
    if (pg) pg.textContent = `${String(cur + 1).padStart(2, '0')} / ${slides.length}`;
    if (!fromRemote && ch) ch.postMessage({ cur, step });
    if (isPresenter) drawPresenter();
  }

  function go(i, s = 0) {
    const prev = cur;
    cur = Math.max(0, Math.min(slides.length - 1, i)); step = s;
    if (t0 === null) t0 = Date.now();
    render();
    if (cur !== prev) runCounts(slides[cur]);
  }
  function next() { const n = stepsOf(cur).length; if (step < n) { step++; render(); runCounts(stepsOf(cur)[step - 1]); } else go(cur + 1); }
  function prev() { if (step > 0) { step--; render(); } else if (cur > 0) go(cur - 1, stepsOf(cur - 1).length); }

  addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'ArrowUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (e.key === 'b' || e.key === 'B' || e.key === '.') { blank = !blank; document.body.classList.toggle('blank', blank); }
    else if (e.key === 'p' || e.key === 'P') window.open(location.pathname + '#presenter', 'presenter', 'width=1100,height=720');
    else if (e.key === 't' || e.key === 'T') document.body.classList.toggle('show-timer');
  });
  // 点击页面空白处前进；页面里的按钮、输入框、拖拽区（.interactive）不触发翻页
  deck.addEventListener('click', e => { if (!e.target.closest('button,a,input,select,textarea,.interactive,video')) next(); });

  if (ch) ch.onmessage = m => { cur = m.data.cur; step = m.data.step; if (t0 === null) t0 = Date.now(); render(true); };

  // ---- 讲者视图：当前页讲稿、下一页标题、建议用时、总计时 ----
  function drawPresenter() {
    let box = document.getElementById('presenter');
    if (!box) {
      document.body.classList.add('presenter-mode');
      box = document.createElement('div'); box.id = 'presenter'; document.body.appendChild(box);
      setInterval(drawPresenter, 1000);
    }
    const s = slides[cur], n = slides[cur + 1];
    const el = t0 === null ? 0 : Math.floor((Date.now() - t0) / 1000);
    const plan = slides.slice(0, cur + 1).reduce((a, x) => a + (+x.dataset.time || 0), 0);
    const notes = s.querySelector('.notes');
    box.innerHTML = `
      <div class="p-top"><b>${cur + 1} / ${slides.length}　${s.dataset.title || ''}</b>
        <span>本页建议 ${s.dataset.time || '-'} 秒</span>
        <span class="${el > plan + 10 ? 'late' : ''}">已用 ${Math.floor(el / 60)}:${String(el % 60).padStart(2, '0')}　｜　按计划此页结束应在 ${Math.floor(plan / 60)}:${String(plan % 60).padStart(2, '0')}</span></div>
      <div class="p-notes">${notes ? notes.innerHTML : '（本页无讲稿）'}</div>
      <div class="p-next">下一页：${n ? (n.dataset.title || '') : '（最后一页）'}　·　步骤 ${step}/${stepsOf(cur).length}</div>`;
  }

  // ---- 计时条（T 键显示）：按 12 分钟算 ----
  const bar = document.createElement('div'); bar.id = 'timerbar'; document.body.appendChild(bar);
  setInterval(() => {
    if (t0 === null) return;
    const el = (Date.now() - t0) / 1000;
    bar.style.width = Math.min(100, el / 720 * 100) + '%';
    bar.classList.toggle('over', el > 690);
  }, 1000);

  fit();
  // 地址 #页 或 #页.步（如 #5.2 = 第 5 页、已出现 2 步），排练时直接跳到某一步
  const [hp, hs] = location.hash.slice(1).split('.').map(x => parseInt(x, 10));
  cur = isPresenter || isNaN(hp) ? 0 : Math.max(0, Math.min(slides.length - 1, hp - 1));
  step = isNaN(hs) ? 0 : Math.max(0, Math.min(stepsOf(cur).length, hs));
  render(true);
  runCounts(slides[cur]);
  // ?adv：载入 0.4 秒后自动前进一步（检查动画中间帧用）
  if (location.search.includes('adv')) setTimeout(next, 400);
  // 手动改地址栏的 #页（或 #页.步）也能跳页
  addEventListener('hashchange', () => {
    if (isPresenter) return;
    const [p, s] = location.hash.slice(1).split('.').map(x => parseInt(x, 10));
    if (!isNaN(p) && (p - 1 !== cur || (!isNaN(s) && s !== step))) go(p - 1, isNaN(s) ? 0 : s);
  });
})();
