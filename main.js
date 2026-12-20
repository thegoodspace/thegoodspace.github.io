// The Good Space · interazioni del sito
document.addEventListener('DOMContentLoaded', function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menu mobile
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Titoli: se ci sono due frasi, la seconda va a capo solo se ognuna sta su una riga
  document.querySelectorAll('h1:not(.nobr), h2:not(.nobr)').forEach(function (h) {
    var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (t) {
      var parts = t.textContent.split(/([.?!…]["”’]?)\s+(?=\S)/);
      var mk = function () { var sp = document.createElement('span'); sp.className = 'tbr'; sp.textContent = ' '; return sp; };
      if (parts.length > 1) {
        var frag = document.createDocumentFragment();
        for (var i = 0; i < parts.length; i += 2) {
          frag.appendChild(document.createTextNode(parts[i] + (parts[i + 1] || '')));
          if (i + 2 < parts.length) frag.appendChild(mk());
        }
        var last = frag.lastChild;
        t.parentNode.replaceChild(frag, t);
        t = last;
      }
      var m = t.textContent.match(/[.?!…]["”’]?(\s+)$/);
      if (m && t.parentNode && t.nextSibling) {
        t.textContent = t.textContent.slice(0, -m[1].length);
        t.parentNode.insertBefore(mk(), t.nextSibling);
      }
    });
    h.querySelectorAll('br').forEach(function (b) { b.remove(); });
  });
  function linesOf(range) {
    var tops = [];
    Array.prototype.forEach.call(range.getClientRects(), function (r) {
      if (r.width < 2) return;
      if (!tops.some(function (t) { return Math.abs(t - r.top) < r.height * 0.5; })) tops.push(r.top);
    });
    return tops.length;
  }
  function fitTitles() {
    document.querySelectorAll('h1, h2').forEach(function (h) {
      var brs = h.querySelectorAll('.tbr');
      if (!brs.length) return;
      brs.forEach(function (b) { b.classList.add('on'); });
      var ok = true, start = null;
      var list = Array.prototype.slice.call(brs).concat([null]);
      list.forEach(function (b) {
        var r = document.createRange();
        if (start) r.setStartAfter(start); else r.setStart(h, 0);
        if (b) r.setEndBefore(b); else r.setEnd(h, h.childNodes.length);
        if (linesOf(r) > 1) ok = false;
        start = b;
      });
      if (!ok) brs.forEach(function (b) { b.classList.remove('on'); });
    });
  }
  fitTitles();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fitTitles, 150); });

  // Tappe del percorso: struttura
  document.querySelectorAll('.step').forEach(function (s) {
    var body = s.children[1];
    if (body && !body.classList.contains('step__body')) body.classList.add('step__body');
  });
  document.querySelectorAll('.steps').forEach(function (st) {
    if (!st.querySelector('.steps__progress')) {
      var p = document.createElement('div');
      p.className = 'steps__progress';
      st.prepend(p);
    }
  });

  // Animazioni allo scroll: le sezioni appaiono mentre scorri
  var targets = [];
  document.querySelectorAll('main .section .wrap > *, main .section .narrow > *, main .page-hero .wrap > *, main .page-hero .narrow > *, main .photo-band .pill').forEach(function (el) {
    if (el.matches('.cards, .pillars, .trio, .how, .flips, .fit, .quotes, .faq, .feature-list, .modules, .logos, .steps')) {
      Array.prototype.forEach.call(el.children, function (c, i) {
        if (c.classList.contains('steps__progress')) return;
        c.classList.add('reveal');
        c.style.transitionDelay = Math.min(i * 90, 450) + 'ms';
        targets.push(c);
      });
    } else {
      el.classList.add('reveal');
      targets.push(el);
    }
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('in'); });
  }

  // Schede dei quattro piani
  document.querySelectorAll('.tabs').forEach(function (tabs) {
    var buttons = tabs.querySelectorAll('.tab');
    var panels = tabs.querySelectorAll('.tab-content');
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
        panels.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); b.setAttribute('aria-selected', 'true');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
  });

  // Card che si girano (al tocco su telefono)
  document.querySelectorAll('.flip').forEach(function (f) {
    f.addEventListener('click', function () { f.classList.toggle('flipped'); });
  });

  // Carosello testimonianze
  document.querySelectorAll('[data-carousel]').forEach(function (wrap) {
    var track = wrap.querySelector('.carousel');
    var step = function () { var q = track.querySelector('.quote'); return q ? q.offsetWidth + 22 : 300; };
    var prev = wrap.querySelector('[data-prev]');
    var next = wrap.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  });

  // Scroll: header, profondità delle foto, linea del tempo
  var header = document.querySelector('.site-header');
  var layers = document.querySelectorAll('.hero__bg, .photo-band__bg');
  var stepsList = document.querySelectorAll('.steps');
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (!reduce) {
      layers.forEach(function (l) {
        var r = l.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) l.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * -0.12) + 'px,0)';
      });
    }
    stepsList.forEach(function (st) {
      var r = st.getBoundingClientRect();
      var done = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      var bar = st.querySelector('.steps__progress');
      if (bar) bar.style.height = (done * (r.height - 20)) + 'px';
      st.querySelectorAll('.step').forEach(function (s) {
        s.classList.toggle('lit', s.getBoundingClientRect().top < vh * 0.6);
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Moduli: in attesa del collegamento con MailerLite
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (form.getAttribute('action')) return;
      e.preventDefault();
      // Moduli collegati a MailerLite (account 843720)
      var ML = { challenge: '207293003235066900', bussola: '207293003235066900', newsletter: '207293004390598112' };
      var id = ML[form.getAttribute('data-form')];
      var done = function () {
        form.style.display = 'none';
        var msg = form.parentElement.querySelector('.form-msg');
        if (msg) msg.style.display = 'block';
      };
      if (!id) { done(); return; }
      var btn = form.querySelector('button'); if (btn) btn.disabled = true;
      var data = new FormData();
      Array.prototype.forEach.call(form.elements, function (f) {
        if (f.name) data.append('fields[' + f.name + ']', f.value.trim());
      });
      data.append('ml-submit', '1');
      data.append('anticsrf', 'true');
      fetch('https://assets.mailerlite.com/jsonp/843720/forms/' + id + '/subscribe', { method: 'POST', body: data, mode: 'no-cors' })
        .catch(function () {}).then(done);
    });
  });

  var yEl = document.getElementById('year');
  if (yEl) yEl.textContent = new Date().getFullYear();
});
