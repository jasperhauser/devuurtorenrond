/**
 * Floating "this story is now a book" bar on the season pages.
 * Slides in once the reader has scrolled a bit; closable; never remembers the
 * close state, so it shows again on every page load.
 */
(function () {
	'use strict';

	function init() {
		var bar = document.getElementById('book-bar');
		if (!bar) return;

		var shown = false;

		function show() {
			if (shown) return;
			shown = true;
			bar.hidden = false;
			document.body.classList.add('has-book-bar');
			// Next frame so the slide-in transition runs.
			requestAnimationFrame(function () {
				requestAnimationFrame(function () {
					bar.classList.add('is-visible');
				});
			});
		}

		function hide() {
			bar.classList.remove('is-visible');
			document.body.classList.remove('has-book-bar');
			window.setTimeout(function () {
				bar.hidden = true;
			}, 400);
		}

		function onScroll() {
			if (window.scrollY > window.innerHeight * 0.6) {
				show();
				window.removeEventListener('scroll', onScroll);
			}
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		var close = bar.querySelector('.book-bar-close');
		if (close) {
			close.addEventListener('click', function () {
				hide();
				if (typeof gtag === 'function') {
					gtag('event', 'book_bar_dismiss', { page_path: window.location.pathname });
				}
			});
		}

		var link = bar.querySelector('.book-bar-main');
		if (link) {
			link.addEventListener('click', function () {
				if (typeof gtag === 'function') {
					gtag('event', 'select_promotion', {
						promotion_name: 'season_book_bar',
						page_path: window.location.pathname,
						transport_type: 'beacon'
					});
				}
			});
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
