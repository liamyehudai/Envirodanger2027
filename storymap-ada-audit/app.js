/**
 * Port Arthur ArcGIS StoryMaps — Individual ADA Fixes Checklist App
 * Pure Vanilla JS · WCAG 2.1 AA · LocalStorage persistence + Export/Import
 */
(function () {
	'use strict';

	const DATA = window.STORYMAP_ADA_AUDIT;
	if (!DATA) return;

	const STORAGE_KEY = 'envirodangers_storymap_ada_audit_v1';
	const PAGE_STEP = 60;

	const CATEGORY_META = [
		{ key: 'all', tag: 'ALL FIXES', label: 'All Individual Fixes' },
		{ key: 'images', tag: 'SC 1.1.1', label: 'Images & Charts' },
		{ key: 'maps', tag: 'SC 1.1.1 / 2.4.6', label: 'Maps & Swipes' },
		{ key: 'media', tag: 'SC 1.2.1 / 1.2.2', label: 'Videos & Captions' },
		{ key: 'structure', tag: 'SC 1.3.1', label: 'Headings, Lists & Table' },
		{ key: 'links', tag: 'SC 2.4.4', label: 'Links & Dead URLs' },
		{ key: 'metadata', tag: 'SC 1.4.3 / 3.1.1', label: 'Theme & Copy' },
	];

	const SEVERITY_RANK = { critical: 1, high: 2, medium: 3, polish: 4 };
	const SEVERITY_LABEL = {
		critical: 'Critical',
		high: 'High',
		medium: 'Medium',
		polish: 'Polish',
	};
	const CAT_LABEL = {
		images: 'Image Alt Text',
		maps: 'Interactive Map',
		media: 'Video / Captions',
		structure: 'Headings / List / Table',
		links: 'Link Accessibility',
		metadata: 'Theme / Metadata',
	};

	const chapterByNum = new Map(DATA.chapters.map((c) => [c.itemNum, c]));

	let state = loadState();
	let activeCategory = 'all';
	let activeChapter = 'all'; // 'all' or number 0..9
	let visibleLimit = PAGE_STEP;

	// Allow deep-linking via ?item=9 or ?category=images
	const params = new URLSearchParams(window.location.search);
	if (params.has('item')) {
		const n = Number(params.get('item'));
		if (!Number.isNaN(n) && chapterByNum.has(n)) activeChapter = n;
	}
	if (params.has('category')) {
		const c = params.get('category');
		if (CATEGORY_META.some((m) => m.key === c)) activeCategory = c;
	}

	// DOM refs
	const catGridEl = document.getElementById('category-strip-grid');
	const chapGridEl = document.getElementById('chapter-grid');
	const chapBannerEl = document.getElementById('active-chapter-banner');
	const searchInput = document.getElementById('search-input');
	const severityFilter = document.getElementById('severity-filter');
	const statusFilter = document.getElementById('status-filter');
	const sinkDoneToggle = document.getElementById('sink-done-toggle');
	const showThumbsToggle = document.getElementById('show-thumbs-toggle');
	const resultsLiveStatus = document.getElementById('results-live-status');
	const copyLiveStatus = document.getElementById('copy-live-status');
	const issueListEl = document.getElementById('issue-list');
	const paginationBar = document.getElementById('pagination-bar');
	const showMoreBtn = document.getElementById('show-more-btn');
	const showAllBtn = document.getElementById('show-all-btn');
	const emptyStateEl = document.getElementById('empty-state');

	function loadState() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				return { done: parsed.done || {} };
			}
		} catch {}
		return { done: {} };
	}

	function saveState() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch {}
	}

	function isDone(id) {
		return Boolean(state.done[id]);
	}

	function esc(str) {
		return String(str == null ? '' : str)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	function updateProgressHeader() {
		const total = DATA.issues.length;
		const doneCount = DATA.issues.filter((i) => isDone(i.id)).length;
		const pct = total ? Math.round((doneCount / total) * 100) : 0;
		document.getElementById('stat-done-count').textContent = String(doneCount);
		document.getElementById('stat-total-count').textContent = String(total);
		const bar = document.getElementById('progress-bar');
		bar.setAttribute('aria-valuenow', String(pct));
		document.getElementById('progress-bar-fill').style.width = `${pct}%`;
		document.getElementById('progress-meta-text').textContent =
			`${pct}% fixed · ${total - doneCount} remaining · saved locally`;
	}

	function renderCategoryStrip() {
		const scoped = activeChapter === 'all'
			? DATA.issues
			: DATA.issues.filter((i) => i.itemNum === activeChapter);

		catGridEl.innerHTML = CATEGORY_META.map((cat) => {
			const items = cat.key === 'all' ? scoped : scoped.filter((i) => i.category === cat.key);
			const open = items.filter((i) => !isDone(i.id)).length;
			const selected = activeCategory === cat.key;
			return `<button type="button" class="cat-card cat-card--${esc(cat.key)}${selected ? ' is-selected' : ''}" data-cat-filter="${esc(cat.key)}" aria-pressed="${selected ? 'true' : 'false'}">
				<span class="cat-card__tag">${esc(cat.tag)}</span>
				<strong class="cat-card__count">${open}/${items.length}</strong>
				<span class="cat-card__label">${esc(cat.label)}</span>
			</button>`;
		}).join('');
	}

	function renderChapterPicker() {
		const allTotal = DATA.issues.length;
		const allOpen = DATA.issues.filter((i) => !isDone(i.id)).length;
		const allSelected = activeChapter === 'all';

		let html = `<button type="button" class="chap-btn${allSelected ? ' is-selected' : ''}" data-chap-filter="all" aria-pressed="${allSelected ? 'true' : 'false'}">
			<span class="chap-btn__top">
				<span class="chap-btn__num">All Pages</span>
				<span class="chap-btn__count">${allOpen}/${allTotal}</span>
			</span>
			<span class="chap-btn__title">Cover + All 9 Attached StoryMaps</span>
		</button>`;

		html += DATA.chapters.map((ch) => {
			const items = DATA.issues.filter((i) => i.itemNum === ch.itemNum);
			const open = items.filter((i) => !isDone(i.id)).length;
			const selected = activeChapter === ch.itemNum;
			return `<button type="button" class="chap-btn${selected ? ' is-selected' : ''}" data-chap-filter="${ch.itemNum}" aria-pressed="${selected ? 'true' : 'false'}">
				<span class="chap-btn__top">
					<span class="chap-btn__num">${esc(ch.shortLabel)}</span>
					<span class="chap-btn__count">${open}/${items.length}</span>
				</span>
				<span class="chap-btn__title">${esc(ch.title)}</span>
			</button>`;
		}).join('');

		chapGridEl.innerHTML = html;

		if (activeChapter === 'all') {
			chapBannerEl.hidden = true;
			chapBannerEl.innerHTML = '';
		} else {
			const ch = chapterByNum.get(activeChapter);
			const items = DATA.issues.filter((i) => i.itemNum === ch.itemNum);
			const done = items.filter((i) => isDone(i.id)).length;
			chapBannerEl.hidden = false;
			chapBannerEl.innerHTML = `<div>
				<h2>${esc(ch.shortLabel)}: ${esc(ch.title)}</h2>
				<p>
					<strong>${done} of ${items.length}</strong> fixes completed &middot;
					Theme: <strong>${esc(ch.theme)}</strong>
					${ch.stats.images ? ` &middot; ${ch.stats.imagesMissingAlt}/${ch.stats.images} images missing alt text` : ''}
					${ch.stats.maps ? ` &middot; ${ch.stats.maps} interactive map${ch.stats.maps === 1 ? '' : 's'}` : ''}
					${ch.stats.videos ? ` &middot; ${ch.stats.videos} embedded video${ch.stats.videos === 1 ? '' : 's'}` : ''}
				</p>
			</div>
			<div class="chapter-banner__actions">
				<a class="btn btn--primary btn--sm" href="${esc(ch.url)}" target="_blank" rel="noopener noreferrer">Open in Collection &#8599;</a>
				${ch.itemNum > 0 ? `<a class="btn btn--secondary btn--sm" href="${esc(ch.directUrl)}" target="_blank" rel="noopener noreferrer">Direct StoryMap &#8599;</a>` : ''}
			</div>`;
		}
	}

	function getFilteredIssues() {
		const q = (searchInput.value || '').trim().toLowerCase();
		const sev = severityFilter.value;
		const st = statusFilter.value;
		const sinkDone = sinkDoneToggle.checked;

		const filtered = DATA.issues.filter((iss) => {
			if (activeChapter !== 'all' && iss.itemNum !== activeChapter) return false;
			if (activeCategory !== 'all' && iss.category !== activeCategory) return false;
			if (sev !== 'all' && iss.severity !== sev) return false;
			const done = isDone(iss.id);
			if (st === 'open' && done) return false;
			if (st === 'done' && !done) return false;

			if (q) {
				const ch = chapterByNum.get(iss.itemNum);
				const hay = [
					ch ? `${ch.shortLabel} ${ch.title}` : '',
					iss.title,
					iss.location,
					iss.wcag,
					iss.whatWrong,
					iss.howToFix,
					iss.caption || '',
					iss.currentText || '',
					iss.suggestedText || '',
					iss.mapTitle || '',
					iss.href || '',
					(iss.visibleLayers || []).join(' '),
				].join(' ').toLowerCase();
				if (!hay.includes(q)) return false;
			}
			return true;
		});

		filtered.sort((a, b) => {
			if (sinkDone) {
				const ad = isDone(a.id) ? 1 : 0;
				const bd = isDone(b.id) ? 1 : 0;
				if (ad !== bd) return ad - bd;
			}
			if (a.itemNum !== b.itemNum) return a.itemNum - b.itemNum;
			return (SEVERITY_RANK[a.severity] || 9) - (SEVERITY_RANK[b.severity] || 9);
		});

		return filtered;
	}

	function renderIssueCard(iss) {
		const done = isDone(iss.id);
		const ch = chapterByNum.get(iss.itemNum);
		const showThumbs = showThumbsToggle.checked;

		const thumbHtml = (iss.thumb && showThumbs)
			? `<div class="issue-thumb-wrap">
				<a class="issue-thumb-link" href="${esc(iss.thumb)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image from ${esc(ch.shortLabel)}: ${esc(iss.location)}">
					<img class="issue-thumb" src="${esc(iss.thumb)}" alt="Thumbnail preview for ${esc(ch.shortLabel)} image at ${esc(iss.location)}" loading="lazy" />
					<span class="issue-thumb-cap">View full image &#8599;</span>
				</a>
			</div>`
			: '';

		const layersHtml = iss.visibleLayers && iss.visibleLayers.length
			? `<p class="issue-meta-line"><strong>Visible GIS layers / labels:</strong> ${esc(iss.visibleLayers.join(' · '))}</p>`
			: '';

		const captionHtml = iss.caption
			? `<p class="issue-meta-line"><strong>Current StoryMap caption:</strong> ${esc(iss.caption)}</p>`
			: '';

		const currentHtml = iss.currentText
			? `<p class="issue-meta-line"><strong>Current value / text:</strong> ${
				iss.href && /^https?:\/\//i.test(iss.href)
					? `<a href="${esc(iss.href)}" target="_blank" rel="noopener noreferrer">${esc(iss.currentText)} &#8599;</a>`
					: `<code>${esc(iss.currentText)}</code>`
			}</p>`
			: '';

		const suggestedHtml = iss.suggestedText
			? `<div class="suggested-box">
				<div class="suggested-box__head">
					<span class="suggested-box__label">Suggested replacement / alt text</span>
					<button type="button" class="copy-btn" data-copy-id="${esc(iss.id)}">Copy text</button>
				</div>
				<p class="suggested-box__text">${esc(iss.suggestedText)}</p>
			</div>`
			: '';

		const urlListHtml = iss.urlList && iss.urlList.length
			? `<details class="url-details">
				<summary>View all ${iss.urlList.length} raw URLs in ${esc(ch.shortLabel)} Credits &amp; Sources</summary>
				<ol>
					${iss.urlList.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></li>`).join('')}
				</ol>
			</details>`
			: '';

		return `<article class="issue-card issue-card--${esc(iss.severity)}${done ? ' is-done' : ''}" data-issue-id="${esc(iss.id)}">
			<div class="issue-check-wrap">
				<input
					type="checkbox"
					class="issue-check"
					id="chk-${esc(iss.id)}"
					data-toggle-done="${esc(iss.id)}"
					${done ? 'checked' : ''}
					aria-label="Mark fixed: ${esc(ch.shortLabel)} — ${esc(iss.title)}"
				/>
			</div>
			<div class="issue-card__body">
				<div class="issue-meta-row">
					<span class="badge badge--${esc(iss.severity)}">${esc(SEVERITY_LABEL[iss.severity] || iss.severity)}</span>
					<span class="badge badge--cat">${esc(CAT_LABEL[iss.category] || iss.category)}</span>
					<span class="badge badge--wcag">${esc(iss.wcag)}</span>
					${iss.isAnnotated ? '<span class="badge badge--annotated">Annotated Express Image</span>' : ''}
					<a class="chap-pill" href="${esc(ch.url)}" target="_blank" rel="noopener noreferrer">${esc(ch.shortLabel)} &#8599;</a>
				</div>
				<h3 class="issue-card__title">${esc(iss.title)}</h3>
				<p class="issue-loc">Location: ${esc(iss.location)}</p>

				<div class="issue-content-split">
					${thumbHtml}
					<div class="issue-details-col">
						<p class="issue-desc"><strong>Issue:</strong> ${esc(iss.whatWrong)}</p>
						${captionHtml}
						${layersHtml}
						${currentHtml}
						<div class="issue-fix-box"><strong>How to fix in StoryMaps Builder:</strong> ${esc(iss.howToFix)}</div>
						${suggestedHtml}
						${urlListHtml}
					</div>
				</div>
			</div>
		</article>`;
	}

	function render() {
		updateProgressHeader();
		renderCategoryStrip();
		renderChapterPicker();

		const filtered = getFilteredIssues();
		if (filtered.length === 0) {
			issueListEl.innerHTML = '';
			paginationBar.hidden = true;
			emptyStateEl.hidden = false;
			resultsLiveStatus.textContent = 'Showing 0 matching ADA fixes.';
			return;
		}

		emptyStateEl.hidden = true;
		const slice = filtered.slice(0, visibleLimit);
		const remaining = filtered.length - slice.length;

		resultsLiveStatus.textContent = remaining > 0
			? `Showing ${slice.length} of ${filtered.length} matching fixes (sorted by chapter and severity).`
			: `Showing all ${filtered.length} matching ${filtered.length === 1 ? 'fix' : 'fixes'}.`;

		let html = '';
		let lastChapKey = null;
		slice.forEach((iss) => {
			const groupKey = (sinkDoneToggle.checked && isDone(iss.id)) ? 'done' : `ch-${iss.itemNum}`;
			if (groupKey !== lastChapKey) {
				lastChapKey = groupKey;
				if (groupKey === 'done') {
					html += `<div class="chapter-group-heading"><h2>Completed Fixes</h2></div>`;
				} else {
					const ch = chapterByNum.get(iss.itemNum);
					html += `<div class="chapter-group-heading">
						<h2>${esc(ch.shortLabel)} &mdash; ${esc(ch.title)}</h2>
						<a href="${esc(ch.url)}" target="_blank" rel="noopener noreferrer">Open ${esc(ch.shortLabel)} &#8599;</a>
					</div>`;
				}
			}
			html += renderIssueCard(iss);
		});

		issueListEl.innerHTML = html;

		if (remaining > 0) {
			paginationBar.hidden = false;
			showMoreBtn.textContent = `Show ${Math.min(PAGE_STEP, remaining)} More Fixes (${remaining} hidden)`;
		} else {
			paginationBar.hidden = true;
		}
	}

	// ── Event Handlers ────────────────────────────────────────────────────────
	catGridEl.addEventListener('click', (e) => {
		const btn = e.target.closest('[data-cat-filter]');
		if (!btn) return;
		activeCategory = btn.getAttribute('data-cat-filter');
		visibleLimit = PAGE_STEP;
		render();
	});

	chapGridEl.addEventListener('click', (e) => {
		const btn = e.target.closest('[data-chap-filter]');
		if (!btn) return;
		const raw = btn.getAttribute('data-chap-filter');
		activeChapter = raw === 'all' ? 'all' : Number(raw);
		visibleLimit = PAGE_STEP;
		render();
	});

	searchInput.addEventListener('input', () => { visibleLimit = PAGE_STEP; render(); });
	severityFilter.addEventListener('change', () => { visibleLimit = PAGE_STEP; render(); });
	statusFilter.addEventListener('change', () => { visibleLimit = PAGE_STEP; render(); });
	sinkDoneToggle.addEventListener('change', render);
	showThumbsToggle.addEventListener('change', render);

	showMoreBtn.addEventListener('click', () => {
		visibleLimit += PAGE_STEP;
		render();
	});

	showAllBtn.addEventListener('click', () => {
		visibleLimit = DATA.issues.length;
		render();
	});

	issueListEl.addEventListener('change', (e) => {
		const chk = e.target.closest('[data-toggle-done]');
		if (!chk) return;
		const id = chk.getAttribute('data-toggle-done');
		if (chk.checked) state.done[id] = true;
		else delete state.done[id];
		saveState();
		render();
	});

	issueListEl.addEventListener('click', async (e) => {
		const copyBtn = e.target.closest('[data-copy-id]');
		if (!copyBtn) return;
		const id = copyBtn.getAttribute('data-copy-id');
		const iss = DATA.issues.find((x) => x.id === id);
		if (!iss || !iss.suggestedText) return;
		try {
			await navigator.clipboard.writeText(iss.suggestedText);
			copyBtn.textContent = 'Copied!';
			copyLiveStatus.textContent = 'Suggested text copied to clipboard.';
			setTimeout(() => {
				copyBtn.textContent = 'Copy text';
				copyLiveStatus.textContent = '';
			}, 1800);
		} catch {
			copyLiveStatus.textContent = 'Select and copy the suggested text manually.';
		}
	});

	function resetFilters() {
		activeCategory = 'all';
		activeChapter = 'all';
		searchInput.value = '';
		severityFilter.value = 'all';
		statusFilter.value = 'all';
		visibleLimit = PAGE_STEP;
		render();
	}

	document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
	document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

	document.getElementById('reset-progress-btn').addEventListener('click', () => {
		if (window.confirm('Clear all saved checkboxes on this StoryMap ADA audit in this browser?')) {
			state = { done: {} };
			saveState();
			render();
		}
	});

	function downloadFile(filename, content, mime) {
		const blob = new Blob([content], { type: mime });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	document.getElementById('export-md-btn').addEventListener('click', () => {
		const today = new Date().toISOString().slice(0, 10);
		const doneCount = DATA.issues.filter((i) => isDone(i.id)).length;
		const lines = [
			`# Port Arthur ArcGIS StoryMaps — Individual ADA Fixes (${today})`,
			'',
			`**Collection:** ${DATA.collectionUrl}`,
			`**Owner Account:** ${DATA.ownerAccount}`,
			`**Progress:** ${doneCount} / ${DATA.issues.length} fixed`,
			'',
		];
		DATA.chapters.forEach((ch) => {
			const items = DATA.issues.filter((i) => i.itemNum === ch.itemNum);
			lines.push(`## ${ch.shortLabel}: ${ch.title} (${items.length} fixes)`);
			lines.push(`- URL: ${ch.url}`);
			lines.push('');
			items.forEach((iss) => {
				const mark = isDone(iss.id) ? 'x' : ' ';
				lines.push(`- [${mark}] **[${SEVERITY_LABEL[iss.severity]} · ${iss.wcag}]** ${iss.title} — _${iss.location}_`);
				if (iss.suggestedText) lines.push(`  - Suggested text: ${iss.suggestedText}`);
			});
			lines.push('');
		});
		downloadFile(`port-arthur-storymaps-ada-fixes-${today}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
	});

	document.getElementById('export-json-btn').addEventListener('click', () => {
		const today = new Date().toISOString().slice(0, 10);
		downloadFile(
			`port-arthur-storymaps-ada-progress-${today}.json`,
			JSON.stringify({ exportedAt: new Date().toISOString(), ...state }, null, 2),
			'application/json;charset=utf-8'
		);
	});

	document.getElementById('import-json-input').addEventListener('change', (e) => {
		const file = e.target.files && e.target.files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				const parsed = JSON.parse(String(reader.result || '{}'));
				state = { done: parsed.done || {} };
				saveState();
				render();
				window.alert('StoryMap ADA progress backup loaded successfully.');
			} catch {
				window.alert('Could not read that JSON backup file.');
			}
			e.target.value = '';
		};
		reader.readAsText(file);
	});

	document.getElementById('print-btn').addEventListener('click', () => {
		visibleLimit = DATA.issues.length;
		render();
		window.print();
	});

	render();
})();
