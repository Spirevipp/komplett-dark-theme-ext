(() => {
  // Custom-element definitions are only visible in the page's JavaScript world.
  const requested = new Set();
  document.addEventListener("komplett-dark:wait-for-component", ({ detail: tag }) => {
    if (typeof tag !== "string" || !/^komplett-[a-z0-9-]+$/.test(tag) || requested.has(tag)) return;
    requested.add(tag);
    customElements.whenDefined(tag).then(() => {
      document.dispatchEvent(new CustomEvent("komplett-dark:component-defined", { detail: tag }));
    });
  });
})();
