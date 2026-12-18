/**
 * Envirodangers 2027 — Faculty Content Review & To-Do Web App
 * Pure Vanilla JavaScript (Zero Dependencies)
 *
 * Compiled directly from:
 *  - reports/author-unfinished-components-audit.md
 *  - reports/faculty-content-revision-notes.md
 *  - reports/link-and-iframe-audit.md
 *  - reports/media-library-descriptions.md
 */
(function () {
	'use strict';

	const STORAGE_KEY = 'envirodangers_faculty_review_v1';

	const PRIORITY_META = {
		p1: { rank: 1, badge: 'P1 · CRITICAL', heading: 'Priority 1 — Critical (Broken Embeds, Live Placeholders, Wrong Maps & Urgent Fixes)' },
		p2: { rank: 2, badge: 'P2 · HIGH', heading: 'Priority 2 — High (Incomplete Student/Author Content & Dead Links)' },
		p3: { rank: 3, badge: 'P3 · MEDIUM', heading: 'Priority 3 — Medium (Archive Completeness, Seminar Gaps & Private Sheets)' },
		p4: { rank: 4, badge: 'P4 · POLISH', heading: 'Priority 4 — Polish (Copy-Edits, Display Typos & Media Metadata)' },
	};

	const DEFAULT_TASKS = [
		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 1 — CRITICAL (RED)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p1-pfas-carto-and-201',
			priority: 'p1',
			category: 'Broken Maps & Links',
			owner: 'Faculty + Web',
			report: 'Links & Unfinished Audits',
			title: 'PFAS Map Page: Dead CARTO Embed (404) & Unfinished "201?" EPA Text',
			summary: 'Embedded csellers.carto.com map returns permanent HTTP 404, and body text reads "set in 201?, is 70." with a missing year digit, missing unit (ppt), and pre-2024 EPA standard.',
			pages: ['/where-has-pfas-contamination-been-found/'],
			details: [
				'Embedded URL https://csellers.carto.com/builder/6c42344f-87cc-419b-8d76-6f2348199636/embed redirects to carto.com/noneuser.html (retired Carto account).',
				'Text literally displays: "The EPA recommended standard for PFAS in drinking water, set in 201?, is 70." (missing "2016" and "parts per trillion / ppt"; EPA also issued enforceable 2024 MCLs of 4 ppt for PFOA/PFOS).'
			],
			recommendedAction: 'Approve rebuilding the 8-well Suffolk County PFAS map using the site’s ADA-compliant Leaflet Interactive Map block (or provide a new Stony Brook ArcGIS Online map URL), and supply updated PFAS standard prose.'
		},
		{
			id: 'p1-mapping-xxx',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Mapping Method Page: All 4 Sections Contain Only "xxx" Placeholders',
			summary: 'Every heading on /mapping/ currently displays literal "xxx" draft text to public visitors.',
			pages: ['/mapping/'],
			details: [
				'"What Maps Can Tell Us" → xxx',
				'"A Recent Revolution in Mapping Tools and Data for Research" → xxx',
				'"Historical Roles of Geographic Data in Environmental and Climate Justice" → xxx',
				'"Mapping Projects Featured on this Website" → xxx'
			],
			recommendedAction: 'Author short narrative paragraphs under each of the 4 headings and link the featured Long Island / Sandy / Port Arthur mapping hubs beneath the final heading (or temporarily set the page to Draft until written).'
		},
		{
			id: 'p1-interviewing-xxx',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Interviewing as Research Method: 4 "xxx" / Cut-Off Sections & Unlinked List',
			summary: 'Bottom half of /teaching-tools/ contains literal "xxx" / "XXX" markers, a cut-off bracketed heading, and unlinked oral-history labels.',
			pages: ['/teaching-tools/'],
			details: [
				'"How does oral history compare to social scientific interviewing" → xxx',
				'"What can oral histories tell us about environmental and climate justice?" → XXX',
				'"What can [types of social scientific interviews] tell us about environmental and climate" → cut off mid-sentence with bracketed placeholder and no text.',
				'"How to do your own oral histories." → XXX',
				'"Oral histories featured on this website" lists "Oral Histories (complete list)" and "Port Arthur, Texas" as plain unlinked text.'
			],
			recommendedAction: 'Supply copy for the 4 unfinished headings and confirm which oral history pages should be linked under "Oral histories featured on this website".'
		},
		{
			id: 'p1-storymaps-blank',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'StoryMaps Guide: 3 Empty Essay Headings Above the Example Embed',
			summary: 'Three main instructional headings on /storymaps/ have zero body text beneath them.',
			pages: ['/storymaps/'],
			details: [
				'Empty heading #1: "What are StoryMaps?"',
				'Empty heading #2: "How are StoryMaps Made?"',
				'Empty heading #3: "How can StoryMaps illuminate stories of environmental and climate justice?"',
				'Only the Port Arthur StoryMap embed under "Examples" is populated.'
			],
			recommendedAction: 'Write 1–2 introductory paragraphs for each heading (or remove the empty headings if the page is meant to serve purely as a StoryMaps gallery).'
		},
		{
			id: 'p1-long-island-wrong-maps',
			priority: 'p1',
			category: 'Long Island Study',
			owner: 'Faculty + Web',
			report: 'Links & Unfinished Audits',
			title: 'Long Island Town Pages: Wrong ArcGIS Maps & Cross-Town Copy-Paste Errors',
			summary: 'Multiple HIS 396.03 comparison pages display another town’s ArcGIS map or link inline callouts to Sewanhaka’s maps.',
			pages: [
				'/port-jefferson-port-jefferson-station/',
				'/dix-hills-wyandanch/',
				'/hempstead-garden-city/',
				'/sewanhaka-central-high-school-district/',
				'/bellport-north-bellport/',
				'/huntington-huntington-station/'
			],
			details: [
				'All 5 non-Sewanhaka town pages link their inline "here" full-screen Map #1 and Map #2 callouts to Sewanhaka’s ArcGIS URLs (arcg.is/1PSWGG2 & appid=4142c65e...).',
				'Port Jefferson Map #2 (arcg.is/1myraL3) embeds "Garden City - Hempstead Comparison Map 2" instead of Port Jefferson.',
				'Dix Hills / Wyandanch embeds "Disadvantaged Communities Sewanhaka Climate Justice Map 1_v4_2", and its bottom Zoning heading mistakenly reads "Huntington/Huntington Station and Surrounding Area".',
				'Hempstead / Garden City top overview embeds Map #2 instead of the LI Towns locator map, and headings omit the town name.',
				'Sewanhaka omits the Disadvantaged Communities search link paragraph (present on the other 5 pages) and misspells "Sewanaka".'
			],
			recommendedAction: 'Provide the correct Stony Brook ArcGIS Online map URLs/IDs for Port Jefferson Map #2 and Dix Hills/Wyandanch Disadvantaged Communities so we can swap all cross-town embeds and links cleanly.'
		},
		{
			id: 'p1-pm25-unit-error',
			priority: 'p1',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Unfinished Components Audit',
			title: 'Cancelled EJ Grants Page: Scientific Unit Error ("2.5 mm" Instead of "2.5 µm")',
			summary: 'Page describes PM2.5 particulate pollution as "2.5 mm" (millimeters — 1,000× too large) alongside spelling typos.',
			pages: ['/cancelled-environmental-justice-grants-epa-region-2/'],
			details: [
				'Currently reads: "Small Particulate (2.5 mm) Pollutants" → should be "Fine Particulate (PM2.5 / 2.5 µm) Pollutants".',
				'Additional typos on the same page: "Environmenetal", "Superfund Proxity", "born by" → "borne by".'
			],
			recommendedAction: 'Approve correcting "2.5 mm" → "2.5 µm" and fixing the three spelling typos immediately.'
		},
		{
			id: 'p1-first-street-blocked',
			priority: 'p1',
			category: 'Broken Maps & Links',
			owner: 'Faculty Decision',
			report: 'Links & Unfinished Audits',
			title: 'First Street Climate Risks: Blocked Iframe (CSP), Missing Towns & Typos',
			summary: 'The bottom First Street Bellport iframe is blocked by CSP frame-ancestors, Dix Hills & Wyandanch are missing from the list, and North Bellport has no hyperlink.',
			pages: ['/first-street-reports-on-climate-risks-for-long-island-communities/'],
			details: [
				'https://firststreet.org/city/bellport-ny/3605771_fsid/flood works in a new tab (HTTP 200) but blocks all iframe embeds with CSP frame-ancestors: none (grey error box).',
				'Dix Hills and Wyandanch are omitted completely from the town list.',
				'North Bellport is listed as plain text with no First Street link.',
				'Minor prose typos: "commerical", "to those pay for it", and duplicated "(from (from tides...".'
			],
			recommendedAction: 'Approve removing the redundant blocked Bellport iframe (or converting to a launch card), supply First Street URLs for Dix Hills, Wyandanch, and North Bellport, and fix the 3 copy typos.'
		},
		{
			id: 'p1-polluted-community-cutoff',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'History of a Polluted Community Assignment: Cuts Off at Blank "Part 1–"',
			summary: 'The assignment page stops abruptly right after an empty "Part 1–" heading with no prompts, steps, or follow-up parts.',
			pages: ['/the-history-of-a-polluted-community-in-the-united-states/'],
			details: [
				'Visitors see a bare heading "Part 1–" at the bottom of the page with no assignment instructions beneath it.'
			],
			recommendedAction: 'Complete Part 1 (and any subsequent parts) of the assignment prompt, or unpublish to Draft until finalized.'
		},
		{
			id: 'p1-pa-oral-history-transcript',
			priority: 'p1',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Port Arthur Oral Histories: Blank "Transcript:" Field & 2022/2023 Date Mismatch',
			summary: 'John Beard’s oral history displays an empty "Transcript:" heading, cites July 23, 2023 in text, yet attaches a July 23, 2022 Part Two audio recording.',
			pages: ['/oral-histories-from-port-arthur-texas/'],
			details: [
				'Page lists "Interview with John Beard, Port Arthur, Texas. July 23, 2023." followed by "Transcript:" with nothing underneath.',
				'Attached audio file is Beard-John-7-23-2022-part-two-LS110202.m4a (dated 2022, Part Two — Part One is missing).'
			],
			recommendedAction: 'Confirm whether the interview occurred in 2022 or 2023, provide Part One audio if available, and upload/paste the John Beard transcript (or remove the empty "Transcript:" label).'
		},
		{
			id: 'p1-climate-cumulative-empty',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Climate Justice & Cumulative Impacts: Empty Headings & Misformatted <h2> Prose',
			summary: 'Both foundational concept pages end with completely blank sections and accidentally wrap multi-paragraph definition blocks inside <h2> tags.',
			pages: ['/climate-justice/', '/cumultative-risks-and-impacts/'],
			details: [
				'Climate Justice (/climate-justice/): empty "Brief History of the Concept" and empty "Resources" sections; 1,994-char definitions block wrapped inside an <h2>.',
				'Cumulative Impacts (/cumultative-risks-and-impacts/): empty "Resources" section, missing "Brief History of the Concept", and 1,725-char definitions block wrapped inside an <h2>.'
			],
			recommendedAction: 'Supply brief histories & resource links for both concept pages (matching the completed Environmental Justice page) and approve converting the <h2> definition blocks to normal paragraphs.'
		},
		{
			id: 'p1-superfund-li-bare',
			priority: 'p1',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Superfund Sites on Long Island: Only Bare 1983 GAO PDF (No Long Island Content)',
			summary: 'Page promises Long Island Superfund analysis but contains only a single citation and download link for the 1983 national GAO report.',
			pages: ['/superfund-sites-and-environmental-racism-on-long-island/'],
			details: [
				'Contains zero Long Island Superfund maps, case analysis, or framing text.',
				'A planned companion post ("Superfund Sites and Environmental Racism on Long Island: Assignment") was left completely empty (0 chars) in the legacy database.'
			],
			recommendedAction: 'Either add a brief framing essay + Long Island Superfund map/assignment, or re-title/relocate the 1983 GAO PDF under Environmental Justice Primary Sources.'
		},
		{
			id: 'p1-homepage-decisions',
			priority: 'p1',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Faculty Content Revision Notes',
			title: 'Homepage Sign-Off: New Redesign Concept, Emerald Pullquote & "asbestos mines"',
			summary: 'Three front-page editorial decisions await faculty approval before launch.',
			pages: ['/homepage-concept/', '/'],
			details: [
				'1) Approve adopting the new hybrid redesign (/homepage-concept/) as the primary front page (already promoted in the static GitHub Pages build).',
				'2) Original homepage Emerald Pullquote repeated a sentence verbatim from the Ochre lead card. Candidate replacements documented in Faculty Notes: Option A1 Hilton Kelley, Option A2 Arturo Limón (currently featured on /homepage-concept/), Option A3 Klee Benally, Option B4 Christopher Sellers Witness Seminar essay, or Option C6 Oxfam Climate Justice.',
				'3) Sky Blue homepage card cites "asbestos mines", though the site’s published mining case studies are coal (Camberwell) and uranium (Navajo Nation). Confirm whether to update to "coal and uranium mines" (already updated on /homepage-concept/).'
			],
			recommendedAction: 'Confirm approval of the redesign homepage, final emerald pullquote choice, and "coal and uranium mines" wording.'
		},

		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 2 — HIGH (AMBER)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p2-li-student-storymaps',
			priority: 'p2',
			category: 'Long Island Study',
			owner: 'Student / RA',
			report: 'Unfinished Components Audit',
			title: 'Long Island Communities Compared (HIS 396.03): Add Student StoryMaps & Histories',
			summary: 'All 6 town comparison pages currently show only identical boilerplate map instructions and GIS embeds — none include student-authored town essays or final StoryMaps yet.',
			pages: [
				'/long-island-communities-compared/',
				'/bellport-north-bellport/',
				'/port-jefferson-port-jefferson-station/',
				'/dix-hills-wyandanch/',
				'/huntington-huntington-station/',
				'/hempstead-garden-city/',
				'/sewanhaka-central-high-school-district/'
			],
			details: [
				'The overview page explains student teams researched 6 Long Island community pairs and produced final StoryMaps.',
				'Each of the 6 town pages currently repeats the same ~770-word GIS assignment instructions without the completed student narrative or StoryMap embed.',
				'Technical note (handled by web team): restoring the missing "Key-to-Zoning-in-1970-IMG_2719-scaled.jpeg" legend image across all 6 pages can be automated once approved.'
			],
			recommendedAction: 'Collect finalized student StoryMap embed URLs and brief town summaries for each of the 6 community pairs (and confirm whether to keep or trim the boilerplate assignment instructions).'
		},
		{
			id: 'p2-wyandanch-chart-parity',
			priority: 'p2',
			category: 'Long Island Study',
			owner: 'Faculty + Web',
			report: 'Unfinished Components Audit',
			title: 'All Population Charts Page: Missing Wyandanch CDP & Garden City South Parity',
			summary: 'The master /all-population-charts/ directory omits Wyandanch CDP (present on /dix-hills-wyandanch/), while Garden City South CDP appears on the master page but not /hempstead-garden-city/.',
			pages: ['/all-population-charts/', '/dix-hills-wyandanch/', '/hempstead-garden-city/'],
			details: [
				'/all-population-charts/ lists 16 communities alphabetically, skipping Wyandanch CDP.',
				'Garden City South CDP is included in /all-population-charts/ (16 charts) but not embedded on /hempstead-garden-city/.'
			],
			recommendedAction: 'Confirm whether Wyandanch CDP should be added to /all-population-charts/ (making 17 charts) and whether Garden City South belongs on /hempstead-garden-city/.'
		},
		{
			id: 'p2-pa-city-council-date',
			priority: 'p2',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Port Arthur City Council Presentation (May 19, 2026): Blank "Transcript Date" & Intro',
			summary: 'Page displays an empty "Transcript Date" label and jumps directly into 128 timestamps without a short introductory paragraph.',
			pages: ['/port-arthur-texas-witness-seminar-ii/'],
			details: [
				'Visible field "Transcript Date" has nothing filled in after it.',
				'A 2–3 sentence contextual intro explaining the May 19, 2026 Port Arthur City Council presentation of the 2025 Community Survey will help students and public readers.'
			],
			recommendedAction: 'Provide the transcript date (or approve removing the blank field) and supply a brief introductory paragraph.'
		},
		{
			id: 'p2-assignments-pa-series',
			priority: 'p2',
			category: 'Placeholders & Blank Sections',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Assignments Hub & Port Arthur Module: Empty Oral History Section, Stale Due Date & Missing Part 2',
			summary: '/assignments/ has an empty "Oral History: Analyzing and Doing" heading, and the Port Arthur assignment carries a past-semester due date with no Part 2.',
			pages: [
				'/assignments/',
				'/environmental-and-climate-inequality-in-a-petrochemical-city-port-arthur-texas/',
				'/part-1-jim-crow-roots-of-port-arthurs-environmental-inequalities/'
			],
			details: [
				'/assignments/: "Oral History: Analyzing and Doing" heading has zero links or prompts underneath.',
				'Port Arthur module introduces "This series of assignments..." and labels "Part 1 (due March 25th)" — still shows a semester-specific due date and has no Part 2.',
				'Typos to fix: "Sacrific Zones" → "Sacrifice Zones" and "neigborhoods" → "neighborhoods".'
			],
			recommendedAction: 'Add Oral History assignment links (or remove the blank heading), remove the stale March 25th due date, confirm whether Part 2 is planned, and approve the spelling fixes.'
		},
		{
			id: 'p2-li-waste-and-landfills',
			priority: 'p2',
			category: 'Long Island Study',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Long Island Waste Facilities & Landfills: Missing Framing Text & 4 Unlinked Callouts',
			summary: '/long-island-waste-disposal-facilities/ has only 4 words of text, and /landfills-on-long-island-active-and-inactive/ has 4 unlinked metadata references.',
			pages: ['/long-island-waste-disposal-facilities/', '/landfills-on-long-island-active-and-inactive/'],
			details: [
				'Waste Disposal Facilities contains only "Active Landfills and Incinerators" above the ArcGIS map — no data sources, legend explanation, or context.',
				'Landfills on Long Island contains 4 plain unlinked text labels copied from ArcGIS metadata: "Types Of Solid Waste Landfills In New York State", "Active Landfills", "Metadata Link", and "active landfills / inactive landfills".'
			],
			recommendedAction: 'Add a short source/legend paragraph to Waste Disposal Facilities and supply the intended NYS DEC URLs for the 4 metadata callouts on the Landfills page.'
		},
		{
			id: 'p2-oral-history-bios',
			priority: 'p2',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty / Author',
			report: 'Unfinished & Media Audits',
			title: '6 Oral History & Case Pages Missing Introductions & Speaker Bios',
			summary: 'Cheryl, Deirdre, Hiroko Goto, Klee Benally, Navajo Country (Jennifer Thurston), and Fukushima pages lack introductory prose, dates, and full speaker bios.',
			pages: [
				'/cheryl-oral-history/',
				'/deirdre-oral-history/',
				'/hiroko-goto-oral-history/',
				'/klee-benally-oral-history/',
				'/navajo-country/',
				'/fukushima/'
			],
			details: [
				'Cheryl (5 clips) and Deirdre (15 clips): no last names, affiliations, recording dates, or Hunter/Latrobe Valley framing text.',
				'Hiroko Goto (22 clips) and Klee Benally (34 clips): only the speaker’s name appears above the video/transcript block.',
				'Navajo Country (/navajo-country/): only "Jennifer Thurston" appears above the 14-clip video with no bio or uranium-mining introduction.',
				'Fukushima (/fukushima/): displays only "Activists’ Stories / Hiroko Goto" and a bare YouTube video with no essay or transcript (while /hiroko-goto-oral-history/ has the 22-clip searchable version).'
			],
			recommendedAction: 'Write 1-paragraph contextual introductions (and confirm full names/roles where appropriate for privacy) for all 6 pages; decide whether /fukushima/ should merge into or prominently introduce /hiroko-goto-oral-history/.'
		},
		{
			id: 'p2-pa-survey-credits-draft',
			priority: 'p2',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Unfinished Components Audit',
			title: 'Port Arthur Community Survey (2025): Surveyor Credits & "Revised Draft" PDF',
			summary: 'Survey page lists "Lyric and Marie" without last names and embeds a PDF still labeled "Revised Draft".',
			pages: ['/what-do-residents-think-about-living-in-port-arthur-a-survey/'],
			details: [
				'Surveyors are credited only by first names ("Lyric and Marie").',
				'Embedded/downloadable white paper filename and label still read: "Revised Draft of White Paper on Survey Results completed 6-29-2026".'
			],
			recommendedAction: 'Confirm full credit names for Lyric and Marie (if desired) and whether a finalized non-draft PDF is ready to replace the Revised Draft.'
		},
		{
			id: 'p2-epa-2025-takedowns',
			priority: 'p2',
			category: 'Broken Maps & Links',
			owner: 'Faculty Decision',
			report: 'Link & Iframe Audit',
			title: 'EPA 2025 Takedowns: 60 Dead epa.gov Links Across NEJAC Primary Source Pages',
			summary: 'All 60 epa.gov/faca/ and epa.gov/environmentaljustice/ links on the two NEJAC pages now return HTTP 404 after 2025 EPA web removals.',
			pages: ['/nejac-recommendation-reports/', '/primary-sources-nejac-meetings/'],
			details: [
				'56 dead EPA links on /nejac-recommendation-reports/ and 4 dead EPA links on /primary-sources-nejac-meetings/.',
				'Both pages already note they were mirrored from epa.gov on March 20, 2025.',
				'Good news: Stony Brook’s resurrected interactive NEJAC Recommendations viewer (/search-individual-nejac-recommendations/) and EJ-EPA Search (/primary-sources-ej-search/) are 100% live.'
			],
			recommendedAction: 'Decide whether to leave the original epa.gov URLs as historical provenance with a prominent archive note, OR append Internet Archive (Wayback Machine) mirror links alongside each report.'
		},
		{
			id: 'p2-17-dead-links-nyrcr',
			priority: 'p2',
			category: 'Broken Maps & Links',
			owner: 'Student / RA',
			report: 'Link & Iframe Audit',
			title: '17 Permanently Dead External Links & 6 Redirected stormrecovery.ny.gov PDFs',
			summary: 'After automatically fixing 34 certain broken URLs, 17 permanently dead third-party links and 6 NY Rising (NYRCR) PDF redirects need editorial replacement choices.',
			pages: [
				'/mapping-sandys-inequalities/bibliography/',
				'/mapping-sandys-inequalities/town-case-histories/',
				'/pfas-a-new-pollutant-uncovered-in-suffolk-county-new-york/',
				'/the-witness-seminar-as-applied-to-the-history-of-industrial-communities/',
				'/coal-mining-camberwell/',
				'/front-page/avalos-y-su-fundidora-general/',
				'/cumultative-risks-and-impacts/',
				'/concrete-precedents-and-possibilities-for-refineries-to-better-address-community-priorities/'
			],
			details: [
				'Ready-to-approve candidates: ITRC PFAS Fact Sheet (2022 edition available), Prof. Arthur McIvor bio (Strathclyde Archives HTTP 200), NSW Upper Hunter air quality portal.',
				'Dead news/org links needing Wayback Machine links or removal: 2 Newsday articles, Time Nation, NY Daily News, Nature Conservancy Mastic Beach, USACE Bayville fact sheet, 2 Milenio 2015 articles, UAEMex PDF, Australian Mining, AEP CEQA PDF, EnergyHire job board.',
				'6 NY Storm Recovery PDFs (Bayville, Long Beach, Rockaway East, Mastic Beach, Coney Island, APA 6) now redirect generically to hcr.ny.gov/resilient-homes-and-communities and have an incomplete TLS cert on stormrecovery.ny.gov.'
			],
			recommendedAction: 'Have an RA verify direct hcr.ny.gov PDF URLs and approve Wayback Machine / candidate replacements listed in reports/link-and-iframe-audit.md.'
		},

		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 3 — MEDIUM (COBALT)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p3-private-google-sheets',
			priority: 'p3',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty / Author',
			report: 'Faculty Notes & Link Audit',
			title: 'Private Chronology Google Sheets (El Paso & Ávalos): Confirm Completeness',
			summary: 'Both timelines currently work using written page chronologies (33 events for Ávalos, 21 for El Paso), because the original Google Sheets require private Google sign-in.',
			pages: [
				'/front-page/el-paso-and-its-smelter-overview-and-chronology/',
				'/front-page/avalos-y-su-fundidora-general/'
			],
			details: [
				'Minatitlán’s public Google Sheet imported completely (40 events).',
				'El Paso and Ávalos Google Sheets redirect to accounts.google.com login walls.'
			],
			recommendedAction: 'Share view access (or export CSVs) for the El Paso and Ávalos chronology Sheets if they contain additional events or archival photographs not present in the written page lists.'
		},
		{
			id: 'p3-11-missing-portraits',
			priority: 'p3',
			category: 'Media & Archive',
			owner: 'Faculty / Author',
			report: 'Faculty Notes & Unfinished Audit',
			title: '11 Missing Legacy Speaker Portraits (404 Since 2015–2016)',
			summary: 'Eleven accented-filename speaker portraits were missing on the old Stony Brook server, leaving portrait gaps across ~100 Ávalos clips and ~27 El Paso clips.',
			pages: [
				'/avalos-seminario-testigo-i-espanol/',
				'/avalos-seminario-testigo-ii-espanol/',
				'/el-paso-wittness-seminar-i/',
				'/minatitlan-general/'
			],
			details: [
				'Missing speaker headshots: Arturo Limón, Carlos Manuel Zaldívar Pérez (×2), Cecilia Valles Aragón, Daniel López, Ezequiel López, Fernando Castañón, Joe Piñon, Luis Oscar Rodríguez Andriani, Luz Helena Sanín, Renato Vázquez.',
				'Broken image icons are already cleanly suppressed on the rebuilt site, so no ugly broken images appear.'
			],
			recommendedAction: 'Check faculty archive drives (or grab clean video frame stills from the YouTube recordings) if you would like to restore portraits for these 11 speakers.'
		},
		{
			id: 'p3-avalos-duplicate-sparse',
			priority: 'p3',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Incomplete Duplicate Ávalos Seminar I (12 vs. 322 Clips) & Very Sparse Subpages',
			summary: '/avalos-witness-seminar-i/ holds only 12 clips (vs. 322 on the full Spanish page), and 6 thematic/role subpages have only 1–3 clips each.',
			pages: [
				'/avalos-witness-seminar-i/',
				'/avalos-seminario-testigo-i-espanol/',
				'/avalos-miembros-de-la-comunidad/',
				'/avalos-guardando-silencio/',
				'/keeping-things-quiet-4/',
				'/port-arthur-keeping-things-quiet/'
			],
			details: [
				'/avalos-witness-seminar-i/ has only 12 clips (all missing thumbnails) vs. /avalos-seminario-testigo-i-espanol/ (322 clips).',
				'Sparse role/theme subpages: Ávalos Miembros de la Comunidad (1 clip), Ávalos Guardando Silencio (2 clips), Minatitlán Keeping Things Quiet (2 clips), Port Arthur Keeping Things Quiet (3 clips), Minatitlán Managers (3 clips), Minatitlán Env./Health Profs (3 clips).'
			],
			recommendedAction: 'Decide whether to retire/redirect /avalos-witness-seminar-i/ to /avalos-seminario-testigo-i-espanol/ (or complete it as an English edition) and review whether additional seminar clips should be tagged into the 1–3 clip subpages.'
		},
		{
			id: 'p3-4city-seminar-matrix',
			priority: 'p3',
			category: 'Oral Histories & Seminars',
			owner: 'Faculty Decision',
			report: 'Unfinished Components Audit',
			title: '4-City Witness Seminar Completeness Gaps (Missing Roles & Ávalos English)',
			summary: 'Port Arthur is 100% complete across all roles/themes, while El Paso, Ávalos (EN & ES), and Minatitlán have unpopulated role categories.',
			pages: ['/the-witness-seminar-as-applied-to-the-history-of-industrial-communities/'],
			details: [
				'Government Officials: complete for Port Arthur; empty/missing for El Paso, Ávalos, and Minatitlán.',
				'Ávalos English (EN): all 4 thematic subpages and all role subpages are empty (Spanish ES editions are complete).',
				'El Paso: Environmental & Health Professionals missing; Non-Local Activists empty.',
				'Minatitlán: Local Activists and Other Local Community Members missing.',
				'Press / La Prensa: empty for Ávalos (both ES & EN).'
			],
			recommendedAction: 'Decide which cross-city categories are permanently out of scope (so menus stay clean) versus active priorities for future student/RA clip curation.'
		},
		{
			id: 'p3-mangled-quotes-pa',
			priority: 'p3',
			category: 'Oral Histories & Seminars',
			owner: 'Student / RA',
			report: 'Unfinished Components Audit',
			title: '15 Witness Seminar Clips With Mangled Triple/Quadruple Quotation Marks',
			summary: 'Five Port Arthur role/theme pages contain 15 transcript excerpts with stray repeated quotation marks (“””).',
			pages: [
				'/port-arthur-government-officials/',
				'/port-arthur-workers-and-unions-in-local-industry/',
				'/port-arthur-professionals-in-environmental-health-and-related-fields-local/',
				'/port-arthur-activists-local/',
				'/port-arthur-coming-to-know-2/'
			],
			details: [
				'Affected counts: Government Officials (×5), Workers & Unions (×5), Env. & Health Professionals (×3), Activists Local (×1), Coming to Know (×1).'
			],
			recommendedAction: 'Approve an automated cleanup pass (or RA edit) to normalize quotation marks across these 15 clips.'
		},
		{
			id: 'p3-empty-planned-and-junk',
			priority: 'p3',
			category: 'Media & Archive',
			owner: 'Faculty Decision',
			report: 'Faculty Notes & Unfinished Audit',
			title: '7 Planned-But-Empty WordPress Pages & 5 Legacy Junk Stubs (Delete vs. Author)',
			summary: 'Seven planned pages had titles with 0 words in the old site (excluded from nav), plus 5 test/junk drafts that can be permanently deleted.',
			pages: ['/site-map/', '/other-disciplinary-perspective-2/'],
			details: [
				'Empty planned pages: "Looking for Climate Change in Long Island’s Weather" (created 3× blank), "Superfund Sites on Long Island: Assignment", "PFAS Contamination Sites in Suffolk–Their Stories", "Oral Histories" master page, "Hiroshima / Nagasaki", "Other Disciplinary Perspectives" (and thin 18-word /other-disciplinary-perspective-2/), and "Camberwell – Activists’ Stories".',
				'Legacy junk/test drafts to confirm for deletion: /testimonials-by-theme/ ("dfff"), /welcome/, /block-test-page/, /6595-2/, and duplicate draft /first-street-climate-risks-for-long-island-communities/.'
			],
			recommendedAction: 'Confirm which of the 7 planned topics are active upcoming projects vs. retired, and approve permanent deletion of the 5 test/junk stubs.'
		},
		{
			id: 'p3-ezproxy-links',
			priority: 'p3',
			category: 'Broken Maps & Links',
			owner: 'Faculty Decision',
			report: 'Link & Iframe Audit',
			title: '10 Stony Brook Library EZProxy ProQuest Links (Login Wall for Non-SBU Readers)',
			summary: 'Ten bibliography and case-history citations route through Stony Brook’s campus Shibboleth proxy, blocking public readers.',
			pages: ['/mapping-sandys-inequalities/bibliography/', '/mapping-sandys-inequalities/town-case-histories/'],
			details: [
				'We already fixed the 3 broken TLS ".com." typos in the SBU proxy URLs and unwrapped the 1 public JSTOR link.',
				'The 10 ProQuest Newsday/newspaper DocView links require Stony Brook NetID authentication.'
			],
			recommendedAction: 'Decide whether to keep the SBU EZProxy links for enrolled Stony Brook students (perhaps adding an "[SBU Login]" note) or swap any publicly available articles to open publisher URLs.'
		},

		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 4 — POLISH (EMERALD)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p4-display-title-typos',
			priority: 'p4',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Faculty Content Revision Notes',
			title: 'Approve Fixing 5 Legacy Display Title & Menu Typos',
			summary: 'Five visible page titles / labels contain spelling typos that can be corrected without changing URL slugs or breaking bookmarks.',
			pages: [
				'/beamont-port-arthur-texas-and-the-petrochemical-industry/',
				'/navajo-country/',
				'/testigos-por-thema-2/',
				'/avalos-seminario-testigo-i-espanol/',
				'/sewanhaka-central-high-school-district/'
			],
			details: [
				'"Beamont-Port Arthur, Texas..." → "Beaumont–Port Arthur, Texas..."',
				'"Uranimum Mining in Navajo Country..." → "Uranium Mining in Navajo Country..."',
				'"Testigos por Thema" → "Testigos por Tema"',
				'"Avalos Semanario Testigo I / II" → "Avalos Seminario Testigo I / II"',
				'"Sewanaka School District" → "Sewanhaka School District"'
			],
			recommendedAction: 'Give one-line sign-off to correct all 5 display titles (keeping existing URL slugs intact to preserve external citations).'
		},
		{
			id: 'p4-heading-wrapped-prose',
			priority: 'p4',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty + Web',
			report: 'Unfinished Components Audit',
			title: 'Fix Heading-Wrapped Essays & Garbled PDF Paste Across 3 Scholarly Pages',
			summary: 'Long multi-paragraph essays were accidentally styled inside <h2>/<h4> tags, and Environmental Justice contains a garbled OCR bibliography paste.',
			pages: [
				'/our-publication-on-environmental-narratives/',
				'/coal-mining-camberwell/',
				'/enviormental-justice/'
			],
			details: [
				'/our-publication-on-environmental-narratives/: 5,961-character essay wrapped in a single <h2>; 4 El Paso/Chihuahua seminar headings at bottom are unlinked plain text.',
				'/coal-mining-camberwell/: 953-character paragraph wrapped in an <h4>; raw unformatted URLs pasted inline in body prose.',
				'/enviormental-justice/: Garbled PDF paste reading "An Annotated Bibliogr Bibliography and Gener Aphy and General Overview, Focusing on U.S. Liter Ocusing on U.S. Literature, 1996-2002" + raw Google Scholar redirect URL.'
			],
			recommendedAction: 'Approve reformatting heading-wrapped paragraphs to clean body text, linking the 4 seminar dates, and cleaning the garbled bibliography citation.'
		},
		{
			id: 'p4-copyedit-sweep',
			priority: 'p4',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Unfinished & Faculty Notes',
			title: 'Copy-Edit Sweep: Duplicated Words, Typos & Open Date Range Across 5 Pages',
			summary: 'Quick editorial cleanup of minor typos and doubled words spotted during the full-site audit.',
			pages: [
				'/about/',
				'/primary-sources-ej-search/',
				'/mapping-sandys-inequalities/town-case-histories/',
				'/long-island-communities-compared/',
				'/by-method/'
			],
			details: [
				'/about/: "The witness seminars seminars were supported..." and "Environmental Protect Agency’s".',
				'/primary-sources-ej-search/: Open-ended range "National Environmental Justice Advisory Council Reports and Recommendations, 2014-." (confirm closing year, e.g., 2014–2024).',
				'/mapping-sandys-inequalities/town-case-histories/: Doubled words "after after" and "and and".',
				'/long-island-communities-compared/: "pusheds for racial justice", "Sewanhaka Central Hight School District", "Stories of Environmental and Climate and Justice".',
				'/by-method/: "on this websites".'
			],
			recommendedAction: 'Approve batch copy-editing of all 5 pages and confirm the closing year for the NEJAC date range.'
		},
		{
			id: 'p4-21-uncertain-media',
			priority: 'p4',
			category: 'Media & Archive',
			owner: 'Student / RA',
			report: 'Media Library Audit',
			title: 'Media Library Review: 21 Uncertain / Unlabeled Assets (Including 5 Unused Audio Clips)',
			summary: '186 of 207 Media Library assets were clearly verified; 21 items lack provenance, photographer credits, or context (including 5 opaque unused audio files).',
			pages: ['/enviormental-justice/', '/mapping-sandys-inequalities/introduction/'],
			details: [
				'5 opaque unused audio clips in Media Library: ME025.mp3, TX048clip.mp3, NY045.mp3, file_example_MP3_700KB.mp3, and 2024_11_10_09_52_15-1.m4a (85 MB!). Confirm if safe to archive/delete.',
				'4 live photos missing exact date/street/photographer credits: NC-pig-farm-wastes.jpg, sandy-flooding-in-NYC-chinatown.jpg, coast-guard-flyover-of-Long-Island-after-Sandy.jpg, plus unused Earth-Climate-protest-in-DC.jpg and IMG_0093-scaled.jpg (El Paso cemetery name).',
				'Unused mystery graphics: Helmet.png (18 MB astronaut helmet), Gemini_Generated_Image_s8xryos8xryos8xr.png (AI rings), 6827_Screenshot-2025-10-16 (4 unlabeled Ávalos participants), 968_028.jpg (Appalachian MTR mine name), geo-red-scaled.jpg, EnvironmentBG1.jpg.',
				'Full 207-item catalog with descriptions is saved in reports/media-library-descriptions.md.'
			],
			recommendedAction: 'Review the 21 flagged assets in reports/media-library-descriptions.md: confirm credits for live photos and approve deleting unused test/mystery files (like the 85 MB unattached m4a and 18 MB Helmet.png) from WP Media.'
		}
	];

	// ── State Management (localStorage) ───────────────────────────────────────
	function getDefaultBaseUrl() {
		if (window.location.hostname && window.location.hostname.endsWith('.github.io')) {
			const segs = window.location.pathname.split('/').filter(Boolean);
			return segs.length > 0 ? `${window.location.origin}/${segs[0]}` : window.location.origin;
		}
		return 'http://envirodangers.ddev.site';
	}

	function loadState() {
		const fallbackBase = getDefaultBaseUrl();
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				return {
					statuses: parsed.statuses || {},
					notes: parsed.notes || {},
					customTasks: Array.isArray(parsed.customTasks) ? parsed.customTasks : [],
					baseUrl: typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim()
						? parsed.baseUrl.trim()
						: fallbackBase,
				};
			}
		} catch {
			// Fall back to clean defaults
		}
		return {
			statuses: {},
			notes: {},
			customTasks: [],
			baseUrl: fallbackBase,
		};
	}

	let state = loadState();
	let activePriority = 'all';
	let expandedIds = new Set();

	function saveState() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch {
			// Ignore quota issues in private browsing
		}
	}

	function getAllTasks() {
		return [...DEFAULT_TASKS, ...state.customTasks];
	}

	function getTaskStatus(id) {
		return state.statuses[id] || 'todo';
	}

	function getTaskNote(id) {
		return state.notes[id] || '';
	}

	function cleanBaseUrl() {
		return (state.baseUrl || getDefaultBaseUrl()).replace(/\/+$/, '');
	}

	function buildPageUrl(pagePath) {
		const p = String(pagePath || '/');
		if (/^https?:\/\//i.test(p)) return p;
		return cleanBaseUrl() + (p.startsWith('/') ? p : '/' + p);
	}

	function esc(str) {
		return String(str || '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	// ── DOM References ────────────────────────────────────────────────────────
	const taskListEl = document.getElementById('task-list');
	const emptyStateEl = document.getElementById('empty-state');
	const searchInput = document.getElementById('search-input');
	const categoryFilter = document.getElementById('category-filter');
	const statusFilter = document.getElementById('status-filter');
	const ownerFilter = document.getElementById('owner-filter');
	const sinkDoneToggle = document.getElementById('sink-done-toggle');
	const baseUrlInput = document.getElementById('base-url-input');
	const resultsLiveStatus = document.getElementById('results-live-status');
	const addDialog = document.getElementById('add-task-dialog');
	const addForm = document.getElementById('add-task-form');

	baseUrlInput.value = state.baseUrl;

	// ── Stats & Progress Bar ──────────────────────────────────────────────────
	function updateSummaryStats() {
		const all = getAllTasks();
		const counts = { all: all.length, p1: 0, p2: 0, p3: 0, p4: 0 };
		const openCounts = { p1: 0, p2: 0, p3: 0, p4: 0 };
		let done = 0;
		let inProg = 0;

		all.forEach((t) => {
			if (counts[t.priority] !== undefined) counts[t.priority]++;
			const st = getTaskStatus(t.id);
			if (st === 'done') done++;
			else {
				if (openCounts[t.priority] !== undefined) openCounts[t.priority]++;
				if (st === 'in-progress') inProg++;
			}
		});

		document.getElementById('count-all').textContent = String(counts.all);
		document.getElementById('count-p1').textContent = `${openCounts.p1}/${counts.p1}`;
		document.getElementById('count-p2').textContent = `${openCounts.p2}/${counts.p2}`;
		document.getElementById('count-p3').textContent = `${openCounts.p3}/${counts.p3}`;
		document.getElementById('count-p4').textContent = `${openCounts.p4}/${counts.p4}`;

		const pct = all.length ? Math.round((done / all.length) * 100) : 0;
		document.getElementById('stat-done-count').textContent = String(done);
		document.getElementById('stat-total-count').textContent = String(all.length);
		document.getElementById('progress-bar').setAttribute('aria-valuenow', String(pct));
		document.getElementById('progress-bar-fill').style.width = `${pct}%`;
		document.getElementById('progress-meta-text').textContent = `${pct}% resolved · ${inProg} in progress · ${all.length - done} remaining`;
	}

	// ── Filter & Sort Pipeline (Highest Priority Strictly at Top) ─────────────
	function getFilteredTasks() {
		const query = (searchInput.value || '').trim().toLowerCase();
		const cat = categoryFilter.value;
		const stFilter = statusFilter.value;
		const owner = ownerFilter.value;
		const sinkDone = sinkDoneToggle.checked;

		const filtered = getAllTasks().filter((task) => {
			const st = getTaskStatus(task.id);
			if (activePriority !== 'all' && task.priority !== activePriority) return false;
			if (cat !== 'all' && task.category !== cat) return false;
			if (owner !== 'all' && task.owner !== owner) return false;
			if (stFilter === 'open' && st === 'done') return false;
			if (stFilter === 'todo' && st !== 'todo') return false;
			if (stFilter === 'in-progress' && st !== 'in-progress') return false;
			if (stFilter === 'done' && st !== 'done') return false;

			if (query) {
				const haystack = [
					task.title,
					task.summary,
					task.category,
					task.owner,
					task.report,
					...(task.pages || []),
					...(task.details || []),
					task.recommendedAction || '',
					getTaskNote(task.id),
				]
					.join(' ')
					.toLowerCase();
				if (!haystack.includes(query)) return false;
			}
			return true;
		});

		// Always sort highest priority (p1 -> p2 -> p3 -> p4) at the top; optionally sink completed items to bottom
		filtered.sort((a, b) => {
			if (sinkDone) {
				const aDone = getTaskStatus(a.id) === 'done' ? 1 : 0;
				const bDone = getTaskStatus(b.id) === 'done' ? 1 : 0;
				if (aDone !== bDone) return aDone - bDone;
			}
			const rA = PRIORITY_META[a.priority]?.rank || 9;
			const rB = PRIORITY_META[b.priority]?.rank || 9;
			return rA - rB;
		});

		return filtered;
	}

	// ── Render Task Cards ─────────────────────────────────────────────────────
	function renderTaskCard(task) {
		const st = getTaskStatus(task.id);
		const isDone = st === 'done';
		const note = getTaskNote(task.id);
		const isExpanded = expandedIds.has(task.id);
		const pMeta = PRIORITY_META[task.priority] || PRIORITY_META.p2;
		const pages = Array.isArray(task.pages) ? task.pages : [];
		const details = Array.isArray(task.details) ? task.details : [];

		const pagesHtml = pages.length
			? `<div class="task-card__pages" aria-label="Affected website pages">
				${pages
					.map(
						(p) =>
							`<a class="page-pill" href="${esc(buildPageUrl(p))}" target="_blank" rel="noopener noreferrer">${esc(p)} ↗</a>`
					)
					.join('')}
			</div>`
			: '';

		const detailsListHtml = details.length
			? `<div class="detail-block">
				<h4>Audit Findings &amp; Details</h4>
				<ul class="detail-list">
					${details.map((d) => `<li>${esc(d)}</li>`).join('')}
				</ul>
			</div>`
			: '';

		const actionHtml = task.recommendedAction
			? `<div class="detail-block">
				<h4>Recommended Next Step</h4>
				<div class="detail-action-box">${esc(task.recommendedAction)}</div>
			</div>`
			: '';

		const deleteCustomBtn = task.isCustom
			? `<button type="button" class="btn-link-danger" data-delete-custom="${esc(task.id)}">Remove custom item</button>`
			: '';

		return `<article class="task-card task-card--${esc(task.priority)}${isDone ? ' is-done' : ''}" data-task-id="${esc(task.id)}">
			<div class="task-card__header">
				<div class="task-check-wrap">
					<input
						type="checkbox"
						class="task-check"
						id="chk-${esc(task.id)}"
						data-toggle-done="${esc(task.id)}"
						${isDone ? 'checked' : ''}
						aria-label="Mark '${esc(task.title)}' as done"
					/>
				</div>

				<div class="task-card__main">
					<div class="task-meta-row">
						<span class="badge badge--${esc(task.priority)}">${esc(pMeta.badge)}</span>
						<span class="badge badge--cat">${esc(task.category)}</span>
						<span class="badge badge--owner">${esc(task.owner)}</span>
						${task.report ? `<span class="badge badge--report">${esc(task.report)}</span>` : ''}
						${note ? '<span class="note-indicator">Note saved</span>' : ''}
					</div>
					<h3 class="task-card__title">${esc(task.title)}</h3>
					<p class="task-card__summary">${esc(task.summary)}</p>
					${pagesHtml}
				</div>

				<div class="task-card__controls">
					<select
						class="status-select"
						data-status-select="${esc(task.id)}"
						data-status="${esc(st)}"
						aria-label="Status for ${esc(task.title)}"
					>
						<option value="todo" ${st === 'todo' ? 'selected' : ''}>To Review</option>
						<option value="in-progress" ${st === 'in-progress' ? 'selected' : ''}>In Progress</option>
						<option value="done" ${st === 'done' ? 'selected' : ''}>Approved / Done</option>
					</select>
					<button
						type="button"
						class="details-toggle-btn"
						data-toggle-details="${esc(task.id)}"
						aria-expanded="${isExpanded ? 'true' : 'false'}"
						aria-controls="details-${esc(task.id)}"
					>
						${isExpanded ? 'Hide Details ▲' : 'Details & Notes ▼'}
					</button>
				</div>
			</div>

			<div class="task-card__details" id="details-${esc(task.id)}" ${isExpanded ? '' : 'hidden'}>
				${detailsListHtml}
				${actionHtml}
				<div class="faculty-notes-wrap">
					<label for="note-${esc(task.id)}">Faculty Decision / Review Notes</label>
					<textarea
						id="note-${esc(task.id)}"
						class="faculty-notes-input"
						data-note-input="${esc(task.id)}"
						rows="2"
						placeholder="Record Prof. Sellers / Prof. Chambers decision, replacement link, or assigned student..."
					>${esc(note)}</textarea>
					<div class="detail-footer-row">
						<span class="saved-hint" id="saved-${esc(task.id)}">${note ? 'Saved locally in browser' : ''}</span>
						${deleteCustomBtn}
					</div>
				</div>
			</div>
		</article>`;
	}

	function render() {
		updateSummaryStats();
		const tasks = getFilteredTasks();
		const sinkDone = sinkDoneToggle.checked;

		if (tasks.length === 0) {
			taskListEl.innerHTML = '';
			emptyStateEl.hidden = false;
			resultsLiveStatus.textContent = 'Showing 0 matching items.';
			return;
		}

		emptyStateEl.hidden = true;
		resultsLiveStatus.textContent = `Showing ${tasks.length} ${tasks.length === 1 ? 'item' : 'items'} sorted by highest priority first.`;

		// Group cleanly with visual color-coded tier headers
		let html = '';
		let lastGroup = '';

		tasks.forEach((task) => {
			const isDone = getTaskStatus(task.id) === 'done';
			const groupKey = sinkDone && isDone ? 'done' : task.priority;

			if (groupKey !== lastGroup) {
				lastGroup = groupKey;
				if (groupKey === 'done') {
					html += `<div class="tier-divider tier-divider--done"><h2>Completed / Approved Items</h2></div>`;
				} else {
					const meta = PRIORITY_META[groupKey];
					html += `<div class="tier-divider tier-divider--${esc(groupKey)}"><h2>${esc(meta.heading)}</h2></div>`;
				}
			}

			html += renderTaskCard(task);
		});

		taskListEl.innerHTML = html;
	}

	// ── Event Delegation ──────────────────────────────────────────────────────
	document.querySelectorAll('[data-priority-filter]').forEach((btn) => {
		btn.addEventListener('click', () => {
			activePriority = btn.getAttribute('data-priority-filter');
			document.querySelectorAll('[data-priority-filter]').forEach((b) => {
				const selected = b === btn;
				b.classList.toggle('is-selected', selected);
				b.setAttribute('aria-pressed', selected ? 'true' : 'false');
			});
			render();
		});
	});

	searchInput.addEventListener('input', render);
	categoryFilter.addEventListener('change', render);
	statusFilter.addEventListener('change', render);
	ownerFilter.addEventListener('change', render);
	sinkDoneToggle.addEventListener('change', render);

	baseUrlInput.addEventListener('change', () => {
		const val = baseUrlInput.value.trim();
		state.baseUrl = val || getDefaultBaseUrl();
		baseUrlInput.value = state.baseUrl;
		saveState();
		render();
	});

	taskListEl.addEventListener('change', (e) => {
		const chk = e.target.closest('[data-toggle-done]');
		if (chk) {
			const id = chk.getAttribute('data-toggle-done');
			state.statuses[id] = chk.checked ? 'done' : 'todo';
			saveState();
			render();
			return;
		}
		const sel = e.target.closest('[data-status-select]');
		if (sel) {
			const id = sel.getAttribute('data-status-select');
			state.statuses[id] = sel.value;
			saveState();
			render();
		}
	});

	taskListEl.addEventListener('input', (e) => {
		const ta = e.target.closest('[data-note-input]');
		if (!ta) return;
		const id = ta.getAttribute('data-note-input');
		state.notes[id] = ta.value;
		saveState();
		const hint = document.getElementById(`saved-${id}`);
		if (hint) hint.textContent = ta.value.trim() ? 'Saved locally in browser' : '';
	});

	taskListEl.addEventListener('click', (e) => {
		const toggleBtn = e.target.closest('[data-toggle-details]');
		if (toggleBtn) {
			const id = toggleBtn.getAttribute('data-toggle-details');
			if (expandedIds.has(id)) expandedIds.delete(id);
			else expandedIds.add(id);
			render();
			return;
		}
		const delBtn = e.target.closest('[data-delete-custom]');
		if (delBtn) {
			const id = delBtn.getAttribute('data-delete-custom');
			if (window.confirm('Remove this custom review item from the checklist?')) {
				state.customTasks = state.customTasks.filter((t) => t.id !== id);
				delete state.statuses[id];
				delete state.notes[id];
				expandedIds.delete(id);
				saveState();
				render();
			}
		}
	});

	// Bulk Controls
	document.getElementById('expand-all-btn').addEventListener('click', () => {
		getFilteredTasks().forEach((t) => expandedIds.add(t.id));
		render();
	});

	document.getElementById('collapse-all-btn').addEventListener('click', () => {
		expandedIds.clear();
		render();
	});

	function resetFilters() {
		activePriority = 'all';
		searchInput.value = '';
		categoryFilter.value = 'all';
		statusFilter.value = 'all';
		ownerFilter.value = 'all';
		document.querySelectorAll('[data-priority-filter]').forEach((b) => {
			const isAll = b.getAttribute('data-priority-filter') === 'all';
			b.classList.toggle('is-selected', isAll);
			b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
		});
		render();
	}

	document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
	document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

	document.getElementById('reset-progress-btn').addEventListener('click', () => {
		if (window.confirm('Clear all saved checkboxes, statuses, custom items, and faculty notes in this browser?')) {
			state = { statuses: {}, notes: {}, customTasks: [], baseUrl: state.baseUrl };
			expandedIds.clear();
			saveState();
			render();
		}
	});

	// ── Add Custom Task Modal ─────────────────────────────────────────────────
	document.getElementById('open-add-modal-btn').addEventListener('click', () => {
		addForm.reset();
		if (typeof addDialog.showModal === 'function') addDialog.showModal();
		document.getElementById('new-title').focus();
	});

	function closeAddModal() {
		if (addDialog.open) addDialog.close();
	}

	document.getElementById('close-add-modal-btn').addEventListener('click', closeAddModal);
	document.getElementById('cancel-add-modal-btn').addEventListener('click', closeAddModal);

	addForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const fd = new FormData(addForm);
		const title = String(fd.get('title') || '').trim();
		const summary = String(fd.get('summary') || '').trim();
		if (!title || !summary) return;

		const pageRaw = String(fd.get('pagePath') || '').trim();
		const newItem = {
			id: 'custom-' + Date.now(),
			priority: String(fd.get('priority') || 'p2'),
			category: String(fd.get('category') || 'Editorial & Fact-Checks'),
			owner: String(fd.get('owner') || 'Faculty / Author'),
			report: 'Custom Faculty Item',
			title,
			summary,
			pages: pageRaw ? pageRaw.split(',').map((s) => s.trim()).filter(Boolean) : [],
			details: [],
			recommendedAction: String(fd.get('recommendedAction') || '').trim(),
			isCustom: true,
		};

		state.customTasks.unshift(newItem);
		expandedIds.add(newItem.id);
		saveState();
		closeAddModal();
		render();
	});

	// ── Export Markdown / Export JSON / Import JSON / Print ───────────────────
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
		const all = getAllTasks().slice().sort((a, b) => PRIORITY_META[a.priority].rank - PRIORITY_META[b.priority].rank);
		const today = new Date().toISOString().slice(0, 10);
		const doneCount = all.filter((t) => getTaskStatus(t.id) === 'done').length;
		const lines = [
			`# Envirodangers 2027 — Faculty Content Review Summary (${today})`,
			'',
			`**Progress:** ${doneCount} / ${all.length} resolved`,
			`**Preview Base URL:** ${cleanBaseUrl()}`,
			'',
		];

		['p1', 'p2', 'p3', 'p4'].forEach((pKey) => {
			const group = all.filter((t) => t.priority === pKey);
			if (!group.length) return;
			lines.push(`## ${PRIORITY_META[pKey].heading}`, '');
			group.forEach((t) => {
				const st = getTaskStatus(t.id);
				const mark = st === 'done' ? 'x' : st === 'in-progress' ? '~' : ' ';
				const statusTxt = st === 'done' ? 'Done' : st === 'in-progress' ? 'In Progress' : 'To Review';
				lines.push(`- [${mark}] **${t.title}** _(${statusTxt} · ${t.owner} · ${t.category})_`);
				lines.push(`  - ${t.summary}`);
				if (t.pages && t.pages.length) {
					lines.push(`  - Pages: ${t.pages.map((p) => buildPageUrl(p)).join(', ')}`);
				}
				const note = getTaskNote(t.id).trim();
				if (note) {
					lines.push(`  - **Faculty Note:** ${note}`);
				}
			});
			lines.push('');
		});

		downloadFile(`envirodangers-faculty-review-${today}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
	});

	document.getElementById('export-json-btn').addEventListener('click', () => {
		const today = new Date().toISOString().slice(0, 10);
		downloadFile(
			`envirodangers-faculty-review-backup-${today}.json`,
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
				state = {
					statuses: parsed.statuses || {},
					notes: parsed.notes || {},
					customTasks: Array.isArray(parsed.customTasks) ? parsed.customTasks : [],
					baseUrl: parsed.baseUrl || state.baseUrl,
				};
				baseUrlInput.value = state.baseUrl;
				saveState();
				render();
				window.alert('Faculty review backup loaded successfully.');
			} catch {
				window.alert('Could not read that JSON backup file. Please select a valid backup exported from this app.');
			}
			e.target.value = '';
		};
		reader.readAsText(file);
	});

	document.getElementById('print-btn').addEventListener('click', () => {
		window.print();
	});

	// Initial render
	render();
})();
