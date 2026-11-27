/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    SplitText: any;
    ScrollToPlugin: any;
    CSSRulePlugin: any;
    DrawSVGPlugin: any;
    Lenis: any;
    Swiper: any;
    lenis: any;
    am4core: any;
    am4maps: any;
    am4themes_animated: any;
    am4geodata_worldLow: any;
    RFC: any;
  }
}

export function waitForGlobals(names: string[], onReady: () => void): () => void {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const check = () => {
    if (cancelled) return;
    const ready = names.every((name) => Boolean((window as any)[name]));
    if (ready) {
      onReady();
    } else {
      timer = setTimeout(check, 30);
    }
  };

  check();
  return () => {
    cancelled = true;
    if (timer) clearTimeout(timer);
  };
}

export function ensureLenis() {
  if (typeof window === 'undefined' || !window.Lenis || !window.ScrollTrigger || !window.gsap) {
    return null;
  }

  if (window.lenis) return window.lenis;

  const lenis = new window.Lenis({
    smooth: true,
    smoothWheel: true,
    duration: 3,
    lerp: 0.08,
  });

  window.lenis = lenis;

  window.ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value?: number) {
      return arguments.length ? lenis.scrollTo(value) : lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? 'transform' : 'fixed',
  });

  window.gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000);
    window.ScrollTrigger.update();
  });

  window.gsap.ticker.lagSmoothing(0);
  return lenis;
}

function animateFrom(elem: HTMLElement, direction = 1) {
  const gsap = window.gsap;
  let x = 0;
  let y = direction * 100;

  if (elem.classList.contains('reveal-left')) {
    x = -100;
    y = 0;
  } else if (elem.classList.contains('reveal-right')) {
    x = 100;
    y = 0;
  } else if (elem.classList.contains('reveal-top')) {
    y = -100;
  } else if (elem.classList.contains('reveal-bottom')) {
    y = 100;
  } else if (elem.classList.contains('reveal-opacity')) {
    elem.style.opacity = '0';
    gsap.to(elem, { opacity: 1, duration: 1.3, ease: 'expo' });
  } else if (elem.classList.contains('reveal-blur')) {
    elem.style.filter = 'blur(10px)';
    gsap.to(elem, { filter: 'blur(0px)', duration: 1.3, ease: 'expo' });
  } else if (elem.classList.contains('reveal-diagonal')) {
    x = 100;
    y = 100;
  }

  gsap.fromTo(
    elem,
    { x, y, autoAlpha: 0, rotation: 0, scale: 1 },
    {
      duration: 1.3,
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      autoAlpha: 1,
      ease: 'expo',
      overwrite: 'auto',
    }
  );
}

export function runCommonAnimations(): () => void {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const SplitText = window.SplitText;
  if (!gsap || !ScrollTrigger) return () => {};

  gsap.config({ nullTargetWarn: false });
  gsap.registerPlugin(
    ScrollTrigger,
    ...[SplitText, window.ScrollToPlugin, window.CSSRulePlugin].filter(Boolean)
  );

  ensureLenis();

  const splits: any[] = [];
  const ctx = gsap.context(() => {
    // Reveal elements on scroll
    gsap.utils.toArray('.reveal').forEach((elem: HTMLElement) => {
      if (!elem) return;
      gsap.set(elem, { autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: elem,
        onEnter: () => animateFrom(elem),
        start: 'top 90%',
        once: true,
      });
    });

    // SplitText reveal
    if (SplitText) {
      document.querySelectorAll('.split-text').forEach((el) => {
        const split = new SplitText(el, {
          type: 'lines, words',
          linesClass: 'split-line',
        });
        splits.push(split);

        gsap.from(split.words, {
          y: 50,
          opacity: 0,
          duration: 1.2,
          stagger: 0.05,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      });
    }

    // Animated Map panels + globe container
    const map = document.querySelector('.ruler-static-map');
    if (map) {
      const mapPanels = map.querySelectorAll('.ruler-map-panels .col-12');
      const mapChart = map.querySelector('#chartdiv');
      const tlMap = gsap.timeline({ paused: true });
      tlMap
        .from(mapPanels, 0.25, { opacity: 0, y: 10, stagger: 0.15 })
        .from(mapChart, 0.5, { opacity: 0, scale: 0 });

      ScrollTrigger.create({
        trigger: map,
        start: 'top 60%',
        onEnter: () => tlMap.play(),
      });
    }
  });

  // Update img width/height attributes to rendered dimensions just like live main.js
  document.querySelectorAll('img').forEach((img) => {
    if (img.clientWidth > 0 && img.clientHeight > 0) {
      img.setAttribute('width', String(Math.round(img.clientWidth)));
      img.setAttribute('height', String(Math.round(img.clientHeight)));
    }
  });

  const refreshTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 200);

  return () => {
    clearTimeout(refreshTimer);
    ctx.revert();
    splits.forEach((s) => {
      try {
        s.revert();
      } catch {
        // ignore if element already unmounted
      }
    });
  };
}

export function runHomeAnimations(): () => void {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return () => {};

  gsap.registerPlugin(
    ScrollTrigger,
    ...[window.SplitText, window.CSSRulePlugin].filter(Boolean)
  );

  ensureLenis();

  const cloudsContainer = document.querySelector('.clouds-animation') as HTMLElement | null;
  let fadeTimer: ReturnType<typeof setTimeout> | null = null;
  if (cloudsContainer) {
    fadeTimer = setTimeout(() => {
      cloudsContainer.style.opacity = '1';
    }, 100);
  }

  let originalMarqueeHtml: string | null = null;
  const marqueeLine = document.querySelector('.marquee-line2') as HTMLElement | null;
  if (marqueeLine) {
    originalMarqueeHtml = marqueeLine.innerHTML;
  }

  const ctx = gsap.context(() => {
    // 1. Hero Cloud Parallax Pin
    const cloudsSection = document.querySelector('#home-hero');
    const clouds = document.querySelectorAll('.cloud');
    const sky = document.querySelector('.sky') as HTMLElement | null;
    const heroContent = document.querySelector('.hero-content') as HTMLElement | null;
    const heroSvg = document.querySelector('.hero-svg-wrapper') as HTMLElement | null;

    if (cloudsSection && clouds.length && sky) {
      if (heroContent) gsap.set(heroContent, { opacity: 0, pointerEvents: 'none' });
      if (heroSvg) gsap.set(heroSvg, { opacity: 0, pointerEvents: 'none' });

      const fadeStart = 0.3;
      ScrollTrigger.create({
        trigger: cloudsSection,
        start: 'top top',
        end: '+=2000',
        pin: true,
        scrub: true,
        onUpdate: (self: any) => {
          const progress = self.progress;
          const scaleSky = 1 + progress * 0.3;
          const moveSkyX = progress * 30;
          sky.style.transform = `translateX(${moveSkyX}px) scale(${scaleSky})`;

          clouds.forEach((cloud, index) => {
            const c = cloud as HTMLElement;
            const speedY = (index + 1) * 50;
            const speedX = (index % 2 === 0 ? 1 : -1) * (index + 1) * 20;
            const scale = 1 + progress * 0.5 * (index + 1);
            c.style.transform = `translate(${progress * speedX}px, ${progress * speedY}px) scale(${scale})`;
          });

          if (heroContent) {
            if (progress >= fadeStart && heroContent.style.opacity !== '1') {
              gsap.to(heroContent, { opacity: 1, pointerEvents: 'auto', duration: 0.6, ease: 'power1.out' });
              const cloudsIntroText = document.querySelector('#cloud-intro-text');
              if (cloudsIntroText) gsap.to(cloudsIntroText, { opacity: 0, duration: 0.6, ease: 'power1.out' });
            } else if (progress < fadeStart && heroContent.style.opacity !== '0') {
              gsap.to(heroContent, { opacity: 0, pointerEvents: 'none', duration: 0.4, ease: 'power1.out' });
            }
          }

          if (heroSvg) {
            if (progress >= fadeStart && heroSvg.style.opacity !== '1') {
              gsap.to(heroSvg, { opacity: 1, pointerEvents: 'auto', duration: 0.6, ease: 'power1.out' });
            } else if (progress < fadeStart && heroSvg.style.opacity !== '0') {
              gsap.to(heroSvg, { opacity: 0, pointerEvents: 'none', duration: 0.4, ease: 'power1.out' });
            }
          }
        },
      });
    }

    // 2. About Us Pin Animation
    const aboutSection = document.querySelector('#about-us');
    if (aboutSection) {
      const tlAbout = gsap.timeline({
        scrollTrigger: {
          trigger: aboutSection,
          start: 'top top',
          end: '+=200%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      if (window.innerWidth > 991) {
        tlAbout.to('.collage-small', { scale: 0.7, transformOrigin: 'left center', ease: 'cubic-bezier(0.4, 0, 0.2, 1)' }, 0);
        tlAbout.to('.collage-medium', { width: 250, ease: 'cubic-bezier(.17,.67,.7,.6)' }, 0);
        tlAbout.to('.collage-big', { width: 250, transformOrigin: 'right center', ease: 'cubic-bezier(0.4, 0, 0.2, 1)' }, 0);
        tlAbout.to('#about-us .content', { xPercent: -70, autoAlpha: 1, ease: 'power1.out' }, 0);
        tlAbout.set('#about-us .content', { zIndex: 10 }, 0.3);
      } else {
        const contentMove = window.innerWidth < 500 ? -130 : -140;
        tlAbout.to('.collage-small', { scale: 0.7, transformOrigin: 'left center', ease: 'cubic-bezier(0.4, 0, 0.2, 1)' }, 0);
        tlAbout.to('.collage-medium', { width: 250, ease: 'cubic-bezier(.17,.67,.7,.6)' }, 0);
        tlAbout.to('.collage-big', { width: 250, transformOrigin: 'right center', ease: 'cubic-bezier(0.4, 0, 0.2, 1)' }, 0);
        tlAbout.to('#about-us .content', { xPercent: contentMove, autoAlpha: 1, ease: 'power1.out' }, 0);
        tlAbout.to('.collage-small', { yPercent: -100, transformOrigin: 'left center', ease: 'cubic-bezier(0.4, 0, 0.2, 1)' }, 0);
        tlAbout.to('.collage-medium', { xPercent: -110, ease: 'cubic-bezier(.17,.67,.7,.6)' }, 0);
      }
    }

    // 3. Counters Blur & Count-Up
    const numbers = document.querySelectorAll('.counter-number');
    if (numbers.length) {
      gsap.fromTo(
        '.bg-blur',
        { yPercent: 5, filter: 'blur(10px)', opacity: 1 },
        {
          yPercent: 0,
          filter: 'blur(0px)',
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#counters',
            start: 'top top',
            end: '+=1000',
            scrub: true,
          },
        }
      );

      const tlCounters = gsap.timeline({
        scrollTrigger: {
          trigger: '#counters',
          start: 'top top',
          pin: true,
          end: '+=1000',
          id: 'counterPin',
          toggleActions: 'play none none none',
        },
      });

      numbers.forEach((counter) => gsap.set(counter, { innerText: 0 }));
      numbers.forEach((counter) => {
        const el = counter as HTMLElement;
        const target = +(el.dataset.target || 0);
        tlCounters.to(
          el,
          {
            innerText: target,
            duration: 1,
            ease: 'power1.out',
            snap: { innerText: 1 },
            onUpdate() {
              el.innerText = String(Math.floor(Number(el.innerText)));
            },
          },
          0
        );
      });
    }

    // 4. Marquee Line 2
    if (marqueeLine) {
      const textSpan = marqueeLine.querySelector('h2');
      if (textSpan) {
        const textWidth = textSpan.offsetWidth || 400;
        const containerWidth = marqueeLine.offsetWidth || window.innerWidth;
        const neededCopies = Math.ceil(containerWidth / textWidth) + 2;

        marqueeLine.innerHTML = '';
        for (let i = 0; i < neededCopies; i++) {
          marqueeLine.appendChild(textSpan.cloneNode(true));
        }

        marqueeLine.style.width = `${neededCopies * textWidth}px`;
        gsap.set(marqueeLine, { x: -textWidth });
        gsap.to(marqueeLine, {
          x: 0,
          duration: 8,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize((x: string) => {
              const val = parseFloat(x);
              return val >= 0 ? -textWidth : val;
            }),
          },
        });
      }
    }

    // 5. Services Showcase Pin
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      const services = servicesSection.querySelectorAll('.service-item');
      const imageWrapper = servicesSection.querySelector('.first-service .service-item-img-wrapper') as HTMLElement | null;
      const imageWrapperImg = servicesSection.querySelector('.first-service .service-item-img-wrapper img') as HTMLElement | null;
      const marquee2 = servicesSection.querySelector('#columbus-marquee2');
      const titles = servicesSection.querySelectorAll('.titles-wrapper .service-title');
      const scrollTxt = servicesSection.querySelector('.scroll-txt');
      const indicator = servicesSection.querySelector('.service-progress-bar .progress');
      const staticBtn = servicesSection.querySelector('.main-plus-button .plus-button-link');
      const firstService = servicesSection.querySelector('.first-service') as HTMLElement | null;
      const firstDesc = firstService?.querySelector('.service-desc');
      const otherServices = Array.from(services).slice(1) as HTMLElement[];

      if (services.length && imageWrapper && firstService) {
        const setActive = (service: Element | null) => {
          services.forEach((s) => s.classList.remove('active'));
          if (service) service.classList.add('active');
        };
        setActive(firstService);

        let totalHeight = 0;
        services.forEach((s) => (totalHeight += (s as HTMLElement).offsetHeight));
        totalHeight += imageWrapper.offsetHeight * 10;

        gsap.set(indicator, { x: 0, width: 0, transformOrigin: 'left center' });
        const computedStyles = window.getComputedStyle(imageWrapper);
        gsap.set(imageWrapper, {
          width: parseFloat(computedStyles.width),
          height: parseFloat(computedStyles.height),
          borderRadius: parseFloat(computedStyles.borderRadius),
        });

        gsap.set(titles, { yPercent: 100 });
        if (titles.length) gsap.set(titles[0], { yPercent: 0 });
        gsap.set([titles[0], firstDesc, scrollTxt, staticBtn], { opacity: 0 });

        otherServices.forEach((service) => {
          const img = service.querySelector('.service-item-img-wrapper');
          const desc = service.querySelector('.service-desc');
          const title = servicesSection.querySelector(`.service-title[data-index='${service.dataset.serviceIndex}']`);
          gsap.set(img, { yPercent: 100, autoAlpha: 0 });
          gsap.set(desc, { opacity: 0 });
          if (title) gsap.set(title, { yPercent: 100 });
        });

        const tlMain = gsap.timeline({
          scrollTrigger: {
            id: 'services-timeline',
            trigger: servicesSection,
            start: 'top top',
            end: `+=${totalHeight}`,
            scrub: true,
            pin: true,
            anticipatePin: 1,
            scroller: document.documentElement,
          },
        });

        tlMain
          .to(imageWrapper, { width: '100%', height: '100%', borderRadius: 0, ease: 'none' })
          .to(imageWrapperImg, { marginTop: 0 }, '-=.35');

        const imageWrapperEndTime = tlMain.duration();
        tlMain.to(marquee2, { opacity: 0, duration: 0.3, ease: 'power1.out' }, '-=0.2');
        tlMain.to(scrollTxt, { opacity: 0.7, duration: 0.3, ease: 'none' });
        tlMain.to([titles[0], firstDesc, staticBtn], {
          opacity: 1,
          duration: 0.3,
          ease: 'none',
          onComplete: () => {
            setActive(firstService);
            const firstLink = firstService.getAttribute('data-link');
            if (staticBtn && firstLink) staticBtn.setAttribute('href', firstLink);
          },
        });

        otherServices.forEach((service, index) => {
          const currentImg = service.querySelector('.service-item-img-wrapper');
          const currentDesc = service.querySelector('.service-desc');
          const currentTitle = servicesSection.querySelector(`.service-title[data-index='${index + 1}']`);
          const previousService = index === 0 ? firstService : otherServices[index - 1];
          const previousImg = previousService.querySelector('.service-item-img-wrapper');
          const previousDesc = previousService.querySelector('.service-desc');
          const previousTitle = servicesSection.querySelector(`.service-title[data-index='${index}']`);
          const currentLink = service.getAttribute('data-link');
          const prevLink = previousService.getAttribute('data-link');

          tlMain.to(currentImg, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power1.inOut' });
          if (previousTitle && currentTitle) {
            tlMain.to(previousTitle, { yPercent: -100, duration: 0.6, ease: 'power1.inOut' }, '<');
            tlMain.to(currentTitle, { yPercent: 0, duration: 0.6, ease: 'power1.inOut' }, '<');
          }
          tlMain.to(previousImg, { yPercent: -100, autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, '<');

          tlMain.to([previousDesc, previousTitle, currentDesc, currentTitle, staticBtn], {
            opacity: 1,
            duration: 0.3,
            ease: 'power1.inOut',
            onStart: () => {
              setActive(service);
              if (staticBtn && currentLink) staticBtn.setAttribute('href', currentLink);
            },
            onReverseComplete: () => {
              setActive(previousService);
              if (staticBtn && prevLink) staticBtn.setAttribute('href', prevLink);
            },
          });

          tlMain.to([previousDesc, previousTitle], { opacity: 0, duration: 0.3, ease: 'power1.out' }, '<');
        });

        tlMain.to(
          indicator,
          { width: '100%', ease: 'none', duration: tlMain.duration() - imageWrapperEndTime },
          imageWrapperEndTime
        );
      }
    }
  });

  return () => {
    if (fadeTimer) clearTimeout(fadeTimer);
    ctx.revert();
    if (marqueeLine && originalMarqueeHtml !== null) {
      marqueeLine.innerHTML = originalMarqueeHtml;
      marqueeLine.style.width = '';
    }
  };
}

function equalHeights(selector: string) {
  const elements = document.querySelectorAll<HTMLElement>(selector);
  if (!elements.length) return;
  let maxH = 0;
  elements.forEach((el) => {
    el.style.height = '';
    if (el.offsetHeight > maxH) maxH = el.offsetHeight;
  });
  elements.forEach((el) => {
    el.style.height = `${maxH}px`;
  });
}

function getActiveSlidesPerView(swiper: any, slidesLength: number) {
  const bps = swiper?.params?.breakpoints || {};
  const w = swiper.width || swiper.el.clientWidth || window.innerWidth;
  const activeBp = Object.keys(bps)
    .map((n) => parseInt(n, 10))
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
    .reduce((acc: number | null, bp) => (w >= bp ? bp : acc), null);

  const spv =
    activeBp !== null && bps[activeBp]?.slidesPerView != null
      ? bps[activeBp].slidesPerView
      : swiper.params.slidesPerView;

  if (spv === 'auto') return Math.min(1, slidesLength);
  const n = Number(spv);
  if (!Number.isFinite(n) || n <= 0) return 1;
  return Math.min(Math.ceil(n), slidesLength);
}

function updateVerticalHeights(swiper: any) {
  const swiperEl = swiper.el as HTMLElement;
  const wrapper = swiperEl.querySelector('.swiper-wrapper') as HTMLElement | null;
  const slides = Array.from(swiperEl.querySelectorAll('.swiper-slide')) as HTMLElement[];
  if (!wrapper || !slides.length) return;

  if (swiper.params.direction === 'vertical') {
    const perView = getActiveSlidesPerView(swiper, slides.length);
    const maxSlideH = Math.max(...slides.map((s) => s.getBoundingClientRect().height));
    const spaceBetween = Number(swiper.params.spaceBetween) || 0;
    const totalH = maxSlideH * perView + spaceBetween * (perView - 1);
    swiperEl.style.height = `${totalH}px`;
    wrapper.style.height = `${totalH}px`;
  } else {
    swiperEl.style.height = '';
    wrapper.style.height = '';
  }

  swiper.update();
}

export function initVerticalSwiper(): () => void {
  const Swiper = window.Swiper;
  const swiperEl = document.querySelector('.our-service-values-swiper');
  if (!Swiper || !swiperEl) return () => {};

  const perView = parseInt(swiperEl.getAttribute('data-slides') || '1', 10) || 1;
  const swiper = new Swiper(swiperEl, {
    direction: 'vertical',
    slidesPerView: perView,
    grabCursor: true,
    spaceBetween: 0,
    mousewheel: false,
    resizeObserver: false,
    navigation: {
      nextEl: '.vertical-swiper-buttons .swiper-button-next',
      prevEl: '.vertical-swiper-buttons .swiper-button-prev',
    },
    breakpoints: {
      0: { direction: 'horizontal', slidesPerView: 1 },
      767: { direction: 'horizontal', slidesPerView: 2 },
      992: { direction: 'vertical', slidesPerView: perView },
      1300: { direction: 'vertical', slidesPerView: perView },
    },
    on: {
      init(sw: any) {
        equalHeights('.our-service-values-swiper .swiper-slide .service-content p');
        updateVerticalHeights(sw);
      },
      resize(sw: any) {
        equalHeights('.our-service-values-swiper .swiper-slide .service-content');
        updateVerticalHeights(sw);
      },
    },
  });

  return () => {
    try {
      swiper.destroy(true, true);
    } catch {
      // ignore if already destroyed
    }
  };
}
