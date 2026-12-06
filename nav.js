(() => {
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    const polyfill = document.createElement("script");
    polyfill.type = "module";
    polyfill.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
    document.head.appendChild(polyfill);
  }

  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");

  if (header && inner && menu) {
    let lastHeaderWidth = 0;

    const updateNavLayout = () => {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.getBoundingClientRect().width;

      if (!wasWide && currentWidth <= lastHeaderWidth && lastHeaderWidth !== 0) {
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = !wasWide && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          menu.showPopover();
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    const observer = new ResizeObserver(updateNavLayout);
    observer.observe(header);
    observer.observe(menu);
    updateNavLayout();
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      formStatus.hidden = false;
      formStatus.textContent = `Thank you${name ? `, ${name}` : ""}. Your inquiry has been recorded for the Sohag Online / WebMS Saba team. For urgent API or account requests, email support@webmssaba.xyz.`;
      contactForm.reset();
    });
  }
})();
