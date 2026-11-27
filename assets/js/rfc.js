(function(){
	'use strict';

	function getCookie(name){
		var parts = document.cookie ? document.cookie.split(';') : [];

		for (var i = 0; i < parts.length; i++) {
			var c = parts[i].trim();

			if (c.indexOf(name + '=') === 0) {
				return c.substring((name + '=').length);
			}
		}

		return null;
	}

	function decodeB64(str){
		try {
			return decodeURIComponent(escape(atob(str)));
		} catch(e) {
			try {
				return atob(str);
			} catch(e2) {
				return null;
			}
		}
	}

	function readPrefs(){
		try {
			var raw = getCookie('rfc_prefs');

			if (!raw) {
				return null;
			}

			try {
				raw = decodeURIComponent(raw);
			} catch(e){}

			if (raw.indexOf('b64.') === 0) {
				var dec = decodeB64(raw.slice(4));

				if (!dec) {
					return null;
				}

				return JSON.parse(dec);
			}

			return JSON.parse(raw);
		} catch(e) {
			return null;
		}
	}

	function durationToDays(code){
		switch(code){
			case '1d':
				return 1;

			case '1w':
				return 7;

			case '1m':
				return 30;

			case '6m':
				return 182;

			case '1y':
				return 365;

			case 'inf':
				return 3650;
		}

		return 182;
	}

	function encodeB64(str){
		try {
			return btoa(unescape(encodeURIComponent(str)));
		} catch(e) {
			return btoa(str);
		}
	}

	function setCookie(name, valObj, code){
		var days = durationToDays(code || '6m');
		var d = new Date();

		d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));

		var attrs = ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';

		if (location.protocol === 'https:') {
			attrs += ';Secure';
		}

		var payload = 'b64.' + encodeB64(JSON.stringify(valObj));

		document.cookie = name + '=' + payload + attrs;
	}

	function qs(sel, ctx){
		return (ctx || document).querySelector(sel);
	}

	function qsa(sel, ctx){
		return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
	}

	function updateGCM(map, source, pushEvent){
		window.dataLayer = window.dataLayer || [];

		var consentUpdate = {
			ad_storage: map.marketing ? 'granted' : 'denied',
			ad_user_data: map.marketing ? 'granted' : 'denied',
			ad_personalization: map.marketing ? 'granted' : 'denied',
			analytics_storage: map.analytics ? 'granted' : 'denied',
			functionality_storage: 'granted',
			security_storage: 'granted'
		};

		if (typeof gtag === 'function') {
			gtag('consent', 'update', consentUpdate);
		} else {
			window.dataLayer.push(['consent', 'update', consentUpdate]);
		}

		if (pushEvent) {
			var eventPayload = {
				event: 'rfc_consent_update',
				rfc_consent_source: source || 'user_action',
				rfc_analytics_storage: consentUpdate.analytics_storage,
				rfc_ad_storage: consentUpdate.ad_storage,
				rfc_ad_user_data: consentUpdate.ad_user_data,
				rfc_ad_personalization: consentUpdate.ad_personalization
			};
		
			var eventKey = [
				eventPayload.event,
				eventPayload.rfc_consent_source,
				eventPayload.rfc_analytics_storage,
				eventPayload.rfc_ad_storage,
				eventPayload.rfc_ad_user_data,
				eventPayload.rfc_ad_personalization
			].join('|');
		
			window.__rfcLastConsentEventKey = window.__rfcLastConsentEventKey || '';
		
			if (window.__rfcLastConsentEventKey !== eventKey) {
				window.__rfcLastConsentEventKey = eventKey;
				window.dataLayer.push(eventPayload);
			}
		}
	}

	function safeAppendScript(anchor, sEl){
		var s = document.createElement('script');

		for (var i = 0; i < sEl.attributes.length; i++) {
			var a = sEl.attributes[i];

			if (a.name === 'type' && a.value === 'text/plain') {
				continue;
			}

			s.setAttribute(a.name, a.value);
		}

		if (sEl.src) {
			s.src = sEl.src;
			s.async = true;
		} else if (sEl.textContent && sEl.textContent.trim()) {
			s.text = sEl.textContent;
		}

		anchor.parentNode.insertBefore(s, anchor);
	}

	function runBlocked(categoryMap){
		qsa('script[data-rfc-blocked]').forEach(function(tag){
			var cat = tag.getAttribute('data-rfc-category') || 'functional';

			if (!categoryMap[cat]) {
				return;
			}

			var content = (tag.textContent || tag.innerText || '').trim();

			/*
			 * If the saved field contains full HTML, like:
			 * <script src="..."></script>
			 * or HTML comments before a script tag,
			 * parse it as HTML and extract real script nodes.
			 */
			if (/\<script[\s\S]*?\>/i.test(content) || /^\s*</.test(content)) {
				var div = document.createElement('div');
				div.innerHTML = content;

				div.querySelectorAll('script').forEach(function(sEl){
					safeAppendScript(tag, sEl);
				});

				div.querySelectorAll('link[rel="preconnect"],link[rel="dns-prefetch"],meta,style')
					.forEach(function(n){
						tag.parentNode.insertBefore(n.cloneNode(true), tag);
					});

				tag.remove();

				return;
			}

			/*
			 * Otherwise treat it as pure JavaScript.
			 */
			var s = document.createElement('script');
			s.type = 'text/javascript';

			if (tag.id) {
				s.id = tag.id;
			}

			if (content) {
				s.text = content;
			}

			try {
				tag.replaceWith(s);
			} catch(e) {
				tag.parentNode.replaceChild(s, tag);
			}
		});

		qsa('script[data-rfc-external]').forEach(function(tag){
			var cat = tag.getAttribute('data-rfc-category') || 'functional';

			if (!categoryMap[cat]) {
				return;
			}

			var src = tag.getAttribute('data-src');

			if (!src) {
				return;
			}

			var s = document.createElement('script');
			s.src = src;
			s.async = true;

			try {
				tag.replaceWith(s);
			} catch(e) {
				tag.parentNode.replaceChild(s, tag);
			}
		});

		qsa('[data-rfc-embed]').forEach(function(wrapper){
			var cat = wrapper.getAttribute('data-rfc-category');

			if (!categoryMap[cat]) {
				return;
			}

			loadEmbed(wrapper);
		});
	}

	function showFortuneIfEnabled(prefs, settings){
		try {
			if (!settings || !settings.fortune || !settings.fortune.enabled) {
				return;
			}

			var list = settings.fortune.messages || [];

			if (!list.length) {
				return;
			}

			var msg = list[Math.floor(Math.random() * list.length)];

			var toast = document.createElement('div');
			toast.className = 'rfc-fortune';
			toast.setAttribute('role', 'status');

			var title = document.createElement('div');
			title.className = 'rfc-fortune-title';
			title.textContent = (RFC.i18n && RFC.i18n.fortune_title) || 'Fortune Cookie';

			var body = document.createElement('div');
			body.className = 'rfc-fortune-body';
			body.textContent = msg;

			toast.appendChild(title);
			toast.appendChild(body);

			document.body.appendChild(toast);

			setTimeout(function(){
				toast.classList.add('show');
			}, 30);

			setTimeout(function(){
				toast.classList.remove('show');

				setTimeout(function(){
					toast.remove();
				}, 400);
			}, 5200);
		} catch(e){}
	}

	function openModal(){
		if (!modal) {
			return;
		}

		modal.hidden = false;
		populateFormFromPrefs();

		var card = modal.querySelector('.rfc-modal-card');

		if (card) {
			card.focus();
		}
	}

	function closeModal(){
		if (modal) {
			modal.hidden = true;
		}
	}

	function showBanner(){
		if (banner) {
			banner.hidden = false;

			if (pos === 'modal' && backdrop) {
				backdrop.hidden = false;
			}
		}
	}

	function hideBanner(){
		if (banner) {
			banner.hidden = true;

			if (pos === 'modal' && backdrop) {
				backdrop.hidden = true;
			}
		}
	}

	function showFloating(){
		if (floatBtn) {
			floatBtn.hidden = false;
		}
	}

	function shouldReload(isAcceptAll, forceReload){
		return !!(
			window.RFC &&
			RFC.settings &&
			RFC.settings.reload_on_accept &&
			(isAcceptAll || forceReload)
		);
	}

	function savePrefs(p, isAcceptAll, forceReload){
		var fd = new FormData();

		fd.append('action', 'rfc_save_consent');
		fd.append('nonce', RFC.nonce || '');
		fd.append('payload', JSON.stringify(p));

		var willReload = shouldReload(isAcceptAll, forceReload);

		var afterSave = function(){
			/*
			 * Push custom rfc_consent_update only on user action.
			 * If page will reload, we still push it here because this is a real user action.
			 * If you want ONLY the after-reload page-load event, change true to !willReload.
			 */
			updateGCM({
				analytics: !!p.categories.analytics,
				marketing: !!p.categories.marketing
			}, 'user_action', !willReload);

			setCookie('rfc_prefs', p, RFC.cookieDuration);

			runBlocked(p.categories || {});
			hideBanner();
			closeModal();
			showFortuneIfEnabled(p, RFC.settings);
			showFloating();

			if (willReload) {
				location.reload();
			}
		};

		if (!RFC.ajax) {
			afterSave();
			return;
		}

		fetch(RFC.ajax, {
			method: 'POST',
			credentials: 'same-origin',
			body: fd
		})
		.then(function(r){
			return r.json();
		})
		.then(function(){
			afterSave();
		})
		.catch(function(){
			afterSave();
		});
	}

	function rejectAll(){
		var p = {
			ts: Date.now(),
			version: (RFC.settings && RFC.settings.version) || '1.0.0',
			categories: {
				functional: true,
				analytics: false,
				marketing: false
			}
		};

		savePrefs(p, false, false);
	}

	function acceptAll(){
		var p = {
			ts: Date.now(),
			version: (RFC.settings && RFC.settings.version) || '1.0.0',
			categories: {
				functional: true,
				analytics: true,
				marketing: true
			}
		};

		savePrefs(p, true, false);
	}

	function readForm(){
		var categories = {
			functional: true
		};

		qsa('input[name^="categories["][type="checkbox"]', form).forEach(function(ch){
			var m = ch.name.match(/categories\[(.+?)\]/);

			if (m && m[1]) {
				categories[m[1]] = !!ch.checked;
			}
		});

		return {
			ts: Date.now(),
			version: (RFC.settings && RFC.settings.version) || '1.0.0',
			categories: categories
		};
	}

	function populateFormFromPrefs(){
		if (!form) {
			return;
		}

		var prefs = readPrefs();

		if (!prefs || !prefs.categories) {
			return;
		}

		qsa('input[name^="categories["][type="checkbox"]', form).forEach(function(ch){
			var m = ch.name.match(/categories\[(.+?)\]/);

			if (m && m[1]) {
				ch.checked = !!prefs.categories[m[1]];
			}
		});
	}

	function loadEmbed(wrapper){
		if (wrapper.getAttribute('data-loaded')) {
			return;
		}

		var src = wrapper.getAttribute('data-src');

		if (!src) {
			return;
		}

		var cat = wrapper.getAttribute('data-rfc-category') || 'functional';

		var iframe = document.createElement('iframe');
		iframe.src = src;
		iframe.setAttribute('data-rfc-category', cat);
		iframe.setAttribute('loading', 'lazy');
		iframe.setAttribute('frameborder', '0');
		iframe.setAttribute('allowfullscreen', '');

		Array.prototype.slice.call(wrapper.attributes).forEach(function(a){
			if (a.name.startsWith('data-attr-')) {
				iframe.setAttribute(a.name.replace('data-attr-', ''), a.value);
			}
		});

		wrapper.innerHTML = '';
		wrapper.appendChild(iframe);
		wrapper.setAttribute('data-loaded', '1');
	}

	var banner = null;
	var modal = null;
	var form = null;
	var floatBtn = null;
	var btnRejects = [];
	var btnAccepts = [];
	var backdrop = null;
	var pos = 'bottom';

	function init(){
		banner = qs('[data-rfc-banner]');
		modal = qs('[data-rfc-modal]');
		form = qs('[data-rfc-form]');
		floatBtn = qs('[data-rfc-open]');
		backdrop = qs('[data-rfc-backdrop]');
		btnAccepts = qsa('.rfc-accept-all');
		btnRejects = qsa('.rfc-reject-all');
		pos = (RFC.settings && RFC.settings.banner_position) || 'bottom';

		if (!RFC.ui || !RFC.ui.hasCustomizable) {
			qsa('.rfc-customize').forEach(function(el){
				el.style.display = 'none';
			});
		}

		window.RFCAPI = {
			open: openModal,

			get: function(){
				return readPrefs();
			},

			set: function(p){
				savePrefs(p, false, true);
			},

			enableCategoryOnce: function(cat){
				var prefs = readPrefs() || {
					categories: {
						functional: true
					}
				};

				prefs.categories[cat] = true;

				runBlocked(prefs.categories);
			}
		};

		var show = true;

		if (
			RFC.settings &&
			RFC.settings.gcm &&
			RFC.settings.gcm.region_aware === 'eu_only'
		) {
			show = !!(RFC.geo && RFC.geo.eu);
		}

		var prefs = readPrefs();

		if (prefs) {
			showFloating();
		}

		if (!show && !prefs) {
			var p = {
				ts: Date.now(),
				version: (RFC.settings && RFC.settings.version) || '1.0.0',
				categories: {
					functional: true,
					analytics: false,
					marketing: false
				}
			};

			setCookie('rfc_prefs', p, RFC.cookieDuration);

			/*
			 * No custom event here.
			 * PHP page-load bootstrap is the one responsible for before-GTM event.
			 */
			updateGCM({
				analytics: false,
				marketing: false
			}, 'auto_baseline', false);

			runBlocked(p.categories || {});
			showFloating();

			return;
		}

		if (!prefs) {
			showBanner();
		} else {
			/*
			 * Page-load consent update, but no duplicate custom event.
			 * class-rfc-consent.php already pushes rfc_consent_update before GTM.
			 */
			updateGCM({
				analytics: !!(prefs.categories && prefs.categories.analytics),
				marketing: !!(prefs.categories && prefs.categories.marketing)
			}, 'page_load', false);

			runBlocked(prefs.categories || {});
		}

		qsa('[data-rfc-close]').forEach(function(el){
			el.addEventListener('click', function(){
				hideBanner();
				closeModal();
			});
		});

		if (floatBtn) {
			floatBtn.addEventListener('click', openModal);
		}

		btnAccepts.forEach(function(b){
			b.addEventListener('click', acceptAll);
		});

		btnRejects.forEach(function(b){
			b.addEventListener('click', rejectAll);
		});

		if (form) {
			form.addEventListener('submit', function(e){
				e.preventDefault();

				/*
				 * Saving from Cookie Manager modal.
				 * This will reload if RFC.settings.reload_on_accept is enabled.
				 */
				savePrefs(readForm(), false, true);
			});
		}

		qsa('.rfc-customize').forEach(function(b){
			b.addEventListener('click', function(){
				hideBanner();
				openModal();
			});
		});

		document.addEventListener('click', function(e){
			var t = e.target.closest('[data-rfc-embed-enable]');

			if (!t) {
				return;
			}

			var w = t.closest('[data-rfc-embed]');

			if (!w) {
				return;
			}

			var cat = w.getAttribute('data-rfc-category');

			window.RFCAPI.enableCategoryOnce(cat);
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();