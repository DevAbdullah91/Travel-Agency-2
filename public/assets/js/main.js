(function () {
'use strict';

// GSAP Config
gsap.config({
  nullTargetWarn: false,
});

// Register GSAP - ScrollTrigger
gsap.registerPlugin(ScrollTrigger, SplitText, ScrollToPlugin);
window.animateSplitTextOnScroll = animateSplitTextOnScroll;

// Functions Triggered after DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
	const lenis = initialiseLenisScroll();

	const ua = navigator.userAgent;
	
	const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(ua);
	
	if (isSafari) {
		document.documentElement.classList.add("safari");
		// ScrollTrigger.normalizeScroll(true);
	}
	
	headerMenuAnimation();
	submenuItems();
	wrapWpformsButton();
	replaceUploaderSVG();
	animateSplitTextOnScroll();
	replaceWithArrowSubmit('#newsletter-form .wpforms-submit');
	// const lenis = initialiseLenisScroll();
	// Run when DOM ready
	createTableContentsItems();
	//tableOfContentPin();
	newsFilters();
	//verticalSwiper();
	initServicesAccordion();
	
	setTimeout(() => { animatedMap();}, 1000);

	document.querySelectorAll(".dropdown").forEach(dd => {
		initGsapDropdown(`.${dd.classList[0]}`);
	});

	if(window.innerWidth > 992) { }
	if(window.innerWidth < 992) { 
	}	
	
	// subMenus();
	// modalMenu();
	// modalSearch();
	// setRealVH();
	megaMenu();
	
	divReveal(); 
	verticalSwiper();
	
});

// Functions Triggered when DOM Loading
window.addEventListener('load', () => {
	imgsAttributes();
	
	if(window.innerWidth > 992) { }
	if(window.innerWidth < 992) { }

	setTimeout(() => {
		
		ScrollTrigger.refresh();
	  }, 200);
});

// Functions Triggered on window resize
window.addEventListener('resize', () => {
	// setRealVH();
	// ScrollTrigger.refresh();

	if (window.innerWidth > 992) { }
	// if (window.innerWidth < 992) {
	// 	ScrollTrigger.getAll().forEach(trigger => trigger.kill());
	// }
});

//Fix the vh property in mobile devices (Removing the mobile bar height)
// function setRealVH() {
  // let vh = window.innerHeight * 0.01;
  // document.documentElement.style.setProperty('--vh', `${vh}px`);
// }

function imgsAttributes(){
	const images = document.querySelectorAll("img");
	
	if(!images) return;
	
	images.forEach(function (img) {
		var thisHeight = img.clientHeight;
		var thisWidth = img.clientWidth;
	
		img.setAttribute("width", Math.round(thisWidth));
		img.setAttribute("height", Math.round(thisHeight));
	});
}

function modalSearch () {
	const searchModal = document.getElementById('searchOverlay');
	if(!searchModal) return;
	let isOpen = false;
	const bodyMain = document.querySelector("body");
	const searchButton = document.getElementById('search-icon');
	const tlSearch = gsap.timeline();
	tlSearch.pause();
	tlSearch
		.to(searchModal, 0.5, {
			maxHeight: "100%",
			opacity: "1",
			visibility: "visible",
		});
		
	searchButton.addEventListener("click", () => {
	  isOpen = !isOpen;
	  if(isOpen === true) {
		  bodyMain.classList.add("overflow-hidden")
		  searchButton.classList.add("opened");
		  tlSearch.restart();
	  } else {
		  bodyMain.classList.remove("overflow-hidden")
		  searchButton.classList.remove("opened");
		  tlSearch.reverse();
	  }
	});
}

function animateFrom(elem, direction) {
  direction = direction || 1;

  let x = 0,
	  y = direction * 100,
	  rotation = 0,
	  scale = 1;

  if (elem.classList.contains("reveal-left")) {
	x = -100; y = 0;

  } else if (elem.classList.contains("reveal-right")) {
	x = 100; y = 0;

  } else if (elem.classList.contains("reveal-top")) {
	y = -100;
	
  } else if (elem.classList.contains("reveal-bottom")) {
	  y = 100;
	  
  } else if (elem.classList.contains("reveal-opacity")) {
	  elem.style.opacity = 0;
	  gsap.to(elem, { opacity: 1, duration: 1.3, ease: "expo" });
		
  } else if (elem.classList.contains("reveal-blur")) {
	elem.style.filter = "blur(10px)";
	gsap.to(elem, { filter: "blur(0px)", duration: 1.3, ease: "expo" });

  } else if (elem.classList.contains("reveal-diagonal")) {
	x = 100; y = 100;
  }

  gsap.fromTo(elem,
	{ x, y, autoAlpha: 0, rotation, scale },
	{
	  duration: 1.3,
	  x: 0,
	  y: 0,
	  rotation: 0,
	  scale: 1,
	  autoAlpha: 1,
	  ease: "expo",
	  overwrite: "auto"
	}
  );
}

function hide(elem) {
  gsap.set(elem, {
	autoAlpha: 0,
  	duration: 1.3,
  });
}

function divReveal(){	
	gsap.utils.toArray(".reveal").forEach(function(elem) {
		if(!elem) return; // safeguard
		hide(elem); // Απόκρυψη αρχικά

		ScrollTrigger.create({
			trigger: elem,
			onEnter: function() {
				animateFrom(elem);
			},
			// Mobile fallback
			start: "top 90%", // πιο γρήγορο trigger για μικρές οθόνες
			once: true, // τρέχει μόνο μία φορά
		});
	});
}


function megaMenu() {
	const megaMenu = document.querySelector("#mega-menu");
	if (!megaMenu) return;

	const body =  document.querySelector("body");
	const toggleMenu = document.querySelector("#menu-toggle");
	if (toggleMenu) {
	toggleMenu.addEventListener("click", () => {
	  const isActive = toggleMenu.classList.toggle("active");
	  megaMenu.classList.toggle("active");
	  if (isActive) {
	  	lenis.stop();
	  } else {
		lenis.start();
	  }
	});
	}
}

function wrapWpformsButton($btn) {
	const btn = document.querySelector('.wpforms-submit:not(#newsletter-form .wpforms-submit)');

	if (btn) {
		const wrapper = document.createElement('div');
		wrapper.classList.add('button-wrapper');

		// Insert wrapper before the button, then move button inside it
		btn.parentNode.insertBefore(wrapper, btn);
		wrapper.appendChild(btn);

		// Create SVG node
		const svgMarkup = `
			<svg class="" width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
				<circle opacity="0.8" cx="23.2569" cy="23.4587" r="23.2594" fill=""></circle>
				<mask id="mask0_589_860" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-1" y="0" width="48" height="47">
					<circle cx="23.2569" cy="23.4587" r="23.2594" fill="#fff"></circle>
				</mask>
				<g mask="url(#mask0_589_860)">
					<path d="M12.0702 33.1173C12.0754 32.9698 12.1398 32.8323 12.2475 32.7331L31.9692 13.7866L24.3096 13.6331C24.1576 13.6322 24.0112 13.5698 23.9055 13.4597C23.7997 13.3496 23.7432 13.2009 23.7485 13.049C23.7613 12.7386 24.0218 12.4949 24.3322 12.5055L33.267 12.6846C33.3288 12.6748 33.3927 12.6761 33.4542 12.6884L33.9166 12.6976L33.9073 13.1623C33.9171 13.2242 33.9159 13.2859 33.9036 13.3473L33.7245 22.2821C33.7226 22.4847 33.6131 22.672 33.4349 22.772C33.2566 22.8698 33.0408 22.8654 32.8667 22.7606C32.6926 22.6536 32.5906 22.462 32.5969 22.2595L32.7505 14.5998L13.0288 33.5463C12.8625 33.7104 12.6148 33.7539 12.403 33.6593C12.189 33.5647 12.0567 33.3505 12.0702 33.1173Z" fill="#262262"></path>
					<path d="M-16.3581 59.8224C-16.353 59.6748 -16.2885 59.5373 -16.1808 59.4382L3.54089 40.4917L-4.11874 40.3381C-4.27074 40.3373 -4.41711 40.2749 -4.52286 40.1648C-4.62861 40.0547 -4.68511 39.906 -4.67986 39.7541C-4.66703 39.4437 -4.40657 39.1999 -4.09613 39.2106L4.83863 39.3897C4.90051 39.3799 4.96438 39.3812 5.02583 39.3934L5.48831 39.4027L5.47899 39.8674C5.48877 39.9293 5.48753 39.9909 5.47529 40.0524L5.29616 48.9871C5.2943 49.1898 5.1848 49.3771 5.00654 49.4771C4.82832 49.5748 4.61249 49.5705 4.43834 49.4657C4.26423 49.3586 4.16232 49.1671 4.16858 48.9645L4.32214 41.3049L-15.3995 60.2514C-15.5659 60.4155 -15.8135 60.459 -16.0253 60.3644C-16.2393 60.2698 -16.3716 60.0556 -16.3581 59.8224Z" fill="#262262"></path>
				</g>
			</svg>
		`;

		const temp = document.createElement('div');
		temp.innerHTML = svgMarkup.trim();
		const svgElement = temp.firstChild;

		wrapper.appendChild(svgElement);
		
		const button = document.querySelector('.button-wrapper button');
		const svgPaths = document.querySelectorAll('.button-wrapper svg g path');
		
		button.addEventListener('mouseenter', () => {
		  svgPaths.forEach(path => {
			path.classList.remove('reverse'); 
			path.classList.add('forward');    
		  });
		});
		
		button.addEventListener('mouseleave', () => {
		  svgPaths.forEach(path => {
			path.classList.remove('forward'); 
			path.classList.add('reverse');    
		  });
		});

	}
}

function replaceWithArrowSubmit(selector) {
	const btn = document.querySelector(selector);

	if (btn) {
		btn.innerHTML = '';

		btn.innerHTML = `
			<svg xmlns="http://www.w3.org/2000/svg" width="12" height="21" viewBox="0 0 12 21" fill="none">
			  <path d="M0.75 19.75L10.25 10.25L0.75 0.75" stroke="#262262" stroke-width="1.5" stroke-linecap="round"/>
			</svg>
		`;
		btn.classList.add('arrow-submit');
	}
}

function replaceUploaderSVG() {
	const dzMessage = document.querySelector('.wpforms-uploader .dz-message');
		if (!dzMessage) return;
		
			const newSVG = `
				<svg xmlns="http://www.w3.org/2000/svg" width="28" height="38" viewBox="0 0 28 38" fill="none">
					<path d="M14 0L13.441 0.528779L7.21875 6.68185C6.90885 6.9883 6.90885 7.48102 7.21875 7.78748C7.52865 8.09393 8.02691 8.09393 8.33681 7.78748L13.2222 2.95636V24.1556C13.2192 24.432 13.365 24.6904 13.6081 24.8316C13.8511 24.9698 14.1489 24.9698 14.3919 24.8316C14.635 24.6904 14.7808 24.432 14.7778 24.1556V2.95636L19.6632 7.78748C19.9731 8.09393 20.4714 8.09393 20.7812 7.78748C21.0911 7.48102 21.0911 6.9883 20.7812 6.68185L14.559 0.528779L14 0ZM0 11.8495V38H28V11.8495H20.2222C19.9427 11.8465 19.6814 11.9907 19.5386 12.231C19.3989 12.4714 19.3989 12.7658 19.5386 13.0062C19.6814 13.2465 19.9427 13.3907 20.2222 13.3877H26.4444V36.4617H1.55556V13.3877H7.77778C8.05729 13.3907 8.31858 13.2465 8.46137 13.0062C8.60113 12.7658 8.60113 12.4714 8.46137 12.231C8.31858 11.9907 8.05729 11.8465 7.77778 11.8495H0Z" fill="#262262"/>
				</svg>
			`;
		
	// Replace the existing SVG
	const existingSVG = dzMessage.querySelector('svg');
		if (existingSVG) {
			existingSVG.outerHTML = newSVG;
		} else {
			dzMessage.insertAdjacentHTML('afterbegin', newSVG);
		}

}

function animateSplitTextOnScroll() {
  const targets = document.querySelectorAll('.split-text');

  targets.forEach(el => {
	const split = new SplitText(el, {
	  type: "lines, words",
	  linesClass: "split-line"
	});

	gsap.from(split.words, {
	  y: 50,
	  opacity: 0,
	  duration: 1.2,
	  stagger: 0.05,
	  ease: "power4.out",
	  scrollTrigger: {
		trigger: el,
		start: "top 80%",
		end: "bottom 20%",
		scrub: true,
		//scroller: document.documentElement,
	  }
	});
  });
}

function createTableContentsItems() {
	const tableContents = document.querySelector("#table-of-contents");
	if (!tableContents) return;

	const content = document.querySelector("#job-content");
	if (!content) return;

	const tableContentsList = tableContents.querySelector("#toc-list");
	const tableContentsTitles = content.querySelectorAll("h2");

	if (tableContentsTitles.length === 0) {
		tableContents.classList.add("d-none");
		return;
	}

	tableContentsTitles.forEach((title, index) => {
		title.setAttribute("id", "title-" + (index + 1));

		let titleContent = title.textContent.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "");
		let li = document.createElement("li");
		let a = document.createElement("a");
		let span = document.createElement("span");

		a.setAttribute("href", "#title-" + (index + 1));
		a.setAttribute("title", index === 0 ? "Overview" : titleContent);
		a.textContent = index === 0 ? "Overview" : titleContent;

		span.classList.add("toc-icon", "me-2", "position-absolute", "start-0");
		span.style.display = "inline-flex";
		

		span.innerHTML = `
			<svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 47 47" fill="none">
				<circle opacity="0.6" cx="23.2594" cy="23.2594" r="23.2594" fill="#EAE4DA"/>
				<mask id="mask0_856_846" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="47" height="47">
					<circle cx="23.2594" cy="23.2594" r="23.2594" fill="#27AAE1"/>
				</mask>
				<g mask="url(#mask0_856_846)">
					<path d="M12.0725 32.9181C12.0776 32.7705 12.1421 32.633 12.2498 32.5339L31.9715 13.5874L24.3119 13.4338C24.1599 13.433 24.0135 13.3706 23.9078 13.2605C23.802 13.1504 23.7455 13.0017 23.7508 12.8498C23.7636 12.5394 24.024 12.2956 24.3345 12.3063L33.2692 12.4854C33.3311 12.4756 33.395 12.4769 33.4564 12.4891L33.9189 12.4984L33.9096 12.9631C33.9194 13.025 33.9182 13.0866 33.9059 13.1481L33.7268 22.0829C33.7249 22.2855 33.6154 22.4728 33.4372 22.5728C33.2589 22.6705 33.0431 22.6662 32.869 22.5614C32.6948 22.4543 32.5929 22.2628 32.5992 22.0602L32.7528 14.4006L13.0311 33.3471C12.8648 33.5112 12.6171 33.5547 12.4053 33.4601C12.1913 33.3655 12.059 33.1513 12.0725 32.9181Z" fill="#27AAE1"/>
					<path d="M-16.3552 59.6231C-16.3501 59.4756 -16.2856 59.3381 -16.1779 59.2389L3.54377 40.2925L-4.11586 40.1389C-4.26786 40.1381 -4.41422 40.0757 -4.51997 39.9656C-4.62572 39.8555 -4.68223 39.7068 -4.67698 39.5548C-4.66414 39.2444 -4.40369 39.0007 -4.09325 39.0113L4.84151 39.1905C4.9034 39.1807 4.96726 39.182 5.02871 39.1942L5.49119 39.2035L5.48188 39.6682C5.49165 39.7301 5.49042 39.7917 5.47817 39.8532L5.29905 48.7879C5.29719 48.9906 5.18768 49.1779 5.00942 49.2778C4.8312 49.3756 4.61538 49.3713 4.44122 49.2665C4.26711 49.1594 4.1652 48.9679 4.17146 48.7653L4.32502 41.1057L-15.3966 60.0521C-15.563 60.2163 -15.8106 60.2598 -16.0224 60.1652C-16.2364 60.0706 -16.3687 59.8564 -16.3552 59.6231Z" fill="#27AAE1"/>
				</g>
				<circle cx="23" cy="23" r="22.5" stroke="#27AAE1"/>
			</svg>
		`;

		li.appendChild(a);
		li.prepend(span);
		
		tableContentsList.appendChild(li);

		let ignoreScroll = false;
		
		a.addEventListener("click", function (e) {
			ignoreScroll = true; // ignore scroll updates for a short delay
		
			tableContentsList.querySelectorAll("a").forEach(link => {
				link.classList.remove("active");
				
				
			});
		
			this.classList.add("active");
			
			
		
			setTimeout(() => { ignoreScroll = false; }, 10); // allow scroll updates after 200ms
		});

	});

	const OFFSET = 100;
	const updateActiveOnScroll = () => {
		let currentId = null;

		tableContentsTitles.forEach(title => {
			const top = title.getBoundingClientRect().top;
			if (top - OFFSET <= 0) currentId = title.id;
		});

		if (!currentId && tableContentsTitles.length) currentId = tableContentsTitles[0].id;

		if (currentId) {
			tableContentsList.querySelectorAll("a").forEach(link => {
				const isActive = link.getAttribute("href") === "#" + currentId;
				link.classList.toggle("active", isActive);
				
				
			});
		}
	};

	const throttle = (fn, wait) => {
		let last = 0, timer = null;
		return (...args) => {
			const now = Date.now();
			const remaining = wait - (now - last);
			if (remaining <= 0) {
				last = now;
				fn.apply(null, args);
			} else if (!timer) {
				timer = setTimeout(() => { last = Date.now(); timer = null; fn.apply(null, args); }, remaining);
			}
		};
	};

	window.addEventListener("scroll", throttle(updateActiveOnScroll, 50), { passive: true });
	window.addEventListener("resize", throttle(updateActiveOnScroll, 100));
	updateActiveOnScroll();
}

// Jobs Filtering
function initGsapDropdown(dropdownSelector) {
	const dropdown = document.querySelector(dropdownSelector);
	if (!dropdown) return;

	const button = dropdown.querySelector("button");
	const menu = dropdown.querySelector(".job-dropdown-menu");
	const items = menu.querySelectorAll("li");
	const svgPath = button.querySelector("svg"); // arrow path
	let isOpen = false;

	// Make sure menu is hidden initially
	gsap.set(menu, { height: 0, opacity: 0, overflow: "hidden" });

	const openMenu = () => {
		dropdown.classList.add("open");

		gsap.to(menu, {
			duration: 0.4,
			height: menu.scrollHeight, // full height
			opacity: 1,
			ease: "power2.out",
			onComplete: () => gsap.set(menu, { height: "auto" }) // reset to auto after animation
		});

		// Animate items with stagger
		gsap.fromTo(items,
			{ y: -10, opacity: 0 },
			{ y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: "power2.out" }
		);

		// Rotate arrow
		gsap.to(svgPath, { duration: 0.3, rotation: -180, transformOrigin: "50% 50%", ease: "power2.out" });
	};

	const closeMenu = () => {
		// Animate items first
		gsap.to(items, { y: -10, opacity: 0, duration: 0.2, stagger: 0.03, ease: "power2.in" });

		// Animate menu height
		gsap.to(menu, {
			duration: 0.3,
			height: 0,
			opacity: 0,
			ease: "power2.in",
			onComplete: () => dropdown.classList.remove("open")
		});

		// Rotate arrow back
		gsap.to(svgPath, { duration: 0.3, rotation: 0, transformOrigin: "50% 50%", ease: "power2.in" });
	};

	button.addEventListener("click", e => {
		e.preventDefault();
		isOpen = !isOpen;
		isOpen ? openMenu() : closeMenu();
	});

	document.addEventListener("click", e => {
		if (!dropdown.contains(e.target) && isOpen) {
			isOpen = false;
			closeMenu();
		}
	});
}

function newsFilters(){
	const toggle = document.getElementById('filterToggle');
	if (!toggle) return;
	const dropdown = document.getElementById('filterDropdown');

	toggle.addEventListener('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
	
		dropdown.classList.toggle('is-open');
		toggle.classList.toggle('is-open');
	});
	
	document.addEventListener('click', function () {
		dropdown.classList.remove('is-open');
		toggle.classList.remove('is-open');
	});
}

// On Marias PC (laptop) for some reason decreases the height of the slide and breaks the rest animations of the page
function verticalSwiper() {
  const swiperEl = document.querySelector('.our-service-values-swiper');
  if (!swiperEl) return;

  const perView = parseInt(swiperEl.getAttribute("data-slides")) || 1;

  const swiper = new Swiper(swiperEl, {
	direction: 'vertical',
	slidesPerView: perView,
	grabCursor: true,
	spaceBetween: 0,
	mousewheel: false,
	resizeObserver: false,
	navigation: {
	  nextEl: ".vertical-swiper-buttons .swiper-button-next",
	  prevEl: ".vertical-swiper-buttons .swiper-button-prev",
	},
	breakpoints: {
		0: {
			direction: 'horizontal',
			slidesPerView: 1,
		},
		767: {
			direction: 'horizontal',
			slidesPerView: 2,
		},
		992: {
			direction: 'vertical',
			slidesPerView: perView,
		},
		1300: {
			direction: 'vertical',
			slidesPerView: perView,
		},
	},
	on: {
		init(sw) {
			equalHeights(".our-service-values-swiper .swiper-slide .service-content p");
			updateVerticalHeights(sw);
		},
		resize(sw) {
			// document
			// .querySelectorAll(".our-service-values-swiper .swiper-slide .service-content p")
			// .forEach(el => el.style.height = "");
			
			equalHeights(".our-service-values-swiper .swiper-slide .service-content");
			updateVerticalHeights(sw);
		},
	},
  });

  return swiper;
}

function updateVerticalHeights(swiper) {
  const swiperEl = swiper.el;
  const wrapper = swiperEl.querySelector('.swiper-wrapper');
  const slides = Array.from(swiperEl.querySelectorAll('.swiper-slide'));

  if (!wrapper || !slides.length) return;

  if (swiper.params.direction === 'vertical') {
	const perView = getActiveSlidesPerView(swiper, slides.length);

	// Find tallest slide (important when content differs)
	const maxSlideH = Math.max(...slides.map(s => s.getBoundingClientRect().height));

	// If you ever use spaceBetween, include it:
	const spaceBetween = Number(swiper.params.spaceBetween) || 0;

	const totalH = (maxSlideH * perView) + (spaceBetween * (perView - 1));

	swiperEl.style.height = `${totalH}px`;
	wrapper.style.height = `${totalH}px`;
  } else {
	swiperEl.style.height = '';
	wrapper.style.height = '';
  }

  swiper.update();
}

function getActiveSlidesPerView(swiper, slidesLength) {
  const bps = swiper?.params?.breakpoints || {};
  const w = swiper.width || swiper.el.clientWidth || window.innerWidth;

  // Find the highest breakpoint <= current width
  const activeBp = Object.keys(bps)
	.map(n => parseInt(n, 10))
	.filter(Number.isFinite)
	.sort((a, b) => a - b)
	.reduce((acc, bp) => (w >= bp ? bp : acc), null);

  // Read slidesPerView from active breakpoint, else fallback to base param
  const spv = (activeBp !== null && bps[activeBp]?.slidesPerView != null)
	? bps[activeBp].slidesPerView
	: swiper.params.slidesPerView;

  // Normalize
  if (spv === "auto") return Math.min(1, slidesLength); // or slidesLength if you prefer
  const n = Number(spv);
  if (!Number.isFinite(n) || n <= 0) return 1;

  return Math.min(Math.ceil(n), slidesLength);
}

function equalHeights(elem) {
	const elements = document.querySelectorAll(elem);
	  
	if(!elements) return;
	
	let elemHeight = 0;
	
	elements.forEach(function(elem) {
		let height = elem.offsetHeight;
		
		if (height > elemHeight) {
			elemHeight = height;
		}
	});
	
	elements.forEach(function(elem) {
		(elem).style.height = elemHeight + "px";
	});
}

function initServicesAccordion() {
  const accordions = document.querySelectorAll('.service-accordion');
  if (!accordions.length) return;

  accordions[0].classList.add('is-active');
  accordions.forEach(accordion => {
	accordion.addEventListener('click', function () {

	  if (this.classList.contains('is-active')) return;

	  accordions.forEach(item => {
		item.classList.remove('is-active');
	  });

	  this.classList.add('is-active');
// 
	  // this.scrollIntoView({
		// behavior: 'smooth',
		// block: 'start'
	  // });
	});
  });
}

function headerMenuAnimation() {
  const menuLinks = document.querySelectorAll('#menu-main-menu li a');

  menuLinks.forEach(link => {
	const text = link.textContent;
	
	// Δημιουργούμε το hover span μόνο με JS
	const hoverSpan = document.createElement('span');
	hoverSpan.className = 'text-hover';
	hoverSpan.textContent = text;

	const defaultSpan = document.createElement('span');
	defaultSpan.className = 'text-default';
	defaultSpan.textContent = text;

	link.textContent = ''; // καθαρίζουμε το κείμενο
	link.appendChild(defaultSpan);
	link.appendChild(hoverSpan);

	// Hover effect
	link.addEventListener('mouseenter', () => {
	  defaultSpan.style.transform = 'translateY(-100%)';
	  hoverSpan.style.transform = 'translateY(-100%)';
	});

	link.addEventListener('mouseleave', () => {
	  defaultSpan.style.transform = 'translateY(0)';
	  hoverSpan.style.transform = 'translateY(0)';
	});
  });
}

// function submenuItems() {
	// const parentItems = document.querySelectorAll("#menu-main-menu li.menu-item-has-children");
	// 
	// if(parentItems.length === 0) return;
	// 
	// let menu = document.querySelector("#mega-menu");
	// 
	// parentItems.forEach((item) => {
	// 	let isOpen = false;
	// 	let submenuLi = item.querySelectorAll("ul.sub-menu li");
	// 	let submenuBTN = item.querySelector("span.menu-item-has-children-content-wrapper");
	// 	
	// 	const subTL = gsap.timeline();
	// 	subTL.pause();
	// 	subTL
	// 		.from(submenuLi, 0.5, {
	// 			y: 10,
	// 			opacity: "0",
	// 			stagger: .25,
	// 		});
	// 	
	// 	submenuBTN.addEventListener("click", () => {
	// 	  isOpen = !isOpen;
	// 	  if(isOpen === true) {
	// 		  submenuBTN.classList.add("active");
	// 		  subTL.restart();
	// 	  } else {
	// 		  submenuBTN.classList.remove("active");
	// 		  subTL.reverse();
	// 	  }
	// 	});
	// 	
	// 	menu.addEventListener("click", () => {
	// 	  isOpen = false;
	// 	  submenuBTN.classList.remove("active");
	// 	  subTL.reverse();
	// 	});
	// });
// }

function submenuItems() {
  const parentItems = document.querySelectorAll("#menu-main-menu li.menu-item-has-children");
  if (!parentItems.length) return;

  const menuToggle = document.querySelector("#menu-toggle"); // αν υπάρχει hamburger

  const closeItem = (item) => {
	item.classList.remove("is-open");
	const btn = item.querySelector("span.menu-item-has-children-content-wrapper");
	if (btn) btn.classList.remove("active");
	if (item._subTL) item._subTL.reverse();
  };

  const closeAll = () => parentItems.forEach(closeItem);

  parentItems.forEach((item) => {
	const submenuLi = item.querySelectorAll("ul.sub-menu li");
	const submenuBTN = item.querySelector("span.menu-item-has-children-content-wrapper");
	if (!submenuBTN) return;

	const subTL = gsap.timeline({ paused: true });
	subTL.from(submenuLi, {
	  duration: 0.5,
	  y: 10,
	  opacity: 0,
	  stagger: 0.08,
	});

	item._subTL = subTL;

	submenuBTN.addEventListener("click", (e) => {
	  e.stopPropagation(); // δεν κλείνει το submenu
	  const isOpen = item.classList.toggle("is-open");

	  // κλείνει όλα τα υπόλοιπα submenu
	  parentItems.forEach((other) => {
		if (other !== item) closeItem(other);
	  });

	  submenuBTN.classList.toggle("active", isOpen);
	  isOpen ? subTL.restart() : subTL.reverse();
	});
  });

  // Κλείνει το submenu όταν κάνεις click **έξω από το ενεργό menu item**
  document.addEventListener("click", (e) => {
	parentItems.forEach((item) => {
	  if (item.classList.contains("is-open")) {
		// αν το click ΔΕΝ είναι μέσα στο ίδιο item, κλείσε το
		if (!item.contains(e.target)) {
		  closeItem(item);
		}
	  }
	});
  });

  // Κλείνει όλα τα submenu όταν κάνουμε click στο hamburger
  if (menuToggle) {
	menuToggle.addEventListener("click", (e) => {
	  e.stopPropagation();
	  closeAll();
	});
  }
}


function animatedMap() {
  const map = document.querySelector(".ruler-static-map");
  
  if(!map) return;
  
  let mapPanels = map.querySelectorAll(".ruler-map-panels .col-12");
  let mapChart = map.querySelector("#chartdiv");
  
 const tlMap = gsap.timeline();
 tlMap.pause();
 
 tlMap.from(mapPanels, .25, {
   opacity: 0,
   y: 10,
   stagger: .15,
 }).from(mapChart, .5, {
	opacity: 0,
	scale: 0,
  });
 
 ScrollTrigger.create({
   trigger: map,
   start: "top 60%",
   onEnter: () => {
	 tlMap.play();
   },
   //markers: true,
 });
}

jQuery(function ($) {
  if (window.location.search.length) {
	const target = document.querySelector('#travel-packages-filters');

	if (target) {
	  setTimeout(() => {
		lenis.scrollTo(target, {
		  offset: 100,
		  duration: 1.2,
		});
	  }, 100);
	}
  }
});
})();