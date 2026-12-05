/* Ayaulym Gizatulina — projects data
   Rendered by assets/js/app.js onto the Projects page.
   `desc` must contain a string for every language: kk, ru, en. */

window.PROJECTS = [
  {
    name: "Portfolio Website",
    desc: { kk: "HTML, CSS және JavaScript-пен жасалған жеке сайт: бөлімдер арасында навигация және адаптивті дизайн бар.", ru: "Личный сайт на HTML, CSS и JavaScript: навигация и адаптивная вёрстка.", en: "A personal website built with HTML, CSS and JavaScript: navigation and a responsive layout." },
    url: "https://github.com/ayaulvm/ayaulym-portfolio"
  }
];

/* Renders the cards onto the Projects page (container: #projects-grid). */
(function () {
  'use strict';

  function firstTextNode(text) {
    var p = document.createElement('p');
    p.textContent = text;
    return p;
  }

  function render() {
    var grid = document.getElementById('projects-grid');
    if (!grid || !Array.isArray(window.PROJECTS)) return;

    var lang = (window.App && window.App.getLang && window.App.getLang()) || 'en';

    window.PROJECTS.forEach(function (project) {
      if (!project || typeof project.name !== 'string' || typeof project.url !== 'string') return;

      var desc = project.desc && (project.desc[lang] || project.desc.en);
      if (typeof desc !== 'string') return;

      var card = document.createElement('article');
      card.className = 'card proj-card reveal';

      var h3 = document.createElement('h3');
      h3.textContent = project.name;
      card.appendChild(h3);

      card.appendChild(firstTextNode(desc));

      var link = document.createElement('a');
      link.className = 'btn';
      link.setAttribute('href', project.url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      link.setAttribute('data-i18n', 'proj.view');
      var dict = window.I18N && window.I18N[lang];
      link.textContent = dict && dict['proj.view'] ? dict['proj.view'] : 'View on GitHub';
      card.appendChild(link);

      grid.appendChild(card);

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.classList.add('is-visible');
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
