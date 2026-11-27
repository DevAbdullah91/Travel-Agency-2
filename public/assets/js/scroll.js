function initialiseLenisScroll() {
  if (window.lenis) return window.lenis;

  const lenis = new Lenis({
    smooth: true,
    smoothWheel: true,
    duration: 3,
    lerp: 0.08
  });

  window.lenis = lenis;

  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      return arguments.length ? lenis.scrollTo(value) : lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    },
    pinType: document.documentElement.style.transform ? "transform" : "fixed"
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
    ScrollTrigger.update();
  });

  gsap.ticker.lagSmoothing(0);

  return lenis;
}

window.initialiseLenisScroll = initialiseLenisScroll;
