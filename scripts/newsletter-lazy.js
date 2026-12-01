/**
 * Loads Mailchimp's embed validation (jQuery + mc-validate, ~140 KB) only when a
 * visitor actually starts using the newsletter form. Until then the form is a
 * plain HTML form that still posts to Mailchimp.
 */
(function () {
	'use strict';

	var SRC = 'https://s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js';
	var loaded = false;

	function init() {
		if (!window.jQuery) return;
		window.fnames = [];
		window.ftypes = [];
		window.fnames[0] = 'EMAIL';
		window.ftypes[0] = 'email';
		window.$mcj = window.jQuery.noConflict(true);
	}

	function load() {
		if (loaded) return;
		loaded = true;
		var script = document.createElement('script');
		script.src = SRC;
		script.async = true;
		script.onload = init;
		document.body.appendChild(script);
	}

	function bind() {
		var form = document.getElementById('mc-embedded-subscribe-form');
		if (!form) return;
		['focusin', 'pointerdown', 'touchstart'].forEach(function (type) {
			form.addEventListener(type, load, { once: true, passive: true });
		});
		// Also warm up when the form scrolls into view, so validation is ready on first keystroke.
		if ('IntersectionObserver' in window) {
			var io = new IntersectionObserver(function (entries) {
				if (entries.some(function (e) { return e.isIntersecting; })) {
					load();
					io.disconnect();
				}
			}, { rootMargin: '200px 0px' });
			io.observe(form);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', bind);
	} else {
		bind();
	}
})();
