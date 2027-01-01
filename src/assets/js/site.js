// Mobile menu, dropdowns, click-to-load YouTube, photo viewer.
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    });
  }

  document.querySelectorAll(".sub-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = btn.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".sub-toggle").forEach((b) => b.setAttribute("aria-expanded", "false"));
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-children")) {
      document.querySelectorAll(".sub-toggle").forEach((b) => b.setAttribute("aria-expanded", "false"));
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".sub-toggle").forEach((b) => b.setAttribute("aria-expanded", "false"));
  });

  // Lightweight YouTube embed: only loads the player when clicked.
  document.querySelectorAll("[data-youtube]").forEach((el) => {
    el.querySelector("button")?.addEventListener("click", () => {
      const id = el.getAttribute("data-youtube");
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${el.getAttribute("data-title") || "Video"}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    });
  });

  // Photo gallery: open photos in a viewer. Without JavaScript the links open the photo itself.
  const galleries = document.querySelectorAll("[data-gallery]");
  if (galleries.length && window.HTMLDialogElement) {
    const viewer = document.createElement("dialog");
    viewer.className = "photo-viewer";
    viewer.setAttribute("aria-label", "Photo viewer");
    viewer.innerHTML = `<button type="button" class="viewer-close">Close</button><img alt=""><p class="viewer-text" aria-live="polite"></p>
      <div class="viewer-row"><button type="button" data-step="-1">Previous</button><span class="viewer-count"></span><button type="button" data-step="1">Next</button></div>`;
    document.body.append(viewer);
    const photo = viewer.querySelector("img");
    let links = [];
    let index = 0;
    const show = (i) => {
      index = (i + links.length) % links.length;
      const alt = links[index].querySelector("img").alt;
      photo.src = links[index].href;
      photo.alt = alt;
      viewer.querySelector(".viewer-text").textContent = alt;
      viewer.querySelector(".viewer-count").textContent = `${index + 1} of ${links.length}`;
    };
    galleries.forEach((gallery) => gallery.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      links = [...gallery.querySelectorAll("a")];
      show(links.indexOf(link));
      viewer.showModal();
    }));
    viewer.addEventListener("click", (e) => {
      const step = e.target.closest("[data-step]");
      if (step) show(index + Number(step.dataset.step));
      else if (e.target === viewer || e.target.closest(".viewer-close")) viewer.close();
    });
    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    viewer.addEventListener("close", () => links[index].focus());
  }

  // Return to this same page (whatever domain it is served from) after a form submit.
  document.querySelectorAll("input[name=_next]").forEach((el) => {
    el.value = location.origin + location.pathname + "?sent=1#partner-form";
  });

  // Show a thank-you message after the contact form redirects back.
  if (new URLSearchParams(location.search).has("sent")) {
    document.querySelectorAll("[data-form-success]").forEach((el) => (el.hidden = false));
  }
})();
