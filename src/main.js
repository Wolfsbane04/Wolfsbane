(function () {
  var $ = function (s) { return document.querySelector(s) }, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* sparkles */
  var fx = $('#fx'), cx = fx.getContext('2d'), P = [], W, H;
  function size() { var r = devicePixelRatio || 1; W = fx.width = innerWidth * r; H = fx.height = innerHeight * r } size(); addEventListener('resize', size);
  for (var i = 0; i < (innerWidth < 600 ? 30 : 55); i++)P.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .4, s: Math.random() * .0003 + .0001, w: Math.random() * 6 });
  function tick(t) {
    cx.clearRect(0, 0, W, H); var r = devicePixelRatio || 1; P.forEach(function (p) {
      p.y -= p.s; if (p.y < -.02) { p.y = 1.02; p.x = Math.random() }
      cx.globalAlpha = .25 + .6 * Math.abs(Math.sin(t / 900 + p.w)); cx.fillStyle = '#ffdcd4'; cx.beginPath(); cx.arc((p.x + Math.sin(t / 2600 + p.w) * .012) * W, p.y * H, p.r * r, 0, 6.3); cx.fill()
    });
    if (!reduce) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick);
  /* parallax */
  var items = [].slice.call(document.querySelectorAll('[data-s]')), base = [], ticking = false;
  function measure() { base = items.map(function (e) { var t = e.style.transform; e.style.transform = ''; var r = e.getBoundingClientRect(), c = r.top + scrollY + r.height / 2; e.style.transform = t; return c }) }
  function par() {
    ticking = false; var mid = scrollY + innerHeight / 2; items.forEach(function (e, i) {
      var d = mid - base[i], y = d * parseFloat(e.dataset.s), x = d * parseFloat(e.dataset.x || 0), r = parseFloat(e.dataset.r || 0) * d / 1000, f = e.classList.contains('sp') && e.style.right && e.style.transform.indexOf('scaleX') > -1 ? ' scaleX(-1)' : '';
      e.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + r.toFixed(2) + 'deg)' + f
    })
  }
  function req() { if (!ticking && !reduce) { ticking = true; requestAnimationFrame(par) } }
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', function () { measure(); par() }); addEventListener('load', function () { measure(); par() });
  measure(); par();
  /* reveals */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .15 });
  document.querySelectorAll('.rv').forEach(function (e, i) { io.observe(e) });
  /* music */
  var playing = false, au = new Audio(); au.src = "/assets/wedding-music.mp3"; au.loop = true; au.preload = 'none'; au.volume = .7;
  function start() { var p = au.play(); if (p && p.catch) p.catch(function () { }); playing = true; ui() }
  function stop() { au.pause(); playing = false; ui() }
  function ui() { $('#mus').setAttribute('aria-pressed', playing); $('#mt').textContent = playing ? 'Music on' : 'Music off' }
  $('#mus').onclick = function () { playing ? stop() : start() };
  /* The cover uses a calm, minimal motion treatment to match the invitation palette. */
  /* envelope gate */
  var opened = false;
  $('#seal').onclick = function () {
    if (opened) return; opened = true;
    $('#gate').classList.add('opening');
    start(); $('#mus').classList.add('on');
    setTimeout(function () {
      $('#gate').classList.add('gone');
      document.body.classList.remove('lock');
      document.body.classList.add('ready');
      scrollTo(0, 0);
      requestAnimationFrame(function () { measure(); par() });
    }, 3500);
  };
  /* guide guests from the hero into the full invitation */
  var cue = $('#continueCue'), cueDismissed = false;
  cue.addEventListener('click', function () {
    cue.classList.add('dismissed'); cueDismissed = true;
    $('#date').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  addEventListener('scroll', function () {
    if (!opened || cueDismissed) return;
    if (scrollY > 45) { cue.classList.add('dismissed'); cueDismissed = true }
  }, { passive: true });
  /* scratch */
  var sc = $('#sc'), cv = $('#scv'), c = cv.getContext('2d'), down = false, done = false, mv = 0;
  function paint() {
    var w = sc.clientWidth, h = sc.clientHeight, r = Math.min(devicePixelRatio || 1, 1.5); cv.width = w * r; cv.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); c.globalCompositeOperation = 'source-over';
    var g = c.createRadialGradient(w * .35, h * .3, 10, w / 2, h / 2, w * .6); g.addColorStop(0, '#fff0e8'); g.addColorStop(.5, '#f3b6ae'); g.addColorStop(1, '#b97a9a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(60,30,80,.6)'; c.font = 'italic 26px Bodoni Moda,Georgia,serif'; c.textAlign = 'center'; c.fillText('scratch here', w / 2, h / 2 + 8); c.globalCompositeOperation = 'destination-out'
  }
  paint(); addEventListener('resize', function () { if (!done) paint() });
  function dot(e) { var b = cv.getBoundingClientRect(); c.beginPath(); c.arc(e.clientX - b.left, e.clientY - b.top, 42, 0, 6.3); c.fill(); if (++mv % 3 === 0) chk() }
  function chk() { if (done) return; var d = c.getImageData(0, 0, cv.width, cv.height).data, n = 0, t = 0; for (var i = 3; i < d.length; i += 256) { t++; if (d[i] < 20) n++ } if (n / t > .18) rev() }
  function rev() { if (done) return; done = true; sc.classList.add('done'); $('#rev').style.display = 'none'; for (var i = 0; i < 40; i++)P.push({ x: .5, y: .5, r: Math.random() * 2.4 + 1, s: -(Math.random() * .003), w: Math.random() * 6 }); setTimeout(function () { P.length = Math.min(P.length, 70) }, 4500) }
  cv.addEventListener('pointerdown', function (e) { down = true; cv.setPointerCapture(e.pointerId); dot(e) });
  cv.addEventListener('pointermove', function (e) { if (down) dot(e) });
  ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { down = false; chk() }) });
  $('#rev').onclick = rev;
  /* countdown: 11:00 AM IST */
  var T = new Date('2027-01-17T11:00:00+05:30').getTime();
  function pad(n) { return n < 10 ? '0' + n : '' + n }
  function cd() {
    var d = T - Date.now(); if (d <= 0) { $('#cd').style.display = 'none'; $('#cdsub').style.display = 'none'; $('#after').style.display = 'block'; return }
    var s = Math.floor(d / 1000); $('#cdd').textContent = Math.floor(s / 86400); $('#cdh').textContent = pad(Math.floor(s % 86400 / 3600)); $('#cdm').textContent = pad(Math.floor(s % 3600 / 60)); $('#cds').textContent = pad(s % 60)
  }
  cd(); setInterval(cd, 1000);

})();
