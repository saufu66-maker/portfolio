(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.matchMedia("(min-width: 820px)").addEventListener("change", (event) => {
      if (event.matches) setOpen(false);
    });
  }

  // Резерв для браузеров без <details name="faq">: закрывать остальные вопросы.
  const faqs = Array.from(document.querySelectorAll("#faq details"));
  if (faqs.length && !("name" in document.createElement("details"))) {
    faqs.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        faqs.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
