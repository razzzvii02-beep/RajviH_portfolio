(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PortfolioNav = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function createInitialViewState(autostart) {
    var auto = Boolean(autostart);
    return {
      screen: auto ? 'portfolio' : 'hero',
      tocExpanded: auto,
      activeCard: auto ? 'about' : null,
    };
  }

  function enterPortfolioFromHero(state) {
    return {
      screen: 'portfolio',
      tocExpanded: false,
      activeCard: null,
    };
  }

  function returnToHero(state) {
    return {
      screen: 'hero',
      tocExpanded: false,
      activeCard: null,
    };
  }

  function expandTocRoll(state) {
    return {
      screen: state.screen,
      tocExpanded: true,
      activeCard: state.activeCard,
    };
  }

  function toggleTocRoll(state) {
    return {
      screen: state.screen,
      tocExpanded: !state.tocExpanded,
      activeCard: state.activeCard,
    };
  }

  function selectTocCard(state, cardId) {
    return {
      screen: state.screen,
      tocExpanded: true,
      activeCard: cardId,
    };
  }

  function getTargetSectionId(projectNumber) {
    switch (projectNumber) {
      case '01':
        return 'section-branding';
      case '02':
        return 'section-social-media';
      case '03':
        return 'section-posters';
      default:
        return null;
    }
  }

  function parseAutostartParam(search) {
    var params = new URLSearchParams(search || '');
    return params.get('autostart') === '1';
  }

  return {
    createInitialViewState: createInitialViewState,
    enterPortfolioFromHero: enterPortfolioFromHero,
    returnToHero: returnToHero,
    expandTocRoll: expandTocRoll,
    toggleTocRoll: toggleTocRoll,
    selectTocCard: selectTocCard,
    getTargetSectionId: getTargetSectionId,
    parseAutostartParam: parseAutostartParam,
  };
});
