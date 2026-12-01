/**
 * Gracee Patidar — Portfolio Interactions
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 3. Subtle Scroll Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Creative Work Gallery Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workItems = document.querySelectorAll(".work-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      workItems.forEach((item) => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 5. Local Browser Media Preview for Editable Placeholders
  // Allows Gracee to preview her real photos/videos directly in any placeholder slot.
  const fileInputs = document.querySelectorAll(".slot-file-input");

  fileInputs.forEach((input) => {
    input.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const container = input.closest(".media-placeholder");
      if (!container) return;

      // Remove any prior preview element
      const existingMedia = container.querySelector(".uploaded-media");
      if (existingMedia) {
        existingMedia.remove();
      }

      const objectUrl = URL.createObjectURL(file);
      let mediaEl;

      if (file.type.startsWith("video/")) {
        mediaEl = document.createElement("video");
        mediaEl.src = objectUrl;
        mediaEl.controls = true;
        mediaEl.playsInline = true;
      } else {
        mediaEl = document.createElement("img");
        mediaEl.src = objectUrl;
        mediaEl.alt = "Uploaded portfolio preview";
      }

      mediaEl.className = "uploaded-media";
      container.classList.add("has-media");
      container.appendChild(mediaEl);
    });
  });

  // 6. Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "patidargracee@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 7. Contact Form -> Mailto Handler
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const subject =
        document.getElementById("senderSubject")?.value.trim() ||
        "Portfolio Inquiry";
      const message = document.getElementById("senderMessage")?.value.trim() || "";

      const body = `Hi Gracee,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoUrl = `mailto:patidargracee@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.textContent =
          "Opening your email client to send this message to patidargracee@gmail.com...";
      }

      window.location.href = mailtoUrl;
    });
  }
});
