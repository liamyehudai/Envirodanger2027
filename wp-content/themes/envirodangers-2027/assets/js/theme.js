/**
 * Envirodangers 2027 — Progressive Accessibility & Reliable On-Demand Translation
 * Zero heavy third-party plugins: loads Google Translate cleanly on demand and
 * reliably restores pristine original language without DOM/cookie glitches.
 */
(function () {
	'use strict';

	// 1. Capture original page language ONCE before Google Translate ever mutates <html lang>
	const switcherEl = document.querySelector('.ed-lang-switcher');
	const ORIGINAL_LANG = (
		(switcherEl && switcherEl.getAttribute('data-original-lang')) ||
		document.documentElement.getAttribute('lang') ||
		'en'
	)
		.slice(0, 2)
		.toLowerCase();

	let gtScriptAdded = false;
	let pendingLang = null;

	function announce(msg) {
		const el = document.querySelector('[data-ed-translate-status]');
		if (el) {
			el.textContent = msg;
		}
	}

	function getCookie(name) {
		const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
		return match ? decodeURIComponent(match[1]) : '';
	}

	function getActiveTranslatedLang() {
		const val = getCookie('googtrans');
		if (!val) return '';
		// Format is /source/target e.g. /en/es or /auto/es
		const parts = val.split('/').filter(Boolean);
		return parts.length >= 2 ? parts[1] : '';
	}

	function getDomainVariants() {
		const host = window.location.hostname;
		const variants = ['', host, '.' + host];
		const parts = host.split('.');
		// Also include parent domains (e.g. .ddev.site, .stonybrook.edu) where Google Translate sets cookies
		for (let i = 1; i < parts.length - 1; i++) {
			variants.push('.' + parts.slice(i).join('.'));
		}
		return Array.from(new Set(variants));
	}

	function clearGoogTransCookies() {
		const domains = getDomainVariants();
		domains.forEach(function (dom) {
			const domPart = dom ? '; domain=' + dom : '';
			document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/' + domPart;
			document.cookie = 'googtrans=; max-age=0; path=/' + domPart;
		});
	}

	function setGoogTransCookie(targetLang) {
		clearGoogTransCookies();
		const value = '/' + ORIGINAL_LANG + '/' + targetLang;
		document.cookie = 'googtrans=' + value + '; path=/; SameSite=Lax';
		const host = window.location.hostname;
		if (host && host.includes('.')) {
			document.cookie = 'googtrans=' + value + '; path=/; domain=' + host + '; SameSite=Lax';
		}
	}

	function setActiveUI(lang) {
		const active = lang || ORIGINAL_LANG;
		document.querySelectorAll('[data-ed-translate]').forEach(function (btn) {
			const isMatch = btn.getAttribute('data-ed-translate') === active;
			btn.classList.toggle('is-active', isMatch);
			btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
		});
		const select = document.querySelector('[data-ed-translate-select]');
		if (select) {
			if (active === ORIGINAL_LANG && !getActiveTranslatedLang()) {
				select.value = '';
			} else {
				select.value = active;
			}
		}
	}

	function applyComboValue(targetLang) {
		const combo = document.querySelector('.goog-te-combo');
		if (!combo) return false;
		// Verify option exists before selecting
		const hasOption = Array.from(combo.options).some(function (opt) {
			return opt.value === targetLang;
		});
		if (!hasOption) return false;

		combo.value = targetLang;
		combo.dispatchEvent(new Event('change', { bubbles: true }));
		announce('Translating page to ' + targetLang);
		return true;
	}

	function ensureGoogleTranslateLoaded(targetLang) {
		pendingLang = targetLang;
		if (applyComboValue(targetLang)) {
			return;
		}

		if (!gtScriptAdded) {
			gtScriptAdded = true;
			window.edGoogleTranslateInit = function () {
				if (window.google && window.google.translate) {
					new window.google.translate.TranslateElement(
						{
							pageLanguage: ORIGINAL_LANG,
							autoDisplay: false
						},
						'google_translate_element'
					);
					let tries = 0;
					const timer = setInterval(function () {
						tries++;
						if (!pendingLang || applyComboValue(pendingLang) || tries > 35) {
							clearInterval(timer);
						}
					}, 150);
				}
			};
			const script = document.createElement('script');
			script.src = 'https://translate.google.com/translate_a/element.js?cb=edGoogleTranslateInit';
			script.async = true;
			document.head.appendChild(script);
		}
	}

	function resetToOriginalLanguage() {
		pendingLang = null;
		clearGoogTransCookies();
		setActiveUI(ORIGINAL_LANG);
		announce('Restoring original page language.');

		// Remove any #googtrans hash that Google Translate may have added
		if (window.location.hash && window.location.hash.includes('googtrans')) {
			window.history.replaceState(null, '', window.location.pathname + window.location.search);
		}

		// Reload cleanly to restore pristine untouched original DOM (eliminates all Google Translate wrapper glitches)
		window.location.reload();
	}

	function triggerTranslate(lang) {
		if (!lang) return;
		const activeTranslated = getActiveTranslatedLang();

		// Returning to the page's original language (e.g. clicking EN on an English page)
		if (lang === ORIGINAL_LANG) {
			if (activeTranslated || document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl') || document.querySelector('.goog-te-combo')) {
				resetToOriginalLanguage();
			} else {
				setActiveUI(ORIGINAL_LANG);
				announce('Page is already in its original language.');
			}
			return;
		}

		// Translating to a non-original language (e.g. clicking ES on an English page)
		setGoogTransCookie(lang);
		setActiveUI(lang);
		ensureGoogleTranslateLoaded(lang);
	}

	// On page load: if user already has an active translation cookie from a previous page, sync UI & activate cleanly
	const initialTranslated = getActiveTranslatedLang();
	if (initialTranslated && initialTranslated !== ORIGINAL_LANG) {
		setActiveUI(initialTranslated);
		ensureGoogleTranslateLoaded(initialTranslated);
	} else {
		// Clean up any stale self-translation cookie like /en/en
		if (initialTranslated === ORIGINAL_LANG) {
			clearGoogTransCookies();
		}
		setActiveUI(ORIGINAL_LANG);
	}

	document.addEventListener('click', function (e) {
		const btn = e.target.closest('[data-ed-translate]');
		if (btn) {
			triggerTranslate(btn.getAttribute('data-ed-translate'));
		}
	});

	document.addEventListener('change', function (e) {
		const sel = e.target.closest('[data-ed-translate-select]');
		if (sel && sel.value) {
			triggerTranslate(sel.value);
		}
	});

	// 2. Accessible Expandable Search Icon in Primary Nav Bar
	const searchWrap = document.querySelector('[data-ed-search-wrap]');
	if (searchWrap) {
		const toggleBtn = searchWrap.querySelector('[data-ed-search-toggle]');
		const popover = searchWrap.querySelector('[data-ed-search-popover]');
		const input = popover ? popover.querySelector('input[type="search"]') : null;

		const closeSearch = function (returnFocus) {
			if (!popover || popover.hidden) return;
			popover.hidden = true;
			if (toggleBtn) {
				toggleBtn.setAttribute('aria-expanded', 'false');
				if (returnFocus) toggleBtn.focus();
			}
		};

		if (toggleBtn && popover) {
			toggleBtn.addEventListener('click', function () {
				const isOpen = !popover.hidden;
				if (isOpen) {
					closeSearch(false);
				} else {
					popover.hidden = false;
					toggleBtn.setAttribute('aria-expanded', 'true');
					if (input) input.focus();
				}
			});

			document.addEventListener('click', function (e) {
				if (!searchWrap.contains(e.target)) {
					closeSearch(false);
				}
			});

			searchWrap.addEventListener('keydown', function (e) {
				if (e.key === 'Escape') {
					closeSearch(true);
				}
			});
		}
	}

	// 3. Keyboard Escape closes any open WordPress navigation dropdown cleanly
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape') {
			const openToggles = Array.from(document.querySelectorAll('.wp-block-navigation-submenu__toggle[aria-expanded="true"]'));
			if (openToggles.length > 0) {
				openToggles.forEach(function (toggle) {
					toggle.setAttribute('aria-expanded', 'false');
				});
				// Return focus to the outermost visible toggle so focus never lands inside a hidden nested submenu
				openToggles[0].focus();
			}
		}
	});

	// 3b. Viewport-aware positioning for multi-level desktop navigation flyouts
	const navRoot = document.querySelector('.ed-nav-bar .wp-block-navigation');
	if (navRoot) {
		const positionSubmenu = function (li) {
			const responsive = navRoot.querySelector('.wp-block-navigation__responsive-container');
			if (responsive && responsive.classList.contains('is-menu-open')) return;

			const sub = li.querySelector(':scope > .wp-block-navigation__submenu-container');
			if (!sub) return;
			const isNested = Boolean(
				li.parentElement && li.parentElement.classList.contains('wp-block-navigation__submenu-container')
			);

			sub.classList.remove('ed-submenu-flip-left', 'ed-submenu-align-right');
			li.classList.remove('ed-submenu-item-flipped');
			sub.style.removeProperty('--ed-submenu-shift-y');

			window.requestAnimationFrame(function () {
				const rect = sub.getBoundingClientRect();
				if (rect.width === 0 || rect.height === 0) return;

				if (isNested) {
					if (rect.right > window.innerWidth - 12) {
						const parentRect = li.getBoundingClientRect();
						if (parentRect.left - rect.width >= 12) {
							sub.classList.add('ed-submenu-flip-left');
							li.classList.add('ed-submenu-item-flipped');
						}
					}

					if (rect.bottom > window.innerHeight - 16) {
						const overflowY = rect.bottom - (window.innerHeight - 16);
						const maxUpShift = Math.max(0, rect.top - 16);
						const shift = Math.min(overflowY, maxUpShift);
						if (shift > 0) {
							sub.style.setProperty('--ed-submenu-shift-y', -Math.round(shift) + 'px');
						}
					}
				} else if (rect.right > window.innerWidth - 12) {
					sub.classList.add('ed-submenu-align-right');
				}
			});
		};

		navRoot.querySelectorAll('.wp-block-navigation-item.has-child').forEach(function (li) {
			li.addEventListener('pointerenter', function () {
				positionSubmenu(li);
			});
			li.addEventListener('focusin', function () {
				positionSubmenu(li);
			});
			const toggle = li.querySelector(':scope > .wp-block-navigation-submenu__toggle');
			if (toggle) {
				toggle.addEventListener('click', function () {
					positionSubmenu(li);
				});
			}
		});
	}

	// 3c. Collapsible Accordion Tree inside Mobile / Tablet Navigation Drawer
	const navContainer = document.querySelector('.ed-nav-bar .wp-block-navigation__responsive-container');
	if (navContainer) {
		const dialogContent = navContainer.querySelector('.wp-block-navigation__responsive-container-content');
		const parentItems = Array.from(navContainer.querySelectorAll('.wp-block-navigation-item.has-child'));
		const drawerToggles = [];

		if (dialogContent && parentItems.length > 0) {
			// Add clean drawer header with Expand All / Collapse All toggle
			const toolbar = document.createElement('div');
			toolbar.className = 'ed-drawer-toolbar';

			const heading = document.createElement('p');
			heading.className = 'ed-drawer-toolbar__title';
			heading.textContent = 'Browse Archive';
			toolbar.appendChild(heading);

			const expandAllBtn = document.createElement('button');
			expandAllBtn.type = 'button';
			expandAllBtn.className = 'ed-drawer-expand-all';
			expandAllBtn.textContent = 'Expand all';
			expandAllBtn.setAttribute('aria-expanded', 'false');
			toolbar.appendChild(expandAllBtn);

			dialogContent.insertBefore(toolbar, dialogContent.firstChild);

			const setItemExpanded = function (item, expanded) {
				const sub = item.querySelector(':scope > .wp-block-navigation__submenu-container');
				const btn = item.querySelector(':scope > .ed-drawer-toggle');
				if (!sub || !btn) return;
				sub.classList.toggle('ed-drawer-collapsed', !expanded);
				btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
			};

			parentItems.forEach(function (item, idx) {
				const sub = item.querySelector(':scope > .wp-block-navigation__submenu-container');
				const link = item.querySelector(':scope > .wp-block-navigation-item__content');
				if (!sub || !link) return;

				if (!sub.id) {
					sub.id = 'ed-drawer-sub-' + idx;
				}
				const labelText = (link.textContent || '').trim() || 'section';

				const toggleBtn = document.createElement('button');
				toggleBtn.type = 'button';
				toggleBtn.className = 'ed-drawer-toggle';
				toggleBtn.setAttribute('aria-expanded', 'false');
				toggleBtn.setAttribute('aria-controls', sub.id);
				toggleBtn.setAttribute('aria-label', 'Toggle ' + labelText + ' submenu');
				toggleBtn.innerHTML =
					'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 6 8 10.5 12.5 6"></polyline></svg>';

				// Insert toggle immediately before the nested submenu list
				item.insertBefore(toggleBtn, sub);
				sub.classList.add('ed-drawer-collapsed');
				drawerToggles.push({ item: item, btn: toggleBtn });

				toggleBtn.addEventListener('click', function (ev) {
					ev.preventDefault();
					ev.stopPropagation();
					const isNowOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
					setItemExpanded(item, isNowOpen);
				});
			});

			// Auto-expand the ancestry chain of the current active page so users see where they are
			const activeLink = navContainer.querySelector('a[aria-current="page"], .current-menu-item > a');
			if (activeLink) {
				let cur = activeLink.closest('.wp-block-navigation-item');
				while (cur) {
					if (cur.classList.contains('has-child')) {
						setItemExpanded(cur, true);
					}
					cur = cur.parentElement ? cur.parentElement.closest('.wp-block-navigation-item') : null;
				}
			}

			expandAllBtn.addEventListener('click', function () {
				const shouldExpand = expandAllBtn.getAttribute('aria-expanded') !== 'true';
				drawerToggles.forEach(function (entry) {
					setItemExpanded(entry.item, shouldExpand);
				});
				expandAllBtn.setAttribute('aria-expanded', shouldExpand ? 'true' : 'false');
				expandAllBtn.textContent = shouldExpand ? 'Collapse all' : 'Expand all';
			});
		}
	}

	// 4. Progressive "On This Page" Table of Contents for long narrative pages (>= 4 H2s)
	const mainContent = document.querySelector('.ed-main:not(.ed-main--home) .wp-block-post-content');
	if (mainContent && !mainContent.querySelector('.ed-hub-quickjump, .ed-sitemap')) {
		const headings = Array.from(mainContent.querySelectorAll(':scope > h2.wp-block-heading, :scope > .wp-block-group > h2.wp-block-heading')).filter(function (h) {
			return (h.textContent || '').trim().length > 1;
		});
		if (headings.length >= 4) {
			const toc = document.createElement('nav');
			toc.className = 'ed-toc';
			toc.setAttribute('aria-label', 'On this page');

			const title = document.createElement('p');
			title.className = 'ed-toc__title';
			title.textContent = 'On this page';
			toc.appendChild(title);

			const ul = document.createElement('ul');
			ul.className = 'ed-toc__list';

			headings.forEach(function (h, i) {
				if (!h.id) {
					const slug = (h.textContent || '')
						.toLowerCase()
						.replace(/[^a-z0-9]+/g, '-')
						.replace(/^-|-$/g, '') || 'section';
					h.id = 'sec-' + i + '-' + slug.slice(0, 36);
				}
				const li = document.createElement('li');
				const a = document.createElement('a');
				a.href = '#' + h.id;
				a.textContent = (h.textContent || '').trim();
				li.appendChild(a);
				ul.appendChild(li);
			});

			toc.appendChild(ul);
			mainContent.insertBefore(toc, mainContent.firstChild);
		}
	}

	// 5. Progressive Interactive Chart Deck (e.g., Sandy Town Flooding Switcher + Compare All)
	document.querySelectorAll('.ed-chart-deck').forEach(function (deck, deckIdx) {
		const itemsWrap = deck.querySelector('.ed-chart-deck__items');
		const items = itemsWrap ? Array.from(itemsWrap.querySelectorAll(':scope > .ed-chart-deck__item')) : [];
		if (items.length < 2) return;

		const toolbar = document.createElement('div');
		toolbar.className = 'ed-chart-deck__toolbar';
		toolbar.setAttribute('role', 'region');
		toolbar.setAttribute('aria-label', 'Select a community graph to display');

		const tabsWrap = document.createElement('div');
		tabsWrap.className = 'ed-chart-deck__tabs';
		tabsWrap.setAttribute('role', 'group');
		tabsWrap.setAttribute('aria-label', 'Community flooding graphs');

		const live = document.createElement('div');
		live.className = 'screen-reader-text';
		live.setAttribute('aria-live', 'polite');
		live.id = 'ed-chart-deck-live-' + deckIdx;

		const buttons = [];

		const triggerChartResize = function () {
			window.requestAnimationFrame(function () {
				window.dispatchEvent(new Event('resize'));
			});
		};

		const showSingle = function (targetIdx, announceChange) {
			deck.classList.remove('is-grid-all');
			items.forEach(function (item, i) {
				item.hidden = i !== targetIdx;
			});
			buttons.forEach(function (btn, i) {
				btn.setAttribute('aria-pressed', i === targetIdx ? 'true' : 'false');
			});
			allBtn.setAttribute('aria-pressed', 'false');
			if (announceChange) {
				live.textContent = 'Showing flooding graph for ' + buttons[targetIdx].textContent + '.';
			}
			triggerChartResize();
		};

		const showAll = function () {
			deck.classList.add('is-grid-all');
			items.forEach(function (item) {
				item.hidden = false;
			});
			buttons.forEach(function (btn) {
				btn.setAttribute('aria-pressed', 'false');
			});
			allBtn.setAttribute('aria-pressed', 'true');
			live.textContent = 'Showing all ' + items.length + ' community flooding graphs side by side.';
			triggerChartResize();
		};

		items.forEach(function (item, idx) {
			const explicitLabel = item.getAttribute('data-deck-label');
			const titleEl = item.querySelector('.ed-chart__title');
			const rawTitle = titleEl ? (titleEl.textContent || '').trim() : 'Graph ' + (idx + 1);
			const shortLabel = explicitLabel || rawTitle.split('—')[0].trim() || rawTitle;

			const btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'ed-chart-deck__btn';
			btn.textContent = shortLabel;
			btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
			btn.addEventListener('click', function () {
				showSingle(idx, true);
			});
			buttons.push(btn);
			tabsWrap.appendChild(btn);
		});

		const allBtn = document.createElement('button');
		allBtn.type = 'button';
		allBtn.className = 'ed-chart-deck__btn ed-chart-deck__btn--all';
		allBtn.textContent = 'Compare All (' + items.length + ')';
		allBtn.setAttribute('aria-pressed', 'false');
		allBtn.addEventListener('click', showAll);

		toolbar.appendChild(tabsWrap);
		toolbar.appendChild(allBtn);
		toolbar.appendChild(live);

		deck.insertBefore(toolbar, itemsWrap);

		// Wait one frame after initial Chart.js paint so canvases have real dimensions, then focus first town
		window.requestAnimationFrame(function () {
			showSingle(0, false);
		});
	});

	// 6. Witness Seminar Chapter Index Quick-Jump Buttons (seeks player + scrolls transcript to chapter)
	const chapterBtns = Array.from(document.querySelectorAll('[data-ed-seminar-jump]'));
	if (chapterBtns.length > 0) {
		chapterBtns.forEach(function (btn) {
			btn.addEventListener('click', function () {
				const targetSec = parseInt(btn.getAttribute('data-ed-seminar-jump') || '0', 10) || 0;
				const seminar = document.querySelector('.ed-seminar');
				if (!seminar) return;

				// Clear any active transcript search filter so the target chapter is visible
				const searchInput = seminar.querySelector('[data-ed-seminar-search]');
				if (searchInput && searchInput.value) {
					searchInput.value = '';
					searchInput.dispatchEvent(new Event('input', { bubbles: true }));
				}

				// Highlight active chapter pill
				chapterBtns.forEach(function (b) {
					b.classList.toggle('is-active', b === btn);
					b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
				});

				// Find first seek button at or right after targetSec
				const seekBtns = Array.from(seminar.querySelectorAll('[data-ed-seek]'));
				let matchBtn = seekBtns.find(function (sb) {
					return (parseInt(sb.getAttribute('data-ed-seek') || '0', 10) || 0) >= targetSec;
				});
				if (!matchBtn && seekBtns.length > 0) {
					matchBtn = seekBtns[seekBtns.length - 1];
				}
				if (matchBtn) {
					matchBtn.click();
					const itemLi = matchBtn.closest('.ed-seminar__item');
					const prevEl = itemLi && itemLi.previousElementSibling;
					const scrollTarget =
						prevEl && prevEl.classList.contains('ed-seminar__divider') ? prevEl : itemLi;
					if (scrollTarget) {
						const topY = scrollTarget.getBoundingClientRect().top + window.scrollY - 24;
						window.scrollTo({
							top: Math.max(0, topY),
							behavior: 'auto',
						});
					}
				}
			});
		});
	}

	// 7. Accessible Map Companion Data Tables — live filter & client-side RFC-4180 CSV export
	document.addEventListener('input', function (e) {
		const input = e.target.closest('[data-ed-table-filter]');
		if (!input) return;
		const tableId = input.getAttribute('data-ed-table-filter');
		const table = tableId ? document.getElementById(tableId) : null;
		if (!table) return;
		const q = input.value.trim().toLowerCase();
		const rows = Array.from(table.querySelectorAll('tbody tr'));
		let visible = 0;
		rows.forEach(function (tr) {
			const match = !q || tr.textContent.toLowerCase().includes(q);
			tr.hidden = !match;
			if (match) visible++;
		});
		const countEl = document.querySelector('[data-ed-table-count="' + tableId + '"]');
		if (countEl) {
			countEl.textContent = 'Showing ' + visible + ' of ' + rows.length + ' records';
		}
	});

	document.addEventListener('click', function (e) {
		const btn = e.target.closest('[data-ed-table-csv]');
		if (!btn) return;
		const tableId = btn.getAttribute('data-ed-table-id');
		const filename = btn.getAttribute('data-ed-table-csv') || 'map-data.csv';
		const table = tableId ? document.getElementById(tableId) : null;
		if (!table) return;

		const escCsv = function (val) {
			const s = String(val || '').replace(/\s+/g, ' ').trim();
			return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
		};
		const lines = [];
		const headers = Array.from(table.querySelectorAll('thead th')).map(function (th) {
			return escCsv(th.textContent);
		});
		if (headers.length) lines.push(headers.join(','));
		Array.from(table.querySelectorAll('tbody tr')).forEach(function (tr) {
			if (tr.hidden) return;
			const cells = Array.from(tr.querySelectorAll('td')).map(function (td) {
				return escCsv(td.textContent);
			});
			lines.push(cells.join(','));
		});

		const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8;' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		setTimeout(function () {
			URL.revokeObjectURL(url);
		}, 1500);
	});

	// 8. Accessible "Back to Top" button on long pages
	if (document.documentElement.scrollHeight > 1900) {
		const topBtn = document.createElement('button');
		topBtn.type = 'button';
		topBtn.className = 'ed-back-to-top';
		topBtn.hidden = true;
		topBtn.setAttribute('aria-label', 'Back to top of page');
		topBtn.textContent = '↑ Top';
		document.body.appendChild(topBtn);

		const updateBtn = function () {
			topBtn.hidden = window.scrollY < 700;
		};
		window.addEventListener('scroll', updateBtn, { passive: true });
		updateBtn();

		topBtn.addEventListener('click', function () {
			const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
			const mainEl = document.getElementById('main-content');
			if (mainEl) {
				mainEl.setAttribute('tabindex', '-1');
				mainEl.focus({ preventScroll: true });
			}
		});
	}
})();
