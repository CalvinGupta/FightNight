(function () {
  var EVENT_DATE = new Date("2026-12-04T17:30:00-05:00").getTime();
  var URGENT_THRESHOLD = 24 * 60 * 60 * 1000; // last 24h gets the red pulse treatment

  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minsEl = document.getElementById("cd-mins");
  var secsEl = document.getElementById("cd-secs");
  var gridEl = document.getElementById("countdownGrid");
  var overEl = document.getElementById("countdown-over");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    var now = Date.now();
    var diff = EVENT_DATE - now;

    if (diff <= 0) {
      gridEl.classList.add("hidden");
      overEl.classList.remove("hidden");
      clearInterval(timer);
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var mins = Math.floor((diff / (1000 * 60)) % 60);
    var secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);

    gridEl.classList.toggle("countdown--urgent", diff <= URGENT_THRESHOLD);
  }

  tick();
  var timer = setInterval(tick, 1000);
})();

// Scroll-triggered reveals
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !items.length) {
    items.forEach(function (el) { el.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
  );

  items.forEach(function (el) { observer.observe(el); });
})();

// Subtle parallax on the hero background as you scroll
(function () {
  var bg = document.getElementById("heroBg");
  var hero = document.querySelector(".hero");
  if (!bg || !hero) return;

  var ticking = false;

  function update() {
    var offset = window.scrollY;
    var heroHeight = hero.offsetHeight;
    if (offset < heroHeight) {
      bg.style.transform = "translateY(" + offset * 0.3 + "px) scale(1.02)";
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  });
})();
