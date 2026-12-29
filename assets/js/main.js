(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const root = document.documentElement;
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const themeToggle = document.querySelector(".theme-toggle");

  // Mobile navigation
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Theme preference is saved only in this browser.
  const savedTheme = (() => {
    try { return localStorage.getItem("sunil-portfolio-theme"); }
    catch { return null; }
  })();
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      try { localStorage.setItem("sunil-portfolio-theme", nextTheme); } catch { /* storage may be unavailable */ }
      themeToggle.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Add the public GitHub profile only when a valid HTTPS URL is configured.
  const githubProfileLink = document.querySelector("[data-github-profile]");
  if (githubProfileLink) {
    const githubProfile = config.githubProfile;
    if (githubProfile && /^https:\/\/github\.com\/[A-Za-z0-9-]+\/?$/i.test(githubProfile)) {
      githubProfileLink.href = githubProfile;
      githubProfileLink.target = "_blank";
      githubProfileLink.rel = "noopener noreferrer";
    } else {
      githubProfileLink.hidden = true;
    }
  }

  // Add project repository links only when real URLs have been configured.
  document.querySelectorAll("[data-project-link]").forEach((link) => {
    const key = link.dataset.projectLink;
    const url = config.projectLinks && config.projectLinks[key];
    if (url && /^https:\/\//i.test(url)) {
      link.href = url;
      link.hidden = false;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  // Optional contact links are hidden until configured.
  const contactLinks = document.getElementById("optional-contact-links");
  if (contactLinks) {
    if (config.linkedinUrl && /^https:\/\//i.test(config.linkedinUrl)) {
      const linkedin = document.createElement("a");
      linkedin.href = config.linkedinUrl;
      linkedin.target = "_blank";
      linkedin.rel = "noopener noreferrer";
      linkedin.textContent = "LinkedIn ↗";
      contactLinks.appendChild(linkedin);
    }
    if (config.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail)) {
      const email = document.createElement("a");
      email.href = `mailto:${config.contactEmail}`;
      email.textContent = "Email me ↗";
      contactLinks.appendChild(email);
    }
    if (config.resumeUrl && !/^javascript:/i.test(config.resumeUrl)) {
      const resume = document.createElement("a");
      resume.href = config.resumeUrl;
      resume.target = "_blank";
      resume.rel = "noopener noreferrer";
      resume.textContent = "View resume ↗";
      contactLinks.appendChild(resume);
    }
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
