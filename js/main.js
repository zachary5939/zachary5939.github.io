/* ==========================================================================
   Zachary Stallings Portfolio - main.js
   Vanilla JavaScript. No dependencies, no build step.
   Content lives in js/data.js. This file only renders and wires behavior.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.PORTFOLIO || {};
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var ICONS = {
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
  };

  /* Navigation ---------------------------------------------------------- */

  function initNav() {
    var nav = $('#nav');
    var toggle = $('#navToggle');
    var links = $$('a[data-nav]');
    if (!nav || !toggle) return;

    function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 24); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    }
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    $$('#navLinks a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
      var inMenu = nav.contains(document.activeElement);
      setOpen(false);
      if (inMenu) toggle.focus();
    });
    /* Close the mobile menu when keyboard focus leaves the header */
    nav.addEventListener('focusout', function (e) {
      if (nav.classList.contains('is-open') && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });

    var sections = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    /* Observe the hero too, so scrolling back to the top clears the highlight */
    var hero = $('#top');
    if (hero) sections.unshift(hero);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* Hero word rotator --------------------------------------------------- */

  function initRotator() {
    var el = $('#rotator');
    var words = DATA.rotator || [];
    if (!el || !words.length) return;
    var i = 0;
    el.innerHTML = '<span>' + esc(words[0]) + '</span>';
    if (prefersReduced || words.length < 2) return;
    setInterval(function () {
      el.classList.add('is-out');
      setTimeout(function () {
        i = (i + 1) % words.length;
        el.innerHTML = '<span>' + esc(words[i]) + '</span>';
        el.classList.remove('is-out');
        el.classList.add('is-in');
        setTimeout(function () { el.classList.remove('is-in'); }, 500);
      }, 320);
    }, 3000);
  }

  /* Tech ticker --------------------------------------------------------- */

  function initTicker() {
    var track = $('#tickerTrack');
    if (!track) return;
    var items = (DATA.ticker || []).map(function (t) {
      return '<span class="ticker__item">' + esc(t) + '</span>';
    }).join('');
    track.innerHTML = items + items;
  }

  /* Scroll reveal ------------------------------------------------------- */

  function initReveal() {
    var els = $$('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Stat counters ------------------------------------------------------- */

  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;
    function fmt(n) { return n.toLocaleString('en-US'); }
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var prefix = el.getAttribute('data-prefix') || '';
      if (prefersReduced) { el.textContent = prefix + fmt(target) + suffix; return; }
      var duration = 1500;
      var start = null;
      function tick(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* Experience ---------------------------------------------------------- */

  function renderExperience() {
    var root = $('#timeline');
    if (!root) return;
    root.innerHTML = (DATA.experience || []).map(function (job) {
      var photo = job.photo
        ? '<figure class="job__photo"><img src="' + esc(job.photo.src) + '" alt="' + esc(job.photo.alt) + '" loading="lazy">' +
          '<figcaption>' + esc(job.photo.caption) + '</figcaption></figure>'
        : '';
      /* A single role shares the job's dates, which are already shown on the side */
      var multi = (job.roles || []).length > 1;
      var roles = (job.roles || []).map(function (r) {
        var chips = (r.chips && r.chips.length)
          ? '<div class="chips">' +
            (r.chipsLabel ? '<span class="chips__label mono">' + esc(r.chipsLabel) + '</span>' : '') +
            r.chips.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') +
            '</div>'
          : '';
        return '<div class="role">' +
          '<div class="role__head"><h4 class="role__title">' + esc(r.title) + '</h4>' +
          (multi ? '<span class="role__period mono">' + esc(r.period) + '</span>' : '') + '</div>' +
          '<ul class="role__points">' + (r.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
          chips +
          '</div>';
      }).join('');
      return '<article class="job reveal">' +
        '<div class="job__side">' +
          '<h3 class="job__org">' + esc(job.org) + '</h3>' +
          '<p class="job__meta mono">' + esc(job.period) + '<br>' + esc(job.location) + '</p>' +
          (job.tag ? '<span class="job__tag mono">' + esc(job.tag) + '</span>' : '') +
          photo +
        '</div>' +
        '<div class="job__main">' + roles + '</div>' +
        '</article>';
    }).join('');
  }

  /* Skills -------------------------------------------------------------- */

  function renderSkills() {
    var root = $('#skillsList');
    if (!root) return;
    root.innerHTML = (DATA.skills || []).map(function (group, i) {
      return '<div class="skill-row reveal">' +
        '<div class="skill-row__label"><span class="mono">' + String(i + 1).padStart(2, '0') + '</span>' + esc(group.group) + '</div>' +
        '<div class="chips">' + (group.items || []).map(function (item) { return '<span class="chip">' + esc(item) + '</span>'; }).join('') + '</div>' +
        '</div>';
    }).join('');
  }

  /* Social links -------------------------------------------------------- */

  function renderSocials() {
    var root = $('#socialLinks');
    if (!root) return;
    var items = (DATA.socials || []).filter(function (s) { return s.url; });
    root.innerHTML = items.map(function (s) {
      return '<a class="link-btn" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + ICONS.external + '</a>';
    }).join('');
  }

  /* Projects: 3D carousel ---------------------------------------------- */

  function initProjects() {
    var projects = DATA.projects || [];
    var scene = $('#scene');
    var stage = $('#stage');
    var details = $('#projectDetails');
    var index = $('#projectIndex');
    var cur = $('#projCur');
    var total = $('#projTotal');
    if (!scene || !stage || !details || !projects.length) return;

    var n = projects.length;
    var active = 0;
    var slideIndex = projects.map(function () { return 0; });
    var suppressClick = false;

    function pad(i) { return String(i).padStart(2, '0'); }
    if (total) total.textContent = pad(n);

    function renderSlide(project, media, k) {
      var deferred = k === 0 ? 'src' : 'data-src';
      if (media.type === 'youtube') {
        var poster = media.poster || ('https://img.youtube.com/vi/' + media.id + '/maxresdefault.jpg');
        return '<figure class="slide slide--video" data-type="youtube" data-id="' + esc(media.id) + '">' +
          '<img class="slide__poster" ' + deferred + '="' + esc(poster) + '" alt="' + esc(media.title || project.title) + '" loading="lazy" decoding="async">' +
          '<button class="play" type="button" aria-label="Play video: ' + esc(media.title || project.title) + '">' + ICONS.play + '</button>' +
          '<div class="slide__frame"></div>' +
          '</figure>';
      }
      var fit = media.fit === 'contain' ? ' slide--contain' : '';
      return '<figure class="slide' + fit + '" data-type="image">' +
        '<img ' + deferred + '="' + esc(media.src) + '" alt="' + esc(media.alt || project.title) + '" loading="lazy" decoding="async">' +
        '</figure>';
    }

    var cards = projects.map(function (p, i) {
      var card = document.createElement('div');
      var media = p.media || [];
      var multi = media.length > 1;
      card.className = 'card';
      card.setAttribute('data-index', String(i));
      card.innerHTML =
        '<div class="media' + (multi ? '' : ' media--single') + '">' +
          '<div class="media__track">' + media.map(function (m, k) { return renderSlide(p, m, k); }).join('') + '</div>' +
          '<div class="media__ui">' +
            '<span class="media__count mono"><span class="media__cur">1</span>/' + media.length + '</span>' +
            '<button class="media__arrow media__arrow--prev" type="button" aria-label="Previous image">' + ICONS.chevronLeft + '</button>' +
            '<button class="media__arrow media__arrow--next" type="button" aria-label="Next image">' + ICONS.chevronRight + '</button>' +
            '<div class="media__dots">' + media.map(function (m, k) {
              return '<button class="media__dot' + (k === 0 ? ' is-active' : '') + '" type="button" aria-label="Show item ' + (k + 1) + '"></button>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>' +
        /* Pointer-only target; keyboard users switch with the arrows, Prev/Next, and the index */
        '<button class="card__hit" type="button" tabindex="-1" aria-label="Show project: ' + esc(p.title) + '"></button>';
      scene.appendChild(card);
      return card;
    });

    function hydrate(i) {
      $$('img[data-src]', cards[i]).forEach(function (img) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
      });
    }

    function offsetFor(i) {
      var d = i - active;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    }

    var CLASSES = ['card--0', 'card--p1', 'card--n1', 'card--p2', 'card--n2', 'card--pfar', 'card--nfar'];

    function layout() {
      cards.forEach(function (card, i) {
        var d = offsetFor(i);
        CLASSES.forEach(function (c) { card.classList.remove(c); });
        var cls = d === 0 ? 'card--0'
          : d === 1 ? 'card--p1'
          : d === -1 ? 'card--n1'
          : d === 2 ? 'card--p2'
          : d === -2 ? 'card--n2'
          : d > 0 ? 'card--pfar' : 'card--nfar';
        card.classList.add(cls);
        card.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
        /* aria-hidden alone leaves side-card controls in the tab order */
        $('.media', card).inert = d !== 0;
        $('.card__hit', card).hidden = d === 0;
      });
      hydrate(active);
      hydrate((active + 1) % n);
      hydrate((active - 1 + n) % n);
      if (cur) cur.textContent = pad(active + 1);
      $$('button', index).forEach(function (b, i) {
        var on = i === active;
        b.classList.toggle('is-active', on);
        if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
        if (on) {
          var left = b.offsetLeft - index.clientWidth / 2 + b.clientWidth / 2;
          index.scrollTo({ left: left, behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      });
    }

    function detailsHTML(p) {
      var meta = [p.org, p.role, p.year].filter(Boolean).map(function (m) {
        return '<span class="mono">' + esc(m) + '</span>';
      }).join('');
      var desc = (p.description || []).map(function (d) { return '<p>' + esc(d) + '</p>'; }).join('');
      var stack = (p.stack && p.stack.length)
        ? '<div><span class="aside__label mono">Built with</span><div class="chips">' +
          p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div></div>'
        : '';
      var links = (p.links && p.links.length)
        ? '<div><span class="aside__label mono">Links</span><div class="links">' +
          p.links.map(function (l, k) {
            return '<a class="link-btn' + (k === 0 ? ' link-btn--primary' : '') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ICONS.external + '</a>';
          }).join('') + '</div></div>'
        : '';
      return '<div class="project-details__main">' +
          '<div class="project-details__meta">' + meta + '</div>' +
          '<h3 class="project-details__title">' + esc(p.title) + '</h3>' +
          '<div class="project-details__desc">' + desc + '</div>' +
        '</div>' +
        '<div class="project-details__aside">' + stack + links + '</div>';
    }

    function renderDetails(immediate) {
      var html = detailsHTML(projects[active]);
      if (immediate || prefersReduced) { details.innerHTML = html; return; }
      details.classList.add('is-swapping');
      setTimeout(function () {
        details.innerHTML = html;
        details.classList.remove('is-swapping');
      }, 240);
    }

    function stopVideo(i) {
      $$('.slide.is-playing', cards[i]).forEach(function (slide) {
        slide.classList.remove('is-playing');
        $('.slide__frame', slide).innerHTML = '';
      });
    }

    function playVideo(slide) {
      var id = slide.getAttribute('data-id');
      $('.slide__frame', slide).innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1" ' +
        'title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
      slide.classList.add('is-playing');
    }

    function setSlide(i, k) {
      var count = (projects[i].media || []).length;
      if (!count) return;
      k = ((k % count) + count) % count;
      stopVideo(i);
      slideIndex[i] = k;
      hydrate(i);
      $('.media__track', cards[i]).style.transform = 'translateX(-' + (k * 100) + '%)';
      $$('.media__dot', cards[i]).forEach(function (d, j) { d.classList.toggle('is-active', j === k); });
      $('.media__cur', cards[i]).textContent = String(k + 1);
    }

    function goTo(i) {
      var next = ((i % n) + n) % n;
      if (next === active) return;
      /* The old card's controls go inert, so keep focus on the carousel */
      var refocus = stage.contains(document.activeElement) && document.activeElement !== stage;
      stopVideo(active);
      active = next;
      layout();
      renderDetails(false);
      if (refocus) stage.focus({ preventScroll: true });
    }

    /* Clicks inside the scene */
    scene.addEventListener('click', function (e) {
      if (suppressClick) return;
      var card = e.target.closest('.card');
      if (!card) return;
      var i = parseInt(card.getAttribute('data-index'), 10);
      if (e.target.closest('.card__hit')) { goTo(i); return; }
      if (i !== active) return;
      if (e.target.closest('.media__arrow--prev')) { setSlide(i, slideIndex[i] - 1); return; }
      if (e.target.closest('.media__arrow--next')) { setSlide(i, slideIndex[i] + 1); return; }
      var dot = e.target.closest('.media__dot');
      if (dot) { setSlide(i, $$('.media__dot', card).indexOf(dot)); return; }
      if (e.target.closest('.play')) { playVideo(e.target.closest('.slide')); }
    });

    var prevBtn = $('#prevProject');
    var nextBtn = $('#nextProject');
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(active - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(active + 1); });

    /* Keyboard */
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
    });

    /* Swipe */
    var startX = 0, startY = 0, tracking = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('iframe')) return;
      startX = e.clientX; startY = e.clientY; tracking = true;
    });
    stage.addEventListener('pointerup', function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 80);
        goTo(dx < 0 ? active + 1 : active - 1);
      }
    });
    stage.addEventListener('pointercancel', function () { tracking = false; });

    /* Project index */
    if (index) {
      index.innerHTML = projects.map(function (p, i) {
        return '<button type="button"' + (i === 0 ? ' aria-current="true"' : '') + '>' +
          '<span class="mono">' + pad(i + 1) + '</span>' + esc(p.short || p.title) + '</button>';
      }).join('');
      index.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        goTo($$('button', index).indexOf(b));
      });
      /* Keep a tabbed-to item fully inside the strip, not half under the fade */
      index.addEventListener('focusin', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        index.scrollTo({ left: b.offsetLeft - index.clientWidth / 2 + b.clientWidth / 2, behavior: prefersReduced ? 'auto' : 'smooth' });
      });
    }

    layout();
    renderDetails(true);
  }

  /* Copy to clipboard --------------------------------------------------- */

  function initCopy() {
    var toast = $('#toast');
    var timer;
    function show(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('is-visible');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('is-visible'); }, 1800);
    }
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy');
        if (!navigator.clipboard) { show('Copy is not available in this browser'); return; }
        navigator.clipboard.writeText(value).then(function () {
          show('Copied ' + value);
        }, function () {
          show('Copy is not available in this browser');
        });
      });
    });
  }

  /* Init ---------------------------------------------------------------- */

  function init() {
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    renderExperience();
    renderSkills();
    renderSocials();
    initProjects();
    initNav();
    initRotator();
    initTicker();
    initCounters();
    initCopy();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
