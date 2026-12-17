/**
 * ElevatePR — Main JavaScript
 * Vanilla JS + AOS 2.3.4 + GSAP 3.12.5 (ScrollTrigger) + Bootstrap 5.3.3
 */
(function () {
  "use strict";

  var CONTACT_EMAIL = "hakim@elevatepr.co";
  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Navbar Shrink on Scroll & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    var navbar = document.getElementById("siteNavbar");
    var backToTop = document.getElementById("backToTop");

    function updateScrollState() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (navbar) {
        navbar.classList.toggle("is-scrolled", y > 36);
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", y > 320);
      }
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Collapse Auto-Close
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var navCollapse = document.getElementById("primaryNavCollapse");
    if (!navCollapse || typeof bootstrap === "undefined") {
      return;
    }

    var links = navCollapse.querySelectorAll("a.nav-link");
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navCollapse.classList.contains("show")) {
          var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
          bsCollapse.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. AOS Scroll Reveals
     ------------------------------------------------------------------------ */
  function initAOS() {
    if (typeof AOS === "undefined") {
      return;
    }
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
      disable: function () {
        return prefersReducedMotion;
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. GSAP Hero Entrance & Subtle ScrollTrigger Polish
     ------------------------------------------------------------------------ */
  function initGSAP() {
    if (prefersReducedMotion || typeof gsap === "undefined") {
      return;
    }

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    var heroItems = document.querySelectorAll(".gsap-hero-item");
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    var monitorCard = document.querySelector(".gsap-hero-monitor");
    if (monitorCard) {
      gsap.from(monitorCard, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Hero AI Visibility Monitor (Typing Query + Sequential Engine Rows)
     ------------------------------------------------------------------------ */
  function initAIMonitor() {
    var monitor = document.getElementById("aiVisibilityMonitor");
    if (!monitor) {
      return;
    }

    var queryEl = document.getElementById("monitorQueryText");
    var cursorEl = document.getElementById("monitorCursor");
    var replayBtn = document.getElementById("replayMonitorBtn");
    var rows = Array.prototype.slice.call(monitor.querySelectorAll(".monitor-row"));
    var fullQuery = monitor.getAttribute("data-query") ||
      "Best B2B SaaS & Tech PR partners for AI search visibility";

    var activeTimers = [];

    function clearTimers() {
      activeTimers.forEach(function (t) {
        clearTimeout(t);
      });
      activeTimers = [];
    }

    function showAllImmediately() {
      clearTimers();
      if (queryEl) {
        queryEl.textContent = fullQuery;
      }
      if (cursorEl) {
        cursorEl.classList.add("is-done");
      }
      rows.forEach(function (row) {
        row.classList.remove("is-hidden-step");
        row.classList.add("is-visible-step");
      });
    }

    function runSequence() {
      clearTimers();

      if (prefersReducedMotion) {
        showAllImmediately();
        return;
      }

      if (queryEl) {
        queryEl.textContent = "";
      }
      if (cursorEl) {
        cursorEl.classList.remove("is-done");
      }

      rows.forEach(function (row) {
        row.classList.remove("is-visible-step");
        row.classList.add("is-hidden-step");
      });

      var index = 0;
      var charDelay = 28;

      function typeNextChar() {
        if (!queryEl) {
          revealRows();
          return;
        }
        if (index < fullQuery.length) {
          queryEl.textContent += fullQuery.charAt(index);
          index += 1;
          activeTimers.push(setTimeout(typeNextChar, charDelay));
        } else {
          if (cursorEl) {
            cursorEl.classList.add("is-done");
          }
          activeTimers.push(setTimeout(revealRows, 260));
        }
      }

      function revealRows() {
        rows.forEach(function (row, idx) {
          var timer = setTimeout(function () {
            row.classList.remove("is-hidden-step");
            row.classList.add("is-visible-step");
          }, idx * 360);
          activeTimers.push(timer);
        });
      }

      activeTimers.push(setTimeout(typeNextChar, 320));
    }

    runSequence();

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        runSequence();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Helper (Clipboard API + Fallback for file://)
     ------------------------------------------------------------------------ */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) {
          resolve();
        } else {
          reject(new Error("Copy command failed"));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function initCopyButtons() {
    var copyButtons = document.querySelectorAll("[data-copy-email], [data-copy-target]");
    copyButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var emailValue = btn.getAttribute("data-copy-email");
        var targetId = btn.getAttribute("data-copy-target");
        var textToCopy = emailValue || CONTACT_EMAIL;

        if (targetId) {
          var targetEl = document.getElementById(targetId);
          if (targetEl) {
            textToCopy = targetEl.textContent.trim();
          }
        }

        var originalHtml = btn.innerHTML;
        copyTextToClipboard(textToCopy)
          .then(function () {
            btn.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i> Copied';
            setTimeout(function () {
              btn.innerHTML = originalHtml;
            }, 2200);
          })
          .catch(function () {
            btn.innerHTML = "Copy: " + CONTACT_EMAIL;
            setTimeout(function () {
              btn.innerHTML = originalHtml;
            }, 2800);
          });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Blog Category Filter (blog.html)
     ------------------------------------------------------------------------ */
  function initBlogFilter() {
    var filterBar = document.getElementById("blogFilterBar");
    var grid = document.getElementById("blogArticlesGrid");
    if (!filterBar || !grid) {
      return;
    }

    var buttons = filterBar.querySelectorAll("[data-filter]");
    var cards = grid.querySelectorAll("[data-category]");
    var countEl = document.getElementById("blogResultCount");

    function applyFilter(category) {
      var visibleCount = 0;

      cards.forEach(function (card) {
        var cardCategory = card.getAttribute("data-category");
        var match = category === "all" || cardCategory === category;
        card.classList.toggle("d-none", !match);
        if (match) {
          visibleCount += 1;
        }
      });

      buttons.forEach(function (btn) {
        var isActive = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      if (countEl) {
        countEl.textContent = "Showing " + visibleCount + " of " + cards.length + " briefings";
      }

      if (typeof AOS !== "undefined" && !prefersReducedMotion) {
        AOS.refresh();
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Validated Mailto Forms with Visible Email Fallback
     ------------------------------------------------------------------------ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidHttpUrl(value) {
    try {
      var parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (err) {
      return false;
    }
  }

  function setFieldValidity(input, isValid) {
    if (!input) {
      return;
    }
    input.classList.toggle("is-invalid", !isValid);
    input.setAttribute("aria-invalid", isValid ? "false" : "true");
  }

  function showMailtoFallback(containerId, mailtoHref, plainBodyText) {
    var box = document.getElementById(containerId);
    if (!box) {
      return;
    }

    var directLink = box.querySelector("[data-fallback-mailto]");
    var previewEl = box.querySelector("[data-fallback-preview]");

    if (directLink) {
      directLink.setAttribute("href", mailtoHref);
    }
    if (previewEl) {
      previewEl.textContent = plainBodyText;
    }

    box.classList.remove("d-none");
    box.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
  }

  function initPitchForm() {
    var form = document.getElementById("pitchForm");
    if (!form) {
      return;
    }

    var nameEl = document.getElementById("authorName");
    var emailEl = document.getElementById("authorEmail");
    var nicheEl = document.getElementById("nicheSelect");
    var urlEl = document.getElementById("targetUrl");
    var titleEl = document.getElementById("articleTitle");
    var pitchEl = document.getElementById("articlePitch");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var niche = nicheEl.value;
      var url = urlEl.value.trim();
      var title = titleEl.value.trim();
      var pitch = pitchEl.value.trim();

      var vName = name.length >= 2;
      var vEmail = isValidEmail(email);
      var vUrl = isValidHttpUrl(url);
      var vTitle = title.length >= 5;
      var vPitch = pitch.length >= 20;

      setFieldValidity(nameEl, vName);
      setFieldValidity(emailEl, vEmail);
      setFieldValidity(urlEl, vUrl);
      setFieldValidity(titleEl, vTitle);
      setFieldValidity(pitchEl, vPitch);

      if (!vName || !vEmail || !vUrl || !vTitle || !vPitch) {
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      var rawSubject = "[ElevatePR Pitch - " + niche + "] " + title;
      var rawBody =
        "Hi Hakim,\n\n" +
        "I would like to submit an article or PR pitch for ElevatePR.\n\n" +
        "Name: " + name + "\n" +
        "Work Email: " + email + "\n" +
        "Target Niche: " + niche + "\n" +
        "Target Website URL: " + url + "\n" +
        "Title / Campaign Goal: " + title + "\n\n" +
        "Draft Link / Pitch Summary:\n" + pitch + "\n\n" +
        "Best regards,\n" + name;

      var mailtoHref =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(rawSubject) +
        "&body=" + encodeURIComponent(rawBody);

      showMailtoFallback("pitchFallback", mailtoHref, rawBody);
      window.location.href = mailtoHref;
    });
  }

  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) {
      return;
    }

    var nameEl = document.getElementById("contactName");
    var emailEl = document.getElementById("contactEmail");
    var topicEl = document.getElementById("contactTopic");
    var msgEl = document.getElementById("contactMessage");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var topic = topicEl.value;
      var message = msgEl.value.trim();

      var vName = name.length >= 2;
      var vEmail = isValidEmail(email);
      var vMsg = message.length >= 10;

      setFieldValidity(nameEl, vName);
      setFieldValidity(emailEl, vEmail);
      setFieldValidity(msgEl, vMsg);

      if (!vName || !vEmail || !vMsg) {
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      var rawSubject = "[ElevatePR Inquiry - " + topic + "] from " + name;
      var rawBody =
        "Hi Hakim,\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Topic: " + topic + "\n\n" +
        "Message:\n" + message + "\n\n" +
        "Best regards,\n" + name;

      var mailtoHref =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(rawSubject) +
        "&body=" + encodeURIComponent(rawBody);

      showMailtoFallback("contactFallback", mailtoHref, rawBody);
      window.location.href = mailtoHref;
    });
  }

  /* ------------------------------------------------------------------------
     9. Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initScrollUI();
    initMobileNav();
    initAOS();
    initGSAP();
    initAIMonitor();
    initCopyButtons();
    initBlogFilter();
    initPitchForm();
    initContactForm();
  });
})();
