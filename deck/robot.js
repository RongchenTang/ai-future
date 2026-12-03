/* 像素小机器人（沿用 6-2 课件里的小机器人）：Bot.svg(姿势) 返回一段 SVG。
   姿势：{armL, armR, step, blink, cursor, kick, jump}；(0,0) 是像素格左上角，脚底在第 14 行。 */
(function () {
  const PAL = { r: '#D9774A', d: '#A9562F', l: '#EE9A68', k: '#24180F', y: '#E8C27A', s: '#6B5A45' };
  const OUT = '#3A1C10';
  function cells(o) {
    const armL = o.armL ?? 1, armR = o.armR ?? 1, step = !!o.step;
    const m = new Map(), S = (x, y, c) => m.set(x + ',' + y, c);
    S(7, 0, 'y'); S(7, 1, 's');                                   // 天线
    for (let y = 2; y <= 9; y++) for (let x = 2; x <= 11; x++) S(x, y, y === 2 ? 'l' : (x === 11 || y === 9) ? 'd' : 'r');
    if (o.blink) { S(5, 5, 'k'); S(8, 5, 'k'); } else { S(5, 4, 'k'); S(5, 5, 'k'); S(8, 4, 'k'); S(8, 5, 'k'); }
    for (let x = 4; x <= 9; x++) S(x, 7, 'd'); if (o.cursor !== false) S(5, 7, 'y');   // 嘴里的小光标
    const ly = 5 - armL, ry = 5 - armR;
    S(0, ly, 'l'); S(1, ly, 'r'); S(0, ly + 1, 'r'); S(1, ly + 1, 'r'); S(12, ry, 'r'); S(13, ry, 'r'); S(12, ry + 1, 'r'); S(13, ry + 1, 'd');
    if (o.kick) {                                                 // 左腿朝左踢出去
      S(4, 10, 'r'); S(3, 11, 'r'); S(2, 11, 'r'); S(1, 11, 'r'); S(0, 11, 'd'); S(0, 10, 'd');
      for (let y = 10; y <= 12; y++) S(9, y, 'r'); S(9, 13, 'd'); S(10, 13, 'd');
    } else if (o.jump) {                                          // 腾空：两条腿收起
      for (let y = 10; y <= 11; y++) { S(4, y, 'r'); S(9, y, 'r'); } S(3, 12, 'd'); S(4, 12, 'd'); S(9, 12, 'd'); S(10, 12, 'd');
    } else {
      const l1 = step ? 1 : 0, l2 = step ? 0 : 1;
      for (let y = 10; y <= 12 - l1; y++) S(4, y, 'r'); S(3, 13 - l1, 'd'); S(4, 13 - l1, 'd');
      for (let y = 10; y <= 12 - l2; y++) S(9, y, 'r'); S(9, 13 - l2, 'd'); S(10, 13 - l2, 'd');
    }
    return m;
  }
  function svg(o = {}) {
    const m = cells(o), out = new Set();
    m.forEach((_, k) => { const [x, y] = k.split(',').map(Number);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const kk = (x + dx) + ',' + (y + dy); if (!m.has(kk)) out.add(kk); }); });
    let r = '';
    out.forEach(k => { const [x, y] = k.split(','); r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${OUT}"/>`; });
    m.forEach((c, k) => { const [x, y] = k.split(','); r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`; });
    // viewBox 留出外框一格；脚底在 y=14
    return `<svg viewBox="-2 -1 18 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${r}</svg>`;
  }
  window.Bot = { svg };
})();
