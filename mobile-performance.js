/* Mobile performance helper: pause videos when they are off-screen. */
(function () {
  "use strict";
  if (!window.matchMedia || !window.matchMedia("(max-width: 760px), (pointer: coarse)").matches) return;
  var videos = Array.prototype.slice.call(document.querySelectorAll("video"));
  if (!videos.length) return;
  videos.forEach(function (v) { v.setAttribute("playsinline", ""); v.preload = "none"; });
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          if (v.hasAttribute("autoplay")) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else { v.pause(); }
      });
    }, { rootMargin: "80px 0px", threshold: 0.01 });
    videos.forEach(function (v) { observer.observe(v); });
  } else {
    videos.forEach(function (v) { if (!v.hasAttribute("autoplay")) v.pause(); });
  }
})();
