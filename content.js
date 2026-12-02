(() => {
  "use strict";

  const preference = "darkThemeEnabled";
  const themeAttribute = "data-komplett-dark";
  const headerSelector = "header.navigation-header, header[aria-label='caas-header'], #caas-header";
  const isLoginPage = /^login\.komplett(?:bedrift)?\.no$/.test(location.hostname);
  const isServicePage = /^\/kundeservice(?:\/|$)/i.test(location.pathname);
  const isAccountPage = /^\/(?:mypage|orders|returns|flexsubscriptions|myprofile|club|financing\/invoices|tradein)(?:\/|$)/i
    .test(location.pathname);
  const storage = chrome.storage.local;
  const shadowSheet = new CSSStyleSheet();
  shadowSheet.replaceSync(komplettDarkComponents);

  let enabled = true;
  let buttonsReady = false;
  let preferenceChanged = false;
  let placementPending = false;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.id = "komplett-dark-toggle";
  // Both icons use currentColor to match the surrounding header controls.
  toggle.innerHTML = `
    <span class="icon-button__container">
      <svg class="kd-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>
      </svg>
      <svg class="kd-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>
      </svg>
    </span>
    <span class="icon-button__label"></span>`;
  const toggleLabel = toggle.querySelector(".icon-button__label");

  function applyTheme(value) {
    enabled = value !== false;
    document.documentElement?.toggleAttribute(themeAttribute, enabled);
    if (isLoginPage) document.documentElement?.setAttribute("data-komplett-login", "");
    if (isServicePage) document.documentElement?.setAttribute("data-komplett-service", "");
    if (isAccountPage) document.documentElement?.setAttribute("data-komplett-account", "");
    const label = enabled ? "Lys modus" : "Mørk modus";
    if (toggle.title === label) return;
    toggleLabel.textContent = label;
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }

  toggle.addEventListener("click", () => {
    applyTheme(!enabled);
    storage.set({ [preference]: enabled }).catch(() => {});
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[preference]) return;
    preferenceChanged = true;
    applyTheme(changes[preference].newValue);
  });

  storage.get(preference).catch(() => ({})).then((stored) => {
    if (!preferenceChanged) applyTheme(stored[preference]);
  }).finally(() => {
    buttonsReady = true;
    schedulePlacement();
  });

  function visible(element) {
    const { width, height } = element.getBoundingClientRect();
    return width > 0 && height > 0 && getComputedStyle(element).visibility === "visible";
  }

  function isWishlistControl(element) {
    const labels = [
      element.localName, element.className, element.getAttribute("href"),
      element.getAttribute("aria-label"), element.getAttribute("title"), element.textContent,
    ];
    return /wishlist|ønskelist/i.test(labels.join(" "));
  }

  function placeToggle() {
    const header = Array.from(document.querySelectorAll(headerSelector)).find(visible);
    if (isLoginPage && header && !document.getElementById("kd-login-logo-dark")) {
      // Apply the storefront's logo treatment to the separate sign-in header.
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      svg.setAttribute("width", "0");
      svg.setAttribute("height", "0");
      svg.style.position = "absolute";
      svg.innerHTML = `
        <filter id="kd-login-logo-dark" color-interpolation-filters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -10 0 10 0 0"/>
          <feComposite operator="in" in2="SourceAlpha"/>
          <feComposite in2="SourceGraphic"/>
        </filter>`;
      header.before(svg);
    }
    const headerWishlist = header && Array.from(header.querySelectorAll(
      "a, button, komplett-wishlist, [role='button']",
    )).find((element) => element !== toggle && isWishlistControl(element) && visible(element));
    const productWishlist = Array.from(document.querySelectorAll(
      "main komplett-wishlist, main .actionButton-flex__buy-row .wishlist-button",
    )).find(visible);
    const cart = header && Array.from(header.querySelectorAll(
      ".small-cart__caas, a[href='/cart']",
    )).find(visible);
    const anchor = headerWishlist || productWishlist || cart;
    const headerRow = header && Array.from(header.querySelectorAll(".header__row--top")).find(visible);
    const fallback = headerRow || header || document.body;
    if (!anchor && !fallback) return;

    toggle.dataset.placement = anchor && (!header || !header.contains(anchor)) ? "product" :
      (anchor || header ? "header" : "floating");
    toggle.classList.toggle("icon-button", toggle.dataset.placement === "header");
    // Some headers put each action in its own wrapper or navigation list item.
    const sibling = anchor?.closest("li, .wishlist__wrapper, .header__wishlist-wrapper") || anchor;
    if (sibling && sibling.nextElementSibling !== toggle) {
      if (sibling.localName === "li" && sibling.parentElement?.matches("ul, ol")) {
        if (toggle.parentElement !== navItem) navItem.append(toggle);
        if (sibling.nextElementSibling !== navItem) sibling.after(navItem);
      } else {
        sibling.after(toggle);
      }
    } else if (!sibling && toggle.parentElement !== fallback) {
      fallback.append(toggle);
    }
    if (!navItem.contains(toggle)) navItem.remove();
  }

  const navItem = document.createElement("li");

  function schedulePlacement() {
    if (!buttonsReady || placementPending) return;
    placementPending = true;
    requestAnimationFrame(() => {
      placementPending = false;
      placeToggle();
    });
  }

  const pendingComponents = new Set();
  const requestedDefinitions = new Set();
  const themedRoots = new WeakSet();
  let componentCheck = 0;

  const serviceSurfaceColors = new Map([
    ["rgb(255, 255, 255)", "surface"],
    ["rgb(245, 245, 245)", "surface"],
    ["rgb(244, 246, 254)", "raised"],
    ["rgb(240, 242, 250)", "raised"],
    ["rgb(254, 245, 233)", "warning"],
    ["rgb(233, 245, 254)", "info"],
  ]);

  const serviceTextColors = new Map([
    ["rgb(0, 0, 0)", "text"],
    ["rgb(34, 34, 34)", "text"],
    ["rgb(17, 24, 39)", "text"],
    ["rgb(31, 26, 73)", "text"],
    ["rgb(74, 71, 66)", "muted"],
    ["rgb(85, 85, 85)", "muted"],
    ["rgb(107, 114, 128)", "muted"],
    ["rgb(42, 65, 187)", "link"],
    ["rgb(0, 116, 189)", "link"],
    ["rgb(147, 93, 16)", "warning"],
    ["rgb(28, 108, 174)", "info"],
  ]);

  function classifyServiceRichText(element) {
    if (!(element instanceof HTMLElement) || !element.hasAttribute("style") ||
        !element.closest(".rich-text-editor, .rte-content")) return;

    const { backgroundColor, backgroundImage, color } = element.style;
    // A solid background shorthand can serialize its image as the CSS initial value.
    const hasBackgroundImage = !["", "none", "initial", "unset"].includes(backgroundImage);
    const hasBackgroundColor =
      !["", "transparent", "rgba(0, 0, 0, 0)", "initial", "unset"].includes(backgroundColor);
    const surface = element.matches("a, article, div, section, table, td, th")
      ? serviceSurfaceColors.get(backgroundColor)
      : undefined;

    // Keep original foreground colors inside artwork and other authored backgrounds.
    if (hasBackgroundImage || (hasBackgroundColor && !surface)) {
      element.setAttribute("data-komplett-service-native", "");
      return;
    }

    if (surface) element.dataset.komplettServiceSurface = surface;
    const ink = serviceTextColors.get(color);
    if (ink) {
      element.dataset.komplettServiceInk =
        element.matches("a[href]") && !surface ? "link" : ink;
    }
  }

  function scanElement(element) {
    if (element.localName.startsWith("komplett-")) themeComponent(element);
    if (isServicePage) classifyServiceRichText(element);
  }

  function scan(node) {
    if (node.nodeType === Node.ELEMENT_NODE) scanElement(node);
    for (const element of node.querySelectorAll?.("*") ?? []) {
      scanElement(element);
    }
  }

  function themeComponent(element) {
    const root = element.shadowRoot;
    if (root) {
      pendingComponents.delete(element);
      if (themedRoots.has(root)) return;
      themedRoots.add(root);
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, shadowSheet];
      observer.observe(root, { childList: true, subtree: true });
      scan(root);
      return;
    }

    if (pendingComponents.has(element)) return;
    pendingComponents.add(element);
    const tag = element.localName;
    if (!requestedDefinitions.has(tag)) {
      requestedDefinitions.add(tag);
      document.dispatchEvent(new CustomEvent("komplett-dark:wait-for-component", { detail: tag }));
    }
    if (!componentCheck) componentCheck = window.setTimeout(checkComponents, 80);
  }

  function themePendingComponents(tag) {
    let foundRoot = false;
    for (const host of pendingComponents) {
      if (tag && host.localName !== tag) continue;
      if (!host.isConnected) {
        pendingComponents.delete(host);
      } else if (host.shadowRoot) {
        themeComponent(host);
        foundRoot = true;
      }
    }
    if (foundRoot) schedulePlacement();
  }

  function checkComponents() {
    componentCheck = 0;
    themePendingComponents();
    if (pendingComponents.size && !componentCheck) {
      // A component can attach its shadow root after its definition is ready.
      componentCheck = window.setTimeout(checkComponents, 500);
    }
  }

  document.addEventListener("komplett-dark:component-defined", ({ detail: tag }) => {
    if (requestedDefinitions.has(tag)) themePendingComponents(tag);
  });

  const observer = new MutationObserver((records) => {
    for (const { addedNodes } of records) {
      for (const node of addedNodes) scan(node);
    }
    if (buttonsReady) schedulePlacement();
  });
  observer.observe(document, { childList: true, subtree: true });
  scan(document);
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(enabled);
    scan(document);
    schedulePlacement();
  }, { once: true });
  window.addEventListener("load", schedulePlacement, { once: true });
  window.addEventListener("resize", schedulePlacement, { passive: true });
})();
