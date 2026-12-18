// Pelak — Copyright (c) 2026 PDNC. See LICENSE.md and LICENSE-PERMISSIONS.md
// Christmas theme, Dec 15 to Jan 5. Preview any day with ?xmas, hide with ?xmas=0, turn off with sections.xmas in site.config.js
(function(){
  try {
    var d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    var on = (m === 12 && day >= 15) || (m === 1 && day <= 5) || /[?&]xmas(=|&|$)/.test(location.search);
    if (window.SITE.off.indexOf('xmas') !== -1 || !on || /[?&]xmas=0/.test(location.search)) return;
    var root = document.documentElement, body = document.body;
    root.classList.add('xmas');
    function add(tag, cls, parent){ var e = document.createElement(tag); if (cls) e.className = cls; (parent || body).appendChild(e); return e; }
    var cols = ['#e8434a', '#2fbf71', '#ffc94a', '#5aa9ff'];
    // string lights
    var L = add('div', null); L.id = 'xmas-lights'; add('div', 'wire', L);
    var n = Math.ceil(innerWidth / 38);
    for (var k = 0; k < n; k++){
      var b = add('i', null, L), x = (k + .5) * (100 / n), c = cols[k % 4];
      b.style.left = x + '%'; b.style.top = (4 + Math.sin(x / 100 * Math.PI) * 10) + 'px';
      b.style.background = c; b.style.boxShadow = '0 0 12px 3px ' + c; b.style.animationDelay = ((k % 4) * .6) + 's';
    }
    // hanging ornaments
    [[18,20],[30,36],[40,24],[54,38],[66,28],[76,18]].forEach(function(o, i){
      var e = add('div', 'xm-orn' + (o[0] > 45 ? ' far' : '')); e.style.left = o[0] + '%'; e.style.height = o[1] + 'px'; e.style.color = cols[i % 4]; e.style.animationDelay = (i * .5) + 's';
      var bb = add('b', null, e); bb.style.background = 'radial-gradient(circle at 35% 30%,#fff8,' + cols[i % 4] + ' 55%)';
    });
    function svgBg(w, h, inner){
      return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + inner + '</svg>') + '")';
    }
    // snowy ground with trees at the end of the page
    var sc = add('div', null); sc.id = 'xmas-scene'; sc.setAttribute('aria-hidden', 'true');
    var t1 = add('div', 'xm-tree', sc); t1.textContent = '🎄'; t1.style.left = '14px';
    var t2 = add('div', 'xm-tree', sc); t2.textContent = '🎄'; t2.style.right = '14px'; t2.style.animationDelay = '-2s';
    add('div', 'xm-gift', sc).textContent = '🎁';
    add('div', 'hill', sc).style.backgroundImage = svgBg(1000, 64,
      '<path d="M0 30 C140 4 280 10 420 30 S720 50 1000 14 V64 H0Z" fill="#c9d9e6"/><path d="M0 40 C120 22 260 46 430 42 S800 22 1000 38 V64 H0Z" fill="#f6fafd"/>');
    // snow lying on the cards: thick over the rounded corners, lumpy in between
    function capSvg(w, seed){
      var rnd = function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var pts = [[0, 30], [10, 25], [24, 15]], x = 24;
      while (x < w - 60){ x += 16 + rnd() * 22; pts.push([x, 6 + rnd() * 9]); }
      pts.push([w - 24, 15], [w - 10, 25], [w, 30]);
      var mk = function(dy){
        var p = 'M0 0 L0 ' + (pts[0][1] + dy);
        for (var a = 0; a < pts.length - 1; a++){
          var mx = (pts[a][0] + pts[a + 1][0]) / 2, my = (pts[a][1] + pts[a + 1][1]) / 2 + dy;
          p += ' Q' + pts[a][0].toFixed(1) + ' ' + (pts[a][1] + dy).toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
        }
        return p + ' L' + w + ' ' + (30 + dy) + ' L' + w + ' 0Z';
      };
      return svgBg(w, 34, '<path d="' + mk(0) + '" fill="#b9cfe0"/><path d="' + mk(-2.5) + '" fill="#fbfdff"/>');
    }
    var snowy = document.querySelectorAll('.tile, .video, .posts, .project, .quick .qrow, .mine .mc');
    [].forEach.call(snowy, function(card, ci){
      var cap = add('div', 'xm-cap', card), last = 0; cap.setAttribute('aria-hidden', 'true');
      var draw = function(){
        var w = Math.round(card.offsetWidth);
        if (!w || w === last) return;
        last = w; cap.style.backgroundImage = capSvg(w, 1234 + ci * 7919); cap.style.backgroundSize = '100% 100%';
      };
      draw();
      if (window.ResizeObserver) new ResizeObserver(draw).observe(card); else addEventListener('resize', draw);
    });
    // sparkles
    for (var i = 0; i < 14; i++){
      var s = add('div', 'xm-sp'); s.textContent = '✦';
      s.style.left = (Math.random() * 96) + '%'; s.style.top = (8 + Math.random() * 80) + '%';
      s.style.fontSize = (8 + Math.random() * 10) + 'px'; s.style.animationDelay = (Math.random() * 2) + 's';
    }
    // santa hat on the logo
    var mw = document.querySelector('.mark-wrap');
    if (mw){
      if (getComputedStyle(mw).position === 'static') mw.style.position = 'relative';
      var h = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      h.setAttribute('viewBox', '0 0 100 80'); h.setAttribute('class', 'xm-hat'); h.setAttribute('aria-hidden', 'true');
      h.innerHTML = '<path d="M8 66 C20 14 62 4 88 52 L92 66 Z" fill="#d9262e"/><path d="M8 66 C30 40 60 36 92 66 Z" fill="#a31a21" opacity=".35"/><rect x="2" y="60" width="96" height="16" rx="8" fill="#fff"/><circle cx="90" cy="54" r="9" fill="#fff"/>';
      mw.appendChild(h);
    }
    // greeting pill, fades after a few seconds
    var gr = add('div', null); gr.id = 'xmas-greet';
    gr.textContent = root.getAttribute('lang') === 'en' ? '🎄 Merry Christmas!' : '🎄 کریسمس مبارک!';
    setTimeout(function(){ gr.style.opacity = '0'; }, 7000);
    // snow
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce){
      var cv = add('canvas', null); cv.id = 'xmas-snow';
      var cx = cv.getContext('2d');
      var rs = function(){ cv.width = innerWidth; cv.height = innerHeight; };
      rs(); addEventListener('resize', rs);
      var fl = [];
      for (var j = 0; j < 80; j++) fl.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1 + Math.random() * 2.6, v: .4 + Math.random() * 1.1, p: Math.random() * 6 });
      (function f(){
        if (!root.classList.contains('lite')){
          cx.clearRect(0, 0, cv.width, cv.height); cx.fillStyle = 'rgba(255,255,255,.85)';
          for (var q = 0; q < fl.length; q++){
            var o = fl[q]; o.y += o.v; o.p += .012; o.x += Math.sin(o.p) * .5;
            if (o.y > cv.height + 5){ o.y = -5; o.x = Math.random() * cv.width; }
            cx.beginPath(); cx.arc(o.x, o.y, o.r, 0, 6.3); cx.fill();
          }
        }
        requestAnimationFrame(f);
      })();
    }
  } catch (e) {}
})();
