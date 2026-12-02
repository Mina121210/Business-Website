/**
 * Shared page loader and navigation for all DreamHome pages.
 */
export function showPageLoader(callback) {
  const bar = document.getElementById("pageLoader");
  const overlay = document.getElementById("pageLoaderOverlay");

  if (!bar) {
    if (callback) {
      callback();
    }

    return;
  }

  bar.classList.remove("done");
  bar.style.width = "0%";
  void bar.offsetWidth;
  bar.classList.add("active");

  if (overlay) {
    overlay.classList.add("show");
  }

  setTimeout(function () {
    bar.classList.remove("active");
    bar.classList.add("done");

    setTimeout(function () {
      if (overlay) {
        overlay.classList.remove("show");
      }

      bar.classList.remove("done");
      bar.style.width = "0%";

      if (callback) {
        callback();
      }
    }, 200);
  }, 1000);
}

export function navigateWithLoader(destination) {
  showPageLoader(function () {
    window.location.assign(destination);
  });
}

document.addEventListener("click", function (event) {
  const link = event.target.closest("a[href]");

  if (
    !link ||
    link.getAttribute("href").startsWith("#") ||
    link.getAttribute("href").startsWith("mailto:") ||
    link.getAttribute("href").startsWith("tel:") ||
    link.target === "_blank" ||
    link.hasAttribute("download") ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.metaKey
  ) {
    return;
  }

  const destination = new URL(link.href);

  if (destination.origin !== window.location.origin) {
    return;
  }

  event.preventDefault();
  navigateWithLoader(destination.href);
});