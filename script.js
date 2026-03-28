(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealIfInViewport(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh * 1.02 && r.bottom > -Math.min(r.height, vh) * 0.2;
  }

  if (!reduceMotion) {
    var nodes = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && nodes.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      nodes.forEach(function (el) {
        if (revealIfInViewport(el)) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    } else {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
