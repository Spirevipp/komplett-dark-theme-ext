// Shared by all of Komplett's web components, including nested product cards.
const komplettDarkComponents = `
  :host-context(html[data-komplett-dark]) {
    --komplett-color-white: var(--kd-surface) !important;
    --komplett-color-black: var(--kd-text) !important;
    --komplett-color-gray-50: var(--kd-surface) !important;
    --komplett-color-gray-100: var(--kd-raised) !important;
    --komplett-color-gray-200: var(--kd-raised) !important;
    --komplett-color-gray-300: var(--kd-border) !important;
    --komplett-color-gray-400: var(--kd-border) !important;
    --komplett-color-gray-450: #747d88 !important;
    --komplett-color-gray-500: #68717d !important;
    --komplett-color-gray-800: var(--kd-muted) !important;
    --komplett-color-gray-900: var(--kd-muted) !important;
    --komplett-color-blue-50: #172d41 !important;
    --komplett-color-blue-100: #19344b !important;
    --komplett-color-blue-700: #85c4f5 !important;
    --komplett-color-blue-800: var(--kd-link) !important;
    --komplett-color-green-600: #91d28f !important;
    --komplett-color-green-700: #91d28f !important;
    --komplett-color-purple-25: #28243f !important;
    --komplett-color-purple-50: #242135 !important;
    --komplett-color-purple-800: #d7ccff !important;
  }

  :host(komplett-primary-button):host-context(html[data-komplett-dark]) button {
    color: #222 !important;
  }

  :host(komplett-secondary-button):host-context(html[data-komplett-dark]) button {
    background-color: var(--kd-raised) !important;
    border-color: #68717d !important;
    color: var(--kd-text) !important;
  }

  :host(komplett-secondary-button):host-context(html[data-komplett-dark])
    button:not(:disabled):is(:hover, :focus-visible) {
    background-color: var(--kd-border) !important;
  }

  :host(komplett-stock-and-freight):host-context(html[data-komplett-dark]) .free-freight {
    background-color: #3d3018 !important;
    color: #ffdc8b !important;
  }

  :host(komplett-product-card-discount-tag):host-context(html[data-komplett-dark]) .tag {
    color: #222 !important;
  }

  :host(komplett-product-card-image):host-context(html[data-komplett-dark]) img {
    /* The site's multiply blend darkens the whole photo over a dark card. */
    mix-blend-mode: normal !important;
    background-color: #fff;
    border-radius: 4px;
  }

  :host(komplett-thumbnail-navigation):host-context(html[data-komplett-dark]) picture > img {
    mix-blend-mode: normal !important;
  }

  /* These campaign components already draw dark cards. Restore their text color only. */
  :host(:is(komplett-banners, komplett-category-navigation)):host-context(html[data-komplett-dark])
    .container.dark-theme {
    --text-color: var(--kd-text);
  }

  :host(komplett-split-view-banners-banner):host-context(html[data-komplett-dark])
    :is(.light-theme, .dark-theme) > .caption > .cta {
    --icon-color: #222;
    color: #222 !important;
  }

  :host(komplett-search-results-action-bar):host-context(html[data-komplett-dark]) select {
    appearance: auto;
    background-image: none;
  }

  :host(komplett-search-results-action-bar):host-context(html[data-komplett-dark])
    .view-mode-switch button:disabled {
    --icon-color: var(--kd-text);
    background-color: var(--kd-raised) !important;
    border-color: var(--kd-link) !important;
    color: var(--kd-text) !important;
  }

  :host(komplett-alert):host-context(html[data-komplett-dark]) .alert {
    --alert-color: #b2dcfc;
    --alert-border-color: #426887;
    --alert-background: #172d41;
  }
  :host(komplett-alert):host-context(html[data-komplett-dark]) .alert.success {
    --alert-color: #a6e5bb;
    --alert-border-color: #44775a;
    --alert-background: #192f26;
  }
  :host(komplett-alert):host-context(html[data-komplett-dark]) .alert.warning {
    --alert-color: #ffdb9e;
    --alert-border-color: #896939;
    --alert-background: #33291b;
  }
  :host(komplett-alert):host-context(html[data-komplett-dark]) .alert.error {
    --alert-color: #ffc3c8;
    --alert-border-color: #924b56;
    --alert-background: #392129;
  }
`;
