(() => {
  const topbar = document.querySelector(".topbar");
  const links = [...document.querySelectorAll(".nav-center a")];

  links.forEach((link) => {
    link.style.userSelect = "none";
    link.style.webkitUserSelect = "none";
  });

  if (!topbar) return;

  topbar.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    let link = event.target.closest?.(".nav-center a") || null;

    // Some Chrome compositing configurations report the text glyph outside the
    // anchor's painted box. Fall back to the nearest visible navigation label.
    if (!link) {
      const topbarRect = topbar.getBoundingClientRect();
      if (event.clientY >= topbarRect.top && event.clientY <= topbarRect.bottom) {
        link = links.find((candidate) => {
          const rect = candidate.getBoundingClientRect();
          return (
            event.clientX >= rect.left - 8 &&
            event.clientX <= rect.right + 8 &&
            event.clientY >= rect.top - 10 &&
            event.clientY <= rect.bottom + 22
          );
        }) || null;
      }
    }

    if (!link) return;
    event.preventDefault();
    window.location.assign(link.href);
  });
})();
