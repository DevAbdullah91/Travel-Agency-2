(function () {
'use strict';
// GSAP Config
// gsap.config({
  // nullTargetWarn: false,
// });

// Register GSAP - ScrollTrigger
gsap.registerPlugin(ScrollTrigger, SplitText, CSSRulePlugin);

// Functions Triggered after DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  const lenis = initialiseLenisScroll();
  fadeInSkyAndClouds();
  initCloudParallax();
  initAboutUsPinAnimation();
  countersBlurBg();
  //startMarqueeLine1();
  startMarqueeLine2();
  animatedServices();
  if (typeof animateSplitTextOnScroll === 'function') {
    animateSplitTextOnScroll();
  }
  
  if (window.innerWidth > 992) {
  }
  if (window.innerWidth < 992) {
  
  }
  

});

// Functions Triggered on window resize
window.addEventListener('load', () => {  
  // setRealVH();
  // ScrollTrigger.refresh();

});

// Functions Triggered on window resize
window.addEventListener('resize', () => {
  // ScrollTrigger.refresh();
  if (window.innerWidth > 992) {
  }
  if (window.innerWidth < 992) {
  }
});


function fadeInSkyAndClouds() {
  const cloudsContainer = document.querySelector('.clouds-animation');
  if (cloudsContainer) {
    setTimeout(() => {
      cloudsContainer.style.opacity = 1;
    }, 100);
  }
}



function initCloudParallax() {
  const cloudsSection = document.querySelector('#home-hero');
  const clouds = document.querySelectorAll('.cloud');
  const sky = document.querySelector('.sky');
  const heroContent = document.querySelector('.hero-content');
  const heroSvg = document.querySelector('.hero-svg-wrapper');  

  if (!cloudsSection || !clouds.length || !sky) return;

  if (heroContent) {
    gsap.set(heroContent, {opacity: 0, pointerEvents: 'none'});
  }
  if (heroSvg) {
    gsap.set(heroSvg, {opacity: 0, pointerEvents: 'none'});
  }

  const fadeStart = 0.3; //when hero svg & hero content will appear

  ScrollTrigger.create({
    trigger: cloudsSection,
    // scroller: document.body,
    start: 'top top',
    end: '+=2000',
    pin: true,
    scrub: true,
    onUpdate: (self) => {
      const progress = self.progress;

      // Sky animation
      const scaleSky = 1 + progress * 0.3;
      const moveSkyX = progress * 30;
      sky.style.transform = `translateX(${moveSkyX}px) scale(${scaleSky})`;

      // clouds animations
      clouds.forEach((cloud, index) => {
        const speedY = (index + 1) * 50;
        const speedX = (index % 2 === 0 ? 1 : -1) * (index + 1) * 20;
        const scale = 1 + progress * 0.5 * (index + 1);

        const translateY = progress * speedY;
        const translateX = progress * speedX;

        cloud.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
      });

      // Fade-in / fade-out heroContent & hero svg wrapper
      if (heroContent) {
        if (progress >= fadeStart && heroContent.style.opacity !== '1') {
          gsap.to(heroContent, {
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.6,
            ease: "power1.out",
          });
          const cloudsIntroText = document.querySelector('#cloud-intro-text');

          gsap.to(cloudsIntroText, {
            opacity: 0,
            duration: 0.6,
            ease: "power1.out",
          });
          
        } else if (progress < fadeStart && heroContent.style.opacity !== '0') {
          gsap.to(heroContent, {
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.4,
            ease: "power1.out",
          });
        }
      }
      if (heroSvg) {
        if (progress >= fadeStart && heroSvg.style.opacity !== '1') {
          gsap.to(heroSvg, {
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.6,
            ease: "power1.out",
          });
        } else if (progress < fadeStart && heroSvg.style.opacity !== '0') {
          gsap.to(heroSvg, {
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.4,
            ease: "power1.out",
          });
        }
      }
    }
  });
}

function countersBlurBg() {
  const numbers = document.querySelectorAll('.counter-number');
  if (!numbers.length) return;

  // Blur animation with scrub for reverse
  gsap.fromTo(".bg-blur", {
    yPercent: 5,
    filter: "blur(10px)",
    opacity: 1,
  }, {
    yPercent: 0,
    filter: "blur(0px)",
    opacity: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#counters",
      start: "top top",
      end: "+=1000",
      scrub: true,
    }
  });

  // Counters animation - Run one time
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#counters",
      start: "top top",
      pin: true,
      end: "+=1000",
      id: "counterPin",
      toggleActions: "play none none none",
    }
  });

  // Set counters to 0
  numbers.forEach(counter => {
    gsap.set(counter, { innerText: 0 });
  });

  // Animate counters
  numbers.forEach(counter => {
    const target = +counter.dataset.target;
    tl.to(counter, {
      innerText: target,
      duration: 1,
      ease: 'power1.out',
      snap: { innerText: 1 },
      onUpdate: function () {
        counter.innerText = Math.floor(counter.innerText);
      }
    }, 0); // All counters run at the same time
  });

  return tl;
}

function initAboutUsPinAnimation() {
    const aboutSection =  document.querySelector('#about-us');
    if (!aboutSection) return;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutSection,
        start: "top top",
        end: "+=200%",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      }
    });
        
    if (window.innerWidth > 991) {
      
      tl.to(".collage-small", {
        scale: 0.7,
        transformOrigin: "left center",
        ease: "cubic-bezier(0.4, 0, 0.2, 1)", 
      }, 0);
      
      tl.to(".collage-medium", {
        width: 250,  
        ease: "cubic-bezier(.17,.67,.7,.6)",
      }, 0);
      
      tl.to(".collage-big", {
        width: 250,      
        transformOrigin: "right center", 
        ease: "cubic-bezier(0.4, 0, 0.2, 1)", 
      }, 0);
      
      tl.to(".content", {
        xPercent: -70,
        autoAlpha: 1,
        ease: "power1.out"
      }, 0);
      tl.set(".content", { zIndex: 10 }, 0.3);
      
    } else {
      
      let contentMove = -140; 
      if(window.innerWidth < 500) {
        contentMove = -130;
      } 
      tl.to(".collage-small", {
        scale: 0.7,
        transformOrigin: "left center",
        ease: "cubic-bezier(0.4, 0, 0.2, 1)", 
      }, 0);
      
      tl.to(".collage-medium", {
        width: 250,  
        ease: "cubic-bezier(.17,.67,.7,.6)",
      }, 0);
      
      tl.to(".collage-big", {
        width: 250,      
        transformOrigin: "right center", 
        ease: "cubic-bezier(0.4, 0, 0.2, 1)", 
      }, 0);
      
      tl.to(".content", {
        xPercent: contentMove,
        autoAlpha: 1,
        ease: "power1.out"
      }, 0);
      
      tl.to(".collage-small", {
        yPercent: -100,
        transformOrigin: "left center",
        ease: "cubic-bezier(0.4, 0, 0.2, 1)", 
      }, 0);
      
      tl.to(".collage-medium", {
        xPercent: -110,
        ease: "cubic-bezier(.17,.67,.7,.6)",
      }, 0);
      
    }

}

function startMarqueeLine1() {
  const line = document.querySelector('.marquee-line1');
  if (!line) return;

  const textSpan = line.querySelector('h2');
  if (!textSpan) return;

  const textWidth = textSpan.offsetWidth;
  const containerWidth = line.offsetWidth;
  const neededCopies = Math.ceil(containerWidth / textWidth) + 2;

  line.innerHTML = '';
  for (let i = 0; i < neededCopies; i++) {
    const clone = textSpan.cloneNode(true);
    line.appendChild(clone);
  }

  const totalWidth = neededCopies * textWidth;
  line.style.width = totalWidth + 'px';

  gsap.to(line, {
    x: -textWidth,
    duration: 8,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize(x => {
        const val = parseFloat(x);
        return val <= -textWidth ? 0 : val;
      })
    }
  });
}

function startMarqueeLine2() {
  const line = document.querySelector('.marquee-line2');
  if (!line) return;

  const bgBox = document.getElementById('.first-service .service-item-img-wrapper');
  const textSpan = line.querySelector('h2');
  if (!textSpan) return;

  const textWidth = textSpan.offsetWidth;
  const containerWidth = line.offsetWidth;
  const neededCopies = Math.ceil(containerWidth / textWidth) + 2;

  line.innerHTML = '';
  for (let i = 0; i < neededCopies; i++) {
    const clone = textSpan.cloneNode(true);
    line.appendChild(clone);
  }

  const totalWidth = neededCopies * textWidth;
  line.style.width = totalWidth + 'px';

  gsap.set(line, { x: -textWidth });

  gsap.to(line, {
    x: 0,
    duration: 8,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize(x => {
        const val = parseFloat(x);
        return val >= 0 ? -textWidth : val;
      })
    }
  });
  
  //checkOverlap(line, bgBox);

}

function checkOverlap(text, bgBox) {
  const textRect = text.getBoundingClientRect();
  const bgRect = bgBox.getBoundingClientRect();

  const isOverlapping = !(
    textRect.right < bgRect.left ||
    textRect.left > bgRect.right ||
    textRect.bottom < bgRect.top ||
    textRect.top > bgRect.bottom
  );

  if (isOverlapping) {
    text.classList.add('overlay');
  } else {
    text.classList.remove('overlay');
  }

  requestAnimationFrame(checkOverlap); // συνεχής έλεγχος
}

function animatedServices() {
  const section = document.querySelector("#services");
  if (!section) return;

  const services = section.querySelectorAll(".service-item");
  if (!services.length) return;

  const imageWrapper = section.querySelector(".first-service .service-item-img-wrapper");
  const imageWrapperImg = section.querySelector(".first-service .service-item-img-wrapper img");
  //const marquee1 = section.querySelector("#columbus-marquee1");
  const marquee2 = section.querySelector("#columbus-marquee2");
  const titles = section.querySelectorAll(".titles-wrapper .service-title");
  const scrollTxt = section.querySelector(".scroll-txt");
  const indicator = section.querySelector(".service-progress-bar .progress");
  const staticBtn = section.querySelector(".main-plus-button .plus-button-link");

  const firstService = section.querySelector(".first-service");
  const firstDesc = firstService.querySelector(".service-desc");

  const otherServices = Array.from(services).slice(1);

  // Helper για active class
  function setActive(service) {
    services.forEach(s => s.classList.remove("active"));
    if (service) service.classList.add("active");
  }

  // Αρχικό active
  setActive(firstService);

  // Total height για pin
  let totalHeight = 0;
  services.forEach(service => totalHeight += service.offsetHeight);
  totalHeight += imageWrapper.offsetHeight * 10;

  // Reset indicator
  gsap.set(indicator, { x: 0, width: 0, transformOrigin: "left center" });

  // Image wrapper setup
  const computedStyles = window.getComputedStyle(imageWrapper);
  gsap.set(imageWrapper, {
    width: parseFloat(computedStyles.width),
    height: parseFloat(computedStyles.height),
    borderRadius: parseFloat(computedStyles.borderRadius)
  });

  // Titles setup
  gsap.set(titles, { yPercent: 100 });
  if (titles.length) gsap.set(titles[0], { yPercent: 0 });

  // First slide elements opacity
  gsap.set([titles[0], firstDesc, scrollTxt, staticBtn], { opacity: 0 });

  // Other services initial setup
  otherServices.forEach(service => {
    const img = service.querySelector(".service-item-img-wrapper");
    const desc = service.querySelector(".service-desc");
    const title = section.querySelector(`.service-title[data-index='${service.dataset.serviceIndex}']`);
    gsap.set(img, { yPercent: 100, autoAlpha: 0 });
    gsap.set(desc, { opacity: 0 });
    if (title) gsap.set(title, { yPercent: 100 });
  });

  // Main timeline
  const tlMain = gsap.timeline({
    scrollTrigger: {
      id: "services-timeline",
      trigger: section,
      start: "top top",
      end: "+=" + totalHeight,
      scrub: true,
      pin: true,
      anticipatePin: 1,
      scroller: document.documentElement,
    }
  });

  // First image animation
  tlMain.to(imageWrapper, {
    width: "100%",
    height: "100%",
    borderRadius: 0,
    ease: "none"
  }).to(imageWrapperImg, {
    marginTop: 0,
  }, "-=.35");

  const imageWrapperEndTime = tlMain.duration();

  // Marquee fade out
  tlMain.to(marquee2, { opacity: 0, duration: 0.3, ease: "power1.out" }, "-=0.2");

  // Scroll text display
  tlMain.to(scrollTxt, { opacity: 0.7, duration: 0.3, ease: "none" });

  // Display first slide elements (title + desc + button)
  tlMain.to(
    [titles[0], firstDesc, staticBtn], 
    { 
      opacity: 1, 
      duration: 0.3, 
      ease: "none",
      onComplete: () => {
        setActive(firstService);
        const firstLink = firstService.getAttribute("data-link");
        if (staticBtn && firstLink) staticBtn.setAttribute("href", firstLink);
      }
    }
  );

  // Animate other services
  otherServices.forEach((service, index) => {
    const currentImg = service.querySelector(".service-item-img-wrapper");
    const currentDesc = service.querySelector(".service-desc");
    const currentTitle = section.querySelector(`.service-title[data-index='${index + 1}']`);
    const previousService = index === 0 ? firstService : otherServices[index - 1];
    const previousImg = previousService.querySelector(".service-item-img-wrapper");
    const previousDesc = previousService.querySelector(".service-desc");
    const previousTitle = section.querySelector(`.service-title[data-index='${index}']`);
    const currentLink = service.getAttribute("data-link");
    const prevLink = previousService.getAttribute("data-link");

    // Animate images
    tlMain.to(currentImg, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "power1.inOut" });

    // Animate titles
    if (previousTitle && currentTitle) {
      tlMain.to(previousTitle, { yPercent: -100, duration: 0.6, ease: "power1.inOut" }, "<");
      tlMain.to(currentTitle, { yPercent: 0, duration: 0.6, ease: "power1.inOut" }, "<");
    }

    tlMain.to(previousImg, { yPercent: -100, autoAlpha: 0, duration: 0.6, ease: "power1.inOut" }, "<");

    // Animate description + title + button together
    tlMain.to(
      [previousDesc, previousTitle, currentDesc, currentTitle, staticBtn], 
      {
        opacity: 1,
        duration: 0.3,
        ease: "power1.inOut",
        onStart: () => {
          setActive(service);
          if (staticBtn && currentLink) staticBtn.setAttribute("href", currentLink);
        },
        onReverseComplete: () => {
          setActive(previousService);
          if (staticBtn && prevLink) staticBtn.setAttribute("href", prevLink);
        }
      }
    );

    // Fade out previousDesc + previousTitle
    tlMain.to([previousDesc, previousTitle], { opacity: 0, duration: 0.3, ease: "power1.out" }, "<");
  });

  // Fill progress bar
  tlMain.to(indicator, {
    width: "100%",
    ease: "none",
    duration: tlMain.duration() - imageWrapperEndTime
  }, imageWrapperEndTime);
}
})();


