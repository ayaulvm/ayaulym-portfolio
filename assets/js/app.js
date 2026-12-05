/* Ayaulym Gizatulina — shared behaviour: i18n, header, nav, reveal-on-scroll */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var STORAGE_KEY = 'lang';

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function langFromUrl() {
    var m = /(?:\?|&)lang=(kk|ru|en)(?:&|$)/.exec(window.location.search);
    return m ? m[1] : null;
  }

  function browserLang() {
    var codes = [window.navigator.language]
      .concat(Array.prototype.slice.call(window.navigator.languages || []));
    for (var i = 0; i < codes.length; i++) {
      var c = (codes[i] || '').toLowerCase();
      for (var j = 0; j < SUPPORTED.length; j++) {
        if (c === SUPPORTED[j] || c.indexOf(SUPPORTED[j] + '-') === 0) return SUPPORTED[j];
      }
    }
    return null;
  }

  function resolveLang() {
    return langFromUrl() || safeGet(STORAGE_KEY) || browserLang() || 'en';
  }

  function t(key) {
    var dict = window.I18N && window.I18N[currentLang];
    return (dict && Object.prototype.hasOwnProperty.call(dict, key)) ? dict[key] : null;
  }

  var currentLang = resolveLang();

  function applyLang(lang, updateUrl) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    currentLang = lang;

    var dict = window.I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var a = 0; a < altNodes.length; a++) {
      var altKey = altNodes[a].getAttribute('data-i18n-alt');
      if (Object.prototype.hasOwnProperty.call(dict, altKey)) {
        altNodes[a].setAttribute('alt', dict[altKey]);
      }
    }

    var titleNodes = document.querySelectorAll('[data-i18n-title]');
    for (var ti = 0; ti < titleNodes.length; ti++) {
      var tKey = titleNodes[ti].getAttribute('data-i18n-title');
      if (Object.prototype.hasOwnProperty.call(dict, tKey)) {
        titleNodes[ti].setAttribute('title', dict[tKey]);
      }
    }

    var metaTitle = document.querySelector('meta[data-i18n="meta.title"]');
    if (metaTitle && Object.prototype.hasOwnProperty.call(dict, 'meta.title')) {
      metaTitle.setAttribute('content', dict['meta.title']);
    }
    var metaDesc = document.querySelector('meta[data-i18n="meta.desc"]');
    if (metaDesc && Object.prototype.hasOwnProperty.call(dict, 'meta.desc')) {
      metaDesc.setAttribute('content', dict['meta.desc']);
    }

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    if (updateUrl) {
      try {
        var search = '?lang=' + encodeURIComponent(lang);
        window.history.replaceState(null, '', window.location.pathname + search + window.location.hash);
      } catch (e) { /* URL API unavailable */ }
    }

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  /* keeps query-string language on internal links (relative, file://-safe) */
  function decorateLinks() {
    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '/' || href.indexOf('://') !== -1 || href.indexOf('mailto:') === 0) return;
      var stop = href.search(/[?#]/);
      var file = stop === -1 ? href : href.slice(0, stop);
      var hashIndex = href.indexOf('#');
      var hash = hashIndex === -1 ? '' : href.slice(hashIndex);
      if (!/\.html$/.test(file)) return;
      link.setAttribute('href', file + '?lang=' + encodeURIComponent(currentLang) + hash);
    });
  }

  /* header: hamburger + language buttons */
  function initHeader() {
    var btn = document.querySelector('.menu-btn');
    var nav = document.querySelector('.site-nav');
    if (btn && nav) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        applyLang(b.getAttribute('data-lang'), true);
        decorateLinks();
        safeSet(STORAGE_KEY, currentLang);
        if (nav && nav.classList.contains('is-open') && btn) {
          nav.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.querySelectorAll('[data-page]').forEach(function (link) {
      link.setAttribute('aria-current', 'page');
    });
  }

  /* fade-in on scroll */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* mark active nav item by pathname, safer for file:// previews */
  function markCurrentNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('?')[0];
      if (href === path) {
        a.setAttribute('aria-current', 'page');
      } else if (a.getAttribute('aria-current') === 'page') {
        a.removeAttribute('aria-current');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(currentLang, false);
    initHeader();
    decorateLinks();
    initReveal();
    markCurrentNav();

    document.addEventListener('langchange', decorateLinks);
  });

  /* expose for projects.js */
  window.App = {
    getLang: function () { return currentLang; }
  };
})();
