document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.site-nav ul');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  // Highlight the navbar link of the section currently on screen
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[data-target]'));
  var sections = links
    .map(function (a) { return document.getElementById(a.dataset.target); })
    .filter(Boolean);
  if (sections.length) {
    var onScroll = function () {
      var y = window.scrollY + window.innerHeight * 0.3;
      var current = sections[0];
      sections.forEach(function (s) { if (s.offsetTop <= y) current = s; });
      links.forEach(function (a) { a.classList.toggle('active', a.dataset.target === current.id); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Research filter buttons
  var filterBtns = document.querySelectorAll('[data-filter]');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var f = btn.dataset.filter;
      filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      document.querySelectorAll('.project-item').forEach(function (item) {
        var tags = (item.dataset.tags || '').split(' ');
        item.classList.toggle('hidden', f !== '*' && tags.indexOf(f) === -1);
      });
    });
  });

  // Fade sections in as they scroll into view
  var faders = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    faders.forEach(function (el) { io.observe(el); });
  } else {
    faders.forEach(function (el) { el.classList.add('visible'); });
  }

  // Lightbox for photo galleries
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('.lightbox-caption');
    var closeLb = function () { lb.hidden = true; lbImg.src = ''; };
    document.querySelectorAll('.lightbox-link').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute('href');
        lbImg.alt = a.dataset.caption || '';
        lbCap.textContent = a.dataset.caption || '';
        lb.hidden = false;
      });
    });
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  }

  // Footer year
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
});
