(function () {
  'use strict';

  var Nav = window.PortfolioNav;
  if (!Nav) return;

  var TOC_CARD_IMAGES = [
    './assets/portfolio/card-about.webp',
    './assets/portfolio/card-projects.webp',
    './assets/portfolio/card-exp.webp',
    './assets/portfolio/card-contact.webp',
  ];

  var POSTER_ITEMS = {
    'poster-1': {
      image: './assets/portfolio/poster-1.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
    'poster-2': {
      image: './assets/portfolio/poster-2.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
    'poster-3': {
      image: './assets/portfolio/poster-3.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
    'poster-4': {
      image: './assets/portfolio/poster-4.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
    'poster-5': {
      image: './assets/portfolio/poster-5.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
    'poster-6': {
      image: './assets/portfolio/poster-6.jpg',
      software: 'SOFTWARE: ADOBE PHOTOSHOP',
      pinterestUrl: 'https://pin.it/4qujgGVhh',
      linkText: 'View other works',
    },
  };

  var viewState = Nav.createInitialViewState(
    Nav.parseAutostartParam(window.location.search)
  );
  var autoExpandTimer = null;
  var preloadTimer = null;
  var preloaded = false;

  var appMain = document.getElementById('app-main');
  var heroScreen = document.getElementById('hero-screen');
  var portfolioScreen = document.getElementById('portfolio-screen');
  var viewWorkBtn = document.getElementById('view-work-btn');
  var backToHeroBtn = document.getElementById('back-to-hero-btn');

  var tocToggleButtons = document.querySelectorAll('[data-toc-toggle]');
  var tocSlotButtons = document.querySelectorAll('[data-toc-slot]');
  var tocSelectButtons = document.querySelectorAll('[data-toc-select]');
  var tocCardPanels = document.querySelectorAll('[data-toc-panel]');
  var aboutCardEl = document.querySelector('[data-toc-panel="about"]');
  var aboutCardImg = document.getElementById('about-card-img');

  function preloadTocCards() {
    if (preloaded) return;
    preloaded = true;
    TOC_CARD_IMAGES.forEach(function (src, index) {
      window.setTimeout(function () {
        var img = new Image();
        img.decoding = 'async';
        img.src = src;
      }, index * 60);
    });
  }

  function schedulePreload() {
    if (preloaded) return;
    if (viewState.screen === 'portfolio') {
      preloadTocCards();
      return;
    }
    preloadTimer = window.setTimeout(preloadTocCards, 450);
  }

  function markAboutLoaded() {
    if (aboutCardEl) {
      aboutCardEl.classList.add('is-loaded');
    }
  }

  if (aboutCardImg) {
    if (aboutCardImg.complete && aboutCardImg.naturalWidth > 0) {
      markAboutLoaded();
    } else {
      aboutCardImg.addEventListener('load', markAboutLoaded);
    }
  }

  function renderViewState(animateScreen) {
    if (!appMain || !heroScreen || !portfolioScreen) return;

    appMain.dataset.screen = viewState.screen;
    appMain.dataset.tocExpanded = String(viewState.tocExpanded);
    appMain.dataset.activeCard = viewState.activeCard || 'none';

    if (viewState.screen === 'hero') {
      heroScreen.hidden = false;
      portfolioScreen.hidden = true;
      portfolioScreen.classList.remove('animate-card-in');
    } else {
      heroScreen.hidden = true;
      portfolioScreen.hidden = false;
      if (animateScreen) {
        portfolioScreen.classList.remove('animate-card-in');
        void portfolioScreen.offsetWidth;
        portfolioScreen.classList.add('animate-card-in');
      }
      preloadTocCards();
    }

    tocSlotButtons.forEach(function (btn) {
      btn.setAttribute('aria-expanded', String(viewState.tocExpanded));
      var kind = btn.getAttribute('data-toc-slot');
      var noun = kind === 'mobile' ? 'bar' : 'roll';
      btn.setAttribute(
        'aria-label',
        viewState.tocExpanded
          ? 'Collapse table of contents ' + noun
          : 'Expand table of contents ' + noun
      );
    });

    tocSelectButtons.forEach(function (btn) {
      var id = btn.getAttribute('data-toc-select');
      var isActive = viewState.activeCard === id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    tocCardPanels.forEach(function (panel) {
      var id = panel.getAttribute('data-toc-panel');
      var shouldShow = viewState.activeCard === id;
      var wasHidden = panel.hidden;
      panel.hidden = !shouldShow;
      if (shouldShow && wasHidden) {
        if (id === 'about' && aboutCardImg && aboutCardImg.complete) {
          markAboutLoaded();
        }
        panel.classList.remove('animate-card-in');
        void panel.offsetWidth;
        panel.classList.add('animate-card-in');
      }
    });
  }

  if (viewWorkBtn) {
    viewWorkBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'instant' });
      viewState = Nav.enterPortfolioFromHero(viewState);
      renderViewState(true);

      if (autoExpandTimer) {
        window.clearTimeout(autoExpandTimer);
      }
      autoExpandTimer = window.setTimeout(function () {
        autoExpandTimer = null;
        viewState = Nav.expandTocRoll(viewState);
        renderViewState(false);
      }, 220);
    });
  }

  if (backToHeroBtn) {
    backToHeroBtn.addEventListener('click', function () {
      if (autoExpandTimer) {
        window.clearTimeout(autoExpandTimer);
        autoExpandTimer = null;
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      viewState = Nav.returnToHero(viewState);
      renderViewState(false);
    });
  }

  tocToggleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (autoExpandTimer) {
        window.clearTimeout(autoExpandTimer);
        autoExpandTimer = null;
      }
      viewState = Nav.toggleTocRoll(viewState);
      renderViewState(false);
    });
  });

  tocSelectButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cardId = btn.getAttribute('data-toc-select');
      if (!cardId) return;
      if (autoExpandTimer) {
        window.clearTimeout(autoExpandTimer);
        autoExpandTimer = null;
      }
      viewState = Nav.selectTocCard(viewState, cardId);
      renderViewState(false);
    });
  });

  document.querySelectorAll('[data-jump-section]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-jump-section');
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Brand swatch copy to clipboard
  var swatchTimers = {};
  document.querySelectorAll('[data-copy-hex]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var hex = btn.getAttribute('data-copy-hex');
      var label = btn.querySelector('.branding-swatch-hex');
      if (!hex || !label) return;

      var showCopied = function () {
        label.textContent = 'Copied';
        if (swatchTimers[hex]) {
          window.clearTimeout(swatchTimers[hex]);
        }
        swatchTimers[hex] = window.setTimeout(function () {
          label.textContent = hex;
        }, 1600);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(hex).then(showCopied).catch(showCopied);
      } else {
        showCopied();
      }
    });
  });

  // Social Media hover deck, like, and bookmark
  var socialGrid = document.querySelector('.social-grid');
  var socialCards = document.querySelectorAll('.ig-card');
  var socialReturnTimers = {};

  socialCards.forEach(function (card, index) {
    var key = 'social-' + index;

    card.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      if (socialReturnTimers[key]) {
        window.clearTimeout(socialReturnTimers[key]);
        delete socialReturnTimers[key];
      }
      card.classList.remove('is-returning');
      card.classList.add('is-picked');
      if (socialGrid) {
        socialGrid.classList.add('has-picked');
      }
    });

    card.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      card.classList.remove('is-picked');
      if (socialGrid && !socialGrid.querySelector('.ig-card.is-picked')) {
        socialGrid.classList.remove('has-picked');
      }
      card.classList.add('is-returning');
      if (socialReturnTimers[key]) {
        window.clearTimeout(socialReturnTimers[key]);
      }
      socialReturnTimers[key] = window.setTimeout(function () {
        card.classList.remove('is-returning');
        delete socialReturnTimers[key];
      }, 300);
    });
  });

  document.querySelectorAll('[data-like-post]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var title = btn.getAttribute('data-post-title') || 'post';
      var svg = btn.querySelector('.ig-heart');
      var liked = btn.getAttribute('aria-pressed') === 'true';
      var next = !liked;
      btn.setAttribute('aria-pressed', String(next));
      btn.setAttribute('aria-label', (next ? 'Unlike ' : 'Like ') + title);
      if (svg) svg.classList.toggle('is-liked', next);
    });
  });

  document.querySelectorAll('[data-save-post]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var title = btn.getAttribute('data-post-title') || 'post';
      var svg = btn.querySelector('.ig-bookmark');
      var saved = btn.getAttribute('aria-pressed') === 'true';
      var next = !saved;
      btn.setAttribute('aria-pressed', String(next));
      btn.setAttribute(
        'aria-label',
        (next ? 'Remove bookmark for ' : 'Bookmark ') + title
      );
      if (svg) svg.classList.toggle('is-saved', next);
    });
  });

  // Posters deck hover & modal lightbox
  var postersDeck = document.querySelector('[data-testid="posters-deck"]');
  var posterCards = document.querySelectorAll('.poster-card');
  var posterReturnTimers = {};
  var posterModal = document.getElementById('poster-modal');
  var posterModalSoftware = document.getElementById('poster-modal-software');
  var posterModalLink = document.getElementById('poster-modal-link');
  var posterModalImg = document.getElementById('poster-modal-img');
  var posterModalClose = document.getElementById('poster-modal-close');

  function clearPosterDeckStates() {
    if (postersDeck) {
      postersDeck.classList.remove('has-picked');
    }
    posterCards.forEach(function (card) {
      card.classList.remove('is-picked');
    });
  }

  posterCards.forEach(function (card) {
    var posterId = card.getAttribute('data-open-poster') || '';

    card.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      if (posterReturnTimers[posterId]) {
        window.clearTimeout(posterReturnTimers[posterId]);
        delete posterReturnTimers[posterId];
      }
      card.classList.remove('is-returning');
      card.classList.add('is-picked');
      if (postersDeck) {
        postersDeck.classList.add('has-picked');
      }
    });

    card.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      card.classList.remove('is-picked');
      if (postersDeck && !postersDeck.querySelector('.poster-card.is-picked')) {
        postersDeck.classList.remove('has-picked');
      }
      card.classList.add('is-returning');
      if (posterReturnTimers[posterId]) {
        window.clearTimeout(posterReturnTimers[posterId]);
      }
      posterReturnTimers[posterId] = window.setTimeout(function () {
        card.classList.remove('is-returning');
        delete posterReturnTimers[posterId];
      }, 300);
    });
  });

  function openPosterModal(posterId) {
    var poster = POSTER_ITEMS[posterId];
    if (!poster || !posterModal) return;
    clearPosterDeckStates();
    if (posterModalSoftware) posterModalSoftware.textContent = poster.software;
    if (posterModalLink) {
      posterModalLink.href = poster.pinterestUrl;
      posterModalLink.textContent = poster.linkText;
      posterModalLink.setAttribute('aria-label', poster.linkText);
      posterModalLink.setAttribute('title', poster.linkText);
    }
    if (posterModalImg) {
      posterModalImg.src = poster.image;
      posterModalImg.alt = poster.linkText;
    }
    posterModal.setAttribute('aria-label', poster.software);
    posterModal.hidden = false;
  }

  function closePosterModal() {
    if (posterModal) {
      posterModal.hidden = true;
    }
  }

  document.querySelectorAll('[data-open-poster]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openPosterModal(btn.getAttribute('data-open-poster'));
    });
  });

  if (posterModalClose) {
    posterModalClose.addEventListener('click', closePosterModal);
  }
  if (posterModal) {
    posterModal.addEventListener('click', function (e) {
      if (e.target === posterModal) closePosterModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closePosterModal();
    }
  });

  renderViewState(false);
  schedulePreload();

  window.addEventListener('beforeunload', function () {
    if (preloadTimer) window.clearTimeout(preloadTimer);
    if (autoExpandTimer) window.clearTimeout(autoExpandTimer);
    Object.keys(socialReturnTimers).forEach(function (key) {
      window.clearTimeout(socialReturnTimers[key]);
    });
    Object.keys(posterReturnTimers).forEach(function (key) {
      window.clearTimeout(posterReturnTimers[key]);
    });
  });
})();
