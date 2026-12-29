(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.getElementById("site-navigation");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var expanded = siteNav.classList.toggle("toggled");
      menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // 2. Homepage Hero Slider (Lightweight Vanilla JS with Lazy Map Slide)
  var slider = document.querySelector(".hero-slider");
  if (slider) {
    var slides = slider.querySelectorAll(".hero-slide");
    var prevBtn = slider.querySelector(".hero-arrow-prev");
    var nextBtn = slider.querySelector(".hero-arrow-next");
    var currentIndex = 0;
    var mapLoaded = false;

    function showSlide(index) {
      if (!slides.length) return;
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        var active = idx === currentIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      // Lazy-inject Google Map iframe only when Slide 2 becomes visible
      if (currentIndex === 1 && !mapLoaded) {
        var mapMount = slider.querySelector("[data-map-src]");
        if (mapMount) {
          var iframe = document.createElement("iframe");
          iframe.src = mapMount.getAttribute("data-map-src");
          iframe.title = "カティイングリッシュスクール 桜木町駅周辺地図";
          iframe.loading = "lazy";
          iframe.referrerPolicy = "no-referrer-when-downgrade";
          mapMount.appendChild(iframe);
          mapLoaded = true;
        }
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showSlide(currentIndex + 1);
      });
    }

    // Touch swipe support on mobile
    var touchStartX = 0;
    slider.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      function (e) {
        var diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 45) {
          showSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );
  }

  // 4. Homepage Interactive Pricing Dropdowns
  var groupPrices = {
    幼稚園: 5500,
    小学生: 6600,
    中学生: 7700,
    高校生: 8800,
    大人: 10000
  };
  var privatePrices = {
    プライベート: 5500,
    セミプライベート: 2750
  };

  function setupDropdown(btnId, menuId, priceId, priceMap) {
    var btn = document.getElementById(btnId);
    var menu = document.getElementById(menuId);
    var priceEl = document.getElementById(priceId);
    if (!btn || !menu || !priceEl) return;

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      // Close other dropdowns
      document.querySelectorAll(".dropdown-content.show").forEach(function (el) {
        if (el !== menu) el.classList.remove("show");
      });
      var isOpen = menu.classList.toggle("show");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    menu.querySelectorAll("button[data-option]").forEach(function (item) {
      item.addEventListener("click", function () {
        var label = item.getAttribute("data-option");
        if (priceMap[label] !== undefined) {
          btn.textContent = label;
          priceEl.textContent = String(priceMap[label]);
        }
        menu.classList.remove("show");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  setupDropdown("dropbtn", "myDropdown", "groupPrice", groupPrices);
  setupDropdown("dropbtnp", "myDropdownPrivate", "privatePrice", privatePrices);

  document.addEventListener("click", function () {
    document.querySelectorAll(".dropdown-content.show").forEach(function (el) {
      el.classList.remove("show");
    });
    document.querySelectorAll(".dropbtn[aria-expanded='true']").forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });
  });

  // 5. Floating Bottom CTA (JST Business Hours Aware: 9:00–21:59 JST shows split Email + Call pill)
  var floatContainer = document.getElementById("float-cta");
  if (floatContainer) {
    var now = new Date();
    var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    var jstHour = new Date(utcMs + 9 * 3600000).getHours();

    var envelopeSvg =
      '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M176 216h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16zm-16 80c0 8.84 7.16 16 16 16h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16zm96 121.13c-16.42 0-32.84-5.06-46.86-15.19L0 250.86V464c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V250.86L302.86 401.94c-14.02 10.12-30.44 15.19-46.86 15.19zm237.61-254.18c-8.85-6.94-17.24-13.47-29.61-22.81V96c0-26.51-21.49-48-48-48h-77.55c-3.04-2.2-5.87-4.26-9.04-6.56C312.6 29.17 279.2-.35 256 0c-23.2-.35-56.59 29.17-73.41 41.44-3.17 2.3-6 4.36-9.04 6.56H96c-26.51 0-48 21.49-48 48v44.14c-12.37 9.33-20.76 15.87-29.61 22.81A47.995 47.995 0 0 0 0 200.72v10.65l96 69.35V96h320v184.72l96-69.35v-10.65c0-14.74-6.78-28.67-18.39-37.77z"/></svg>';
    var phoneSvg =
      '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"/></svg>';

    var base = document.body.getAttribute("data-root") || "./";
    if (jstHour >= 9 && jstHour <= 21) {
      var isTelDevice = /Android|webOS|iPhone|iPad|Mac|Macintosh|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      var callHref = isTelDevice ? "tel:0452433233" : "#call-school";
      floatContainer.innerHTML =
        '<div class="float-cta-split">' +
        '<a href="' +
        base +
        'お問合せ/">' +
        envelopeSvg +
        "<span>無料体験</span></a>" +
        '<a href="' +
        callHref +
        '" id="float-call-btn">' +
        phoneSvg +
        "<span>電話する</span></a>" +
        "</div>";

      if (!isTelDevice) {
        var callBtn = document.getElementById("float-call-btn");
        if (callBtn) {
          callBtn.addEventListener("click", function (e) {
            e.preventDefault();
            alert("045-243-3233に電話してください");
          });
        }
      }
    } else {
      floatContainer.innerHTML =
        '<a class="float-cta-single" href="' +
        base +
        'お問合せ/">' +
        envelopeSvg +
        "<span>無料体験レッスン</span></a>";
    }
  }
})();
