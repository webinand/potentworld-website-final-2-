document.addEventListener('DOMContentLoaded', function () {

  // ---------- Mobile nav toggle ----------
  var nav = document.getElementById('nav');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // close menu after tapping a link
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // ---------- Sticky nav background on scroll ----------
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // ---------- Scroll reveals ----------
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // ---------- EPCIC flow line draw ----------
  var flow = document.getElementById('flow');
  var flowLine = document.getElementById('flowLine');
  if (flow && flowLine) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { flow.classList.add('in'); flowLine.style.width = '100%'; }
      });
    }, { threshold: 0.4 }).observe(flow);
  }

  // ---------- Animated counters ----------
  document.querySelectorAll('.count').forEach(function (el) {
    var target = parseInt(el.dataset.count, 10);
    var cIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var cur = 0;
          var step = Math.max(1, Math.ceil(target / 40));
          var t = setInterval(function () {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            el.textContent = cur;
          }, 30);
          cIO.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    cIO.observe(el);
  });

  // ---------- Card cursor-glow tilt ----------
  document.querySelectorAll('.cap-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // ---------- Cursor spotlight (desktop only) ----------
  var spot = document.getElementById('spot');
  if (spot) {
    if (matchMedia('(hover:hover)').matches) {
      document.addEventListener('mousemove', function (e) {
        spot.style.left = e.clientX + 'px';
        spot.style.top = e.clientY + 'px';
      });
    } else {
      spot.style.display = 'none';
    }
  }

  // ---------- Magnetic primary button (hero) ----------
  var magBtn = document.getElementById('magBtn');
  if (magBtn && matchMedia('(hover:hover)').matches) {
    magBtn.addEventListener('mousemove', function (e) {
      var r = magBtn.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) * 0.35;
      var y = (e.clientY - r.top - r.height / 2) * 0.35;
      magBtn.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
    magBtn.addEventListener('mouseleave', function () { magBtn.style.transform = 'translate(0,0)'; });
  }

  // ---------- Floating particles in hero ----------
  var pWrap = document.getElementById('particles');
  if (pWrap) {
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('span');
      s.style.left = (Math.random() * 100) + '%';
      s.style.bottom = '-10px';
      s.style.animationDelay = (Math.random() * 14) + 's';
      s.style.animationDuration = (10 + Math.random() * 10) + 's';
      pWrap.appendChild(s);
    }
  }

  // ---------- FAQ accordion (services page) ----------
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    a.style.overflow = 'hidden';
    a.style.maxHeight = '0px';
    a.style.transition = 'max-height .4s ease';
    q.style.cursor = 'pointer';
    q.addEventListener('click', function () {
      var isOpen = item.classList.toggle('open');
      a.style.maxHeight = isOpen ? a.scrollHeight + 'px' : '0px';
    });
  });

  // ---------- Contact form ----------
  // No backend endpoint is wired up in this static build. This submits via
  // mailto as an immediate working fallback so the button truly works today;
  // swap in Formspree or a PHP script per the README for a smoother flow.
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var phone = form.phone.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !message) {
        if (note) { note.textContent = 'Please fill in your name, email and message.'; note.classList.remove('success'); }
        return;
      }

      var body = 'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + (phone || 'n/a') + '\n\n' + message;
      var mailto = 'mailto:info@potentworldltd.com?subject=' + encodeURIComponent('Website enquiry from ' + name) + '&body=' + encodeURIComponent(body);

      window.location.href = mailto;
      if (note) { note.textContent = 'Opening your email app to send this to info@potentworldltd.com…'; note.classList.add('success'); }
    });
  }
});
