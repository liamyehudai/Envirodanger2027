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

	const STORAGE_KEY = 'envirodangers_faculty_review_v2';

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
			id: 'p1-storymaps-alt-text-and-dup',
			priority: 'p1',
			category: 'Broken Maps & Links',
			owner: 'Faculty / Author',
			report: 'ADA Title II & ArcGIS Audit',
			title: 'Port Arthur ArcGIS StoryMaps (9 Chapters): Fix Individual ADA Issues in Esri & Confirm Duplicate "(Copy) (Copy)" Embed on Assignment 1',
			summary: 'Full node-by-node audit of Oil’s History and Impacts in Port Arthur (1504468681ff4b71b1e24dfaa4cc6604, Cover + ?item=1 through ?item=9) found 454 individual author-fixable ADA items inside Stony Brook ArcGIS account 100307566_StonyBrook — plus a duplicate draft embed on Assignment 1.',
			companionLink: {
				label: 'Open Port Arthur StoryMaps Individual ADA Fixes Checklist (454 Fixes across 9 Chapters) →',
				href: '../storymap-ada-audit/'
			},
			pages: [
				'/beamont-port-arthur-texas-and-the-petrochemical-industry/',
				'/oils-history-and-impacts-in-port-arthur/',
				'/environmental-and-climate-inequality-in-a-petrochemical-city-port-arthur-texas/',
				'/part-1-jim-crow-roots-of-port-arthurs-environmental-inequalities/',
				'/storymaps/'
			],
			details: [
				'Dedicated item-by-item checklist live at /storymap-ada-audit/ — filterable by chapter (Collection Cover + Items 1–9) and issue type, with ArcGIS image thumbnails and 1-click Copy buttons for suggested alt text.',
				'Breakdown across the 9 chapters (1504468681ff4b71b1e24dfaa4cc6604): 147 of 149 images missing alt text (+ 1 typo "Afred Dominic"), 116 interactive maps/swipes/express maps missing alt text (including raw GIS filename captions like CountyAndCities, RedidLandUseMap, LEFT/RIGHT, RacialDemog), 7 YouTube videos needing reviewed captions or text description (6 Witness Seminar clips with ASR auto-captions only + Item 7 Harvey flood time-lapse with 0 captions), 52 heading/list/table semantic issues (including Item 3’s 1936 Voter Rolls empty <th> cell & "1.036" typo, and Item 9’s 8 pasted ● Unicode bullets), and 14 confirmed dead external links (404/500/2025 federal NCA5 takedowns).',
				'Duplicate draft spotted on Assignment 1 (/part-1-jim-crow-roots-of-port-arthurs-environmental-inequalities/): Embed #2 points to c4ec26532b4d4359a532f2eec4498de4, titled "(Copy) (Copy) Accumulating Impacts up to 1960s" in ArcGIS Online — confirm whether to remove it or replace it with the intended chapter.',
				'WordPress-side wrapper titles, plain-language chapter summaries, and full-screen links are already completed in the repo (see /ada-summary/ and docs/arcgis-ada-eeaap.md).'
			],
			recommendedAction: 'Use the Port Arthur StoryMaps Individual ADA Fixes Checklist (../storymap-ada-audit/) while logged into Stony Brook ArcGIS StoryMaps (100307566_StonyBrook) to check off each chapter’s fixes, and tell Liam whether to remove or replace the duplicate "(Copy) (Copy)" embed on Assignment 1.'
		},
		{
			id: 'p2-port-arthur-2026-pdf-word-export',
			priority: 'p2',
			category: 'Media & Archive',
			owner: 'Faculty / Author',
			report: 'ADA Title II & PDF Audit',
			title: 'Port Arthur Survey White Paper (June 2026 Draft PDF): Re-Export Tagged PDF From Word Source (or Publish as Web Page)',
			summary: 'The live PDF embedded on /what-do-residents-think-about-living-in-port-arthur-a-survey/ (Revised-Draft-of-White-Paper-on-Survey-Results-completed-6-29-2026.pdf) was originally exported without Word tags; baseline structural tags, metadata, and bookmarks were added programmatically, but native Word heading/table/chart tags are recommended for this active 2026 report.',
			pages: ['/what-do-residents-think-about-living-in-port-arthur-a-survey/'],
			details: [
				'Unlike the December 2025 white paper (which retained native Word headings, 16 chart alt texts, and table scopes), the June 2026 revised draft PDF was saved as an untagged print/export PDF.',
				'Quickest fix (~10 minutes): open the June 2026 .docx in Microsoft Word, confirm Heading 1/2/3 styles + chart Alt Text, and use File → Save As → PDF ("Best for electronic distribution and accessibility") — or send the .docx to Liam to publish directly as a WCAG 2.1 AA WordPress page + tagged PDF download.'
			],
			recommendedAction: 'Re-export the June 2026 Port Arthur Survey White Paper from Microsoft Word as a Tagged PDF (or share the .docx so it can be published directly as an accessible web page alongside the PDF).'
		},
		{
			id: 'p2-arcgis-summaries-and-eeaap-review',
			priority: 'p2',
			category: 'Broken Maps & Links',
			owner: 'Faculty + Web',
			report: 'ADA Title II & ArcGIS Audit',
			title: 'ArcGIS Maps ADA Title II Review: Confirm Plain-Language Summaries, Data Tables & Accessibility Contact Email',
			summary: 'All 48 embedded ArcGIS maps now have distinct real titles & spatial takeaways, live-pulled accessible HTML tables + CSV downloads on the 4 point-map pages, a new /accessibility/ page, and an EEAAP doc (docs/arcgis-ada-eeaap.md) — ready for faculty accuracy check.',
			pages: [
				'/accessibility/',
				'/cancelled-environmental-justice-grants-epa-region-2/',
				'/landfills-on-long-island-active-and-inactive/',
				'/long-island-waste-disposal-facilities/',
				'/where-has-pfas-contamination-been-found/',
				'/mapping-sandys-inequalities/flooding-by-median-income/',
				'/mapping-sandys-inequalities/race-ethnicity-and-flooding/',
				'/mapping-sandys-inequalities/median-income-versus-damaged-housing/'
			],
			details: [
				'Already completed in WordPress: replaced all 46 generic "ArcGIS Interactive Map (2)/(3)" placeholders across 19 pages with distinct titles and plain-language spatial takeaways.',
				'Already completed in WordPress: pulled live Stony Brook ArcGIS Feature Layers to add collapsible, filterable WCAG 2.1 AA data tables + 1-click CSV downloads on Cancelled EPA Region 2 Grants (34 grants), Long Island Landfills (4 active + 76 inactive), Long Island Waste Disposal Facilities (4 incinerators + 4 active + 136 inactive — previously only 4 words!), and Brookhaven PFOA Plume.',
				'Faculty review needed #1: skim the newly added plain-language map summaries on /long-island-waste-disposal-facilities/, the 3 Sandy chapters, and the 6 Long Island paired-community pages to ensure phrasing matches Prof. Sellers’s scholarship.',
				'Faculty review needed #2: /accessibility/ currently lists Stony Brook OEA (digital_accessibility@stonybrook.edu & ReportIt Barrier Form) — confirm whether to add a dedicated History/project contact email for alternate-format GIS data requests.',
				'Web / IT handoff: share docs/arcgis-ada-eeaap.md (Equally Effective Alternate Access Plan + full 48-embed inventory) with Rich and Stony Brook OEA Digital Accessibility.'
			],
			recommendedAction: 'Review the new map summaries for scholarly accuracy, confirm whether to add a faculty/department email on /accessibility/, and file docs/arcgis-ada-eeaap.md with Stony Brook OEA.'
		},
		{
			id: 'p1-pfas-carto-and-201',
			priority: 'p2',
			category: 'Broken Maps & Links',
			owner: 'Faculty / Author',
			report: 'Links & Unfinished Audits',
			title: 'PFAS Map Page: Optional Restoration of Original 8-Well Dataset & 2024 EPA MCL Note',
			summary: 'Dead csellers.carto.com 404 iframe has been replaced with an archival notice + Stony Brook’s live Brookhaven PFOA/PFOS plume ArcGIS maps, and "set in 201?, is 70." is fixed to "set in 2016, is 70 parts per trillion (ppt)."',
			pages: ['/where-has-pfas-contamination-been-found/'],
			details: [
				'Already fixed automatically: removed the dead 404 CARTO iframe (carto.com/noneuser.html), added an archival map notice linking Stony Brook’s live Brookhaven PFOA (webmap=656abcf8...) and PFOS (webmap=1b3edb10...) plume maps, embedded the live Brookhaven PFOA plume map, and completed "set in 201?, is 70." → "set in 2016, is 70 parts per trillion (ppt)."',
				'Optional faculty follow-up: if the original 2018 8-well Suffolk County CSV/GeoJSON dataset is located in project files, we can rebuild the original 8-well point markers in the ADA-compliant Leaflet block.',
				'Optional editorial update: EPA issued enforceable drinking-water MCLs of 4 ppt for PFOA and PFOS in April 2024 — confirm whether to add an update note below the 2016 paragraph.'
			],
			recommendedAction: 'If you have the original 2018 8-well CSV/table, send it so we can restore the exact 8-well Leaflet markers alongside the Brookhaven plume maps, and confirm whether to mention the 2024 EPA 4 ppt standard.'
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
			title: 'Interviewing as Research Method: 4 "xxx" / Cut-Off Sections Need Prose',
			summary: 'Bottom half of /teaching-tools/ still contains literal "xxx" / "XXX" draft markers and a cut-off bracketed heading. (The dead /oral-histories/ link has already been fixed.)',
			pages: ['/teaching-tools/'],
			details: [
				'"How does oral history compare to social scientific interviewing" → xxx',
				'"What can oral histories tell us about environmental and climate justice?" → XXX',
				'"What can [types of social scientific interviews] tell us about environmental and climate" → cut off mid-sentence with bracketed placeholder and no text.',
				'"How to do your own oral histories." → XXX',
				'Already fixed automatically: dead /oral-histories/ link updated to /by-method/.'
			],
			recommendedAction: 'Supply copy for the 4 unfinished headings and confirm whether any additional oral history pages should be listed beneath "Oral histories featured on this website".'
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
			defaultStatus: 'done',
			category: 'Long Island Study',
			owner: 'Faculty + Web',
			report: 'Links & Unfinished Audits',
			title: 'Long Island Town Pages: All 3 Wrong ArcGIS Map Embeds & 10 Cross-Town Links Fixed (Resolved)',
			summary: 'All three mismatched ArcGIS map embeds (Port Jefferson Map #2, Dix Hills/Wyandanch DAC, Hempstead overview locator) and every Sewanhaka cross-town link have been repaired using verified public Stony Brook ArcGIS Online maps.',
			pages: [
				'/port-jefferson-port-jefferson-station/',
				'/dix-hills-wyandanch/',
				'/hempstead-garden-city/'
			],
			details: [
				'Port Jefferson Map #2 (formerly arcg.is/1myraL3 showing Garden City/Hempstead) and its inline full-screen link now load Prof. Sellers’s verified public "Greater Port Jefferson Comparison Map 2" (appid=0b1f8e2afffa4bbfbc7e2bf7fd96b1f7).',
				'Dix Hills / Wyandanch Disadvantaged Communities embed (formerly Sewanhaka exhibit appid=986ec50d...) now loads "Long Island Disadvantaged Communities Ratings 2023" (webmap=2f4e3236174c4b0893ab39bc1165d6f0) centered on Dix Hills & Wyandanch, matching the other 4 town pages.',
				'Hempstead / Garden City top locator map (formerly Map #2 appid=0dae237a...) now loads "LI Towns Selected for History 396 Study" (webmap=7edf24d83d264953a49d15b939c2829b) centered on Hempstead & Garden City, matching the other 5 town pages.',
				'Also already fixed: all 9 other cross-town Sewanhaka "here" links synced to each town’s own maps, Dix Hills bottom zoning heading fixed, Hempstead Map #1/#2 headings updated, Sewanhaka DAC link & spelling fixed, and the 1970 Zoning Key legend image restored across all 6 town pages.'
			],
			recommendedAction: 'Resolved — all 6 Long Island comparison pages now embed their own verified public Stony Brook ArcGIS Online maps.'
		},
		{
			id: 'p1-first-street-blocked',
			priority: 'p1',
			defaultStatus: 'done',
			category: 'Broken Maps & Links',
			owner: 'Faculty / Author',
			report: 'Links & Unfinished Audits',
			title: 'First Street Climate Risks: North Bellport, Dix Hills & Wyandanch Links Added (Resolved)',
			summary: 'Added live-verified First Street flood-risk report links for North Bellport, Dix Hills, and Wyandanch, completing all 6 Long Island study town pairs alongside the accessible Bellport launch card and typo fixes.',
			pages: ['/first-street-reports-on-climate-risks-for-long-island-communities/'],
			details: [
				'Linked North Bellport → https://firststreet.org/city/north-bellport-ny/3651528_fsid/flood (verified HTTP 200).',
				'Added "Dix Hills and Wyandanch" heading linking https://firststreet.org/city/dix-hills-ny/3620687_fsid/flood and https://firststreet.org/city/wyandanch-ny/3683294_fsid/flood (both verified HTTP 200).',
				'Already fixed automatically: CSP-blocked Bellport iframe converted to an accessible direct-launch card, and typos ("commerical", "to those pay for it", "(from (from tides") corrected.'
			],
			recommendedAction: 'Resolved — every Long Island comparison community now has a live First Street climate risk link.'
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
			title: 'Climate Justice & Cumulative Impacts: Empty "Brief History" & "Resources" Sections',
			summary: 'Both foundational concept pages still end with completely blank section headings. (The legacy heading-wrapped paragraph markup is already fixed.)',
			pages: ['/climate-justice/', '/cumultative-risks-and-impacts/'],
			details: [
				'Climate Justice (/climate-justice/): empty "Brief History of the Concept" and empty "Resources" sections.',
				'Cumulative Impacts (/cumultative-risks-and-impacts/): empty "Resources" section and missing "Brief History of the Concept" section (present on Environmental Justice).'
			],
			recommendedAction: 'Supply brief histories and curated resource links for both concept pages (matching the completed Environmental Justice page).'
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
			summary: 'All 6 town comparison pages currently show only boilerplate map instructions and GIS embeds — none include student-authored town essays or final StoryMaps yet. (The 1970 Zoning Key legend image has been restored on all 6 pages.)',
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
				'Already fixed automatically: restored the missing "Key-to-Zoning-in-1970-IMG_2719-scaled.jpeg" legend image across all 6 pages and added Wyandanch CDP to /all-population-charts/ (now 17 charts).'
			],
			recommendedAction: 'Collect finalized student StoryMap embed URLs and brief town summaries for each of the 6 community pairs (and confirm whether to keep or trim the boilerplate assignment instructions).'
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
			summary: '/assignments/ has an empty "Oral History: Analyzing and Doing" heading, and the Port Arthur assignment still shows a past-semester due date with no Part 2. (Spelling typos already fixed.)',
			pages: [
				'/assignments/',
				'/environmental-and-climate-inequality-in-a-petrochemical-city-port-arthur-texas/',
				'/part-1-jim-crow-roots-of-port-arthurs-environmental-inequalities/'
			],
			details: [
				'/assignments/: "Oral History: Analyzing and Doing" heading has zero links or prompts underneath.',
				'Port Arthur module introduces "This series of assignments..." and labels "Part 1 (due March 25th)" — still shows a semester-specific due date and has no Part 2.',
				'Already fixed automatically: "Sacrific Zones" → "Sacrifice Zones" and "neigborhoods" → "neighborhoods".'
			],
			recommendedAction: 'Add Oral History assignment links (or remove the blank heading), remove the stale March 25th due date, and confirm whether Part 2 is planned.'
		},
		{
			id: 'p2-li-waste-and-landfills',
			priority: 'p2',
			category: 'Long Island Study',
			owner: 'Faculty / Author',
			report: 'Unfinished Components Audit',
			title: 'Long Island Waste Disposal Facilities: Missing Framing Text (Landfills Links Restored)',
			summary: '/long-island-waste-disposal-facilities/ still has only 4 words of text above its ArcGIS map. (All 5 original NYSDEC & NYS GIS links on /landfills-on-long-island-active-and-inactive/ have been restored!)',
			pages: ['/long-island-waste-disposal-facilities/', '/landfills-on-long-island-active-and-inactive/'],
			details: [
				'Waste Disposal Facilities contains only "Active Landfills and Incinerators" above the ArcGIS map — no data sources, legend explanation, or context.',
				'Already fixed automatically: restored all 5 original NYSDEC / NYS GIS Clearinghouse links ("active landfills", "inactive landfills", "Types Of Solid Waste Landfills In New York State", "Active Landfills", and "Metadata Link") plus formatted NYSDEC Credits block on /landfills-on-long-island-active-and-inactive/.'
			],
			recommendedAction: 'Add a short source/legend paragraph to /long-island-waste-disposal-facilities/ matching the Landfills page.'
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
			defaultStatus: 'done',
			category: 'Broken Maps & Links',
			owner: 'Faculty + Web',
			report: 'Link & Iframe Audit',
			title: 'EPA 2025 Takedowns: All 60 Dead epa.gov NEJAC Links Restored (Resolved)',
			summary: 'All 60 dead epa.gov/faca/ and epa.gov/environmentaljustice/ links across both NEJAC primary source pages have been verified live and restored (36 via Stony Brook’s TLTMedia/NEJAC archive, 19 via live direct epa.gov/sites/default/files/ PDFs, plus internal SBU links and March/April 2025 Internet Archive snapshots).',
			pages: ['/nejac-recommendation-reports/', '/primary-sources-nejac-meetings/'],
			details: [
				'36 NEJAC recommendation reports now link permanently to Stony Brook’s own GitHub Pages PDF archive at https://tltmedia.github.io/NEJAC/node/*.pdf (immune to future federal takedowns).',
				'19 EPA response letters and additional reports (not yet mirrored in TLTMedia/NEJAC) were recovered from pre-2025 Wayback HTML captures and now link directly to their live official PDFs at https://www.epa.gov/sites/default/files/...pdf (all 19 verified HTTP 200 application/pdf).',
				'5 /faca/ navigation & provenance links updated: "Search all NEJAC Recommendations", "Meetings", and "Recommendations" point to Stony Brook’s own live NEJAC pages, while "About NEJAC", "Membership", and the two March 20, 2025 provenance citations point to verified Internet Archive snapshots.'
			],
			recommendedAction: 'Resolved — 0 dead epa.gov links remain site-wide. Optional future hardening: mirror the 19 direct epa.gov/sites/default/files/ PDFs into Stony Brook’s TLTMedia/NEJAC/node/ repository for complete self-hosted permanence.'
		},
		{
			id: 'p2-17-dead-links-nyrcr',
			priority: 'p2',
			defaultStatus: 'done',
			category: 'Broken Maps & Links',
			owner: 'Faculty + Web',
			report: 'Link & Iframe Audit',
			title: '17 Dead External Links & 6 stormrecovery.ny.gov PDFs: All 24 Restored (Resolved)',
			summary: 'All 17 previously dead third-party links, all 6 TLS-broken/redirected NY Rising (stormrecovery.ny.gov) PDFs, and the HTTP IPS News link have been verified live and restored via exact relocated publisher URLs or verified HTTP 200 Internet Archive PDF/HTML captures.',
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
				'Live publisher relocations (HTTP 200): Newsday FEMA insurance review (d95063), both 2015 Milenio Ávalos articles (Jan 16 lead testing & June 15 PGR complaint), Australian Mining 2013 Camberwell court report, The Nature Conservancy’s official YouTube upload of "It’s Imperative – Mastic Beach" (Red Vault Productions), EnergyHire’s live job board, and HTTPS Inter Press Service.',
				'Exact verified Internet Archive PDF & article captures (HTTP 200): AEP CEQA Cumulative Impacts PDF, 2017 ITRC PFAS Fact Sheet (preserving the exact 2017 edition cited in the 2018 essay), Prof. Arthur McIvor’s original Strathclyde profile, USACE Bayville Fact Sheet, Newsday 2013 Raised Homes, TIME 2012 Sandy By the Numbers, NY Daily News 2013 Coney Island, Manuel Sosa et al. UACH Chihuahua jales PDF, and NSW 2012 Upper Hunter Air Quality PDF.',
				'All 6 NY Rising / Storm Recovery PDFs (Action Plan Amendment 6, Bayville, Long Beach, Rockaway East, Mastic Beach/Smith Point, Brighton Beach/Coney Island/Manhattan Beach/Sea Gate) restored via verified HTTP 200 application/pdf Internet Archive captures (eliminating stormrecovery.ny.gov TLS errors and generic redirects).'
			],
			recommendedAction: 'Resolved — 0 dead external links remain across all 112 published pages. Full URL mapping documented in reports/link-and-iframe-audit.md.'
		},

		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 3 — MEDIUM (COBALT)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p3-liam-archive-19-epa-pdfs',
			priority: 'p3',
			defaultStatus: 'done',
			category: 'Media & Archive',
			owner: 'Liam (Web / TLT)',
			report: 'NEJAC Archive Report',
			title: 'Liam To-Do: Mirror 19 Direct EPA NEJAC PDFs into Forked NEJAC Archive (Completed)',
			summary: 'Forked TLTMedia/NEJAC to github.com/liamyehudai/NEJAC, mirrored all 19 remaining EPA NEJAC PDFs into node/ (commit 5865708), enabled GitHub Pages at https://liamyehudai.github.io/NEJAC/, and switched all 93 NEJAC links and search embeds across the site to the new permanent mirror.',
			pages: ['/nejac-recommendation-reports/', '/search-individual-nejac-recommendations/'],
			details: [
				'All 19 newly archived EPA response letters, Chair letters, 2013 Permitting report, May 2010 CARE letter, 2007 EJSEAT letter, and 2000 Tribal Consultation Guide verified HTTP 200 application/pdf on https://liamyehudai.github.io/NEJAC/node/.',
				'All 36 previously mirrored NEJAC reports + the interactive NEJAC Recommendations Search Tool (/search-individual-nejac-recommendations/) now also point to https://liamyehudai.github.io/NEJAC/.',
				'Updated scripts/convert-pages-to-gutenberg.mjs and reports/liam-todo.md.'
			],
			recommendedAction: 'Resolved — all 55 recovered NEJAC PDFs and the NEJAC search app are now hosted permanently on https://liamyehudai.github.io/NEJAC/.'
		},
		{
			id: 'p3-liam-cas-production-cutover',
			priority: 'p3',
			category: 'Media & Archive',
			owner: 'Liam (Web / TLT)',
			report: 'Stony Brook CAS Setup Guide',
			title: 'Liam To-Do: Complete Stony Brook CAS (WordPress Authorizer) Server Cutover',
			summary: 'Official WordPress.org Authorizer plugin (v3.17.4) is installed and pre-configured for Stony Brook CAS (sso.cc.stonybrook.edu) per DoIT guidance; complete service registration and approve faculty/student emails on production cutover.',
			pages: ['/'],
			details: [
				'Uses unmodified WordPress.org Authorizer (zero custom auth plugin to maintain), with reproducible WP-CLI preset at scripts/configure-authorizer-sbu.php and DoIT handoff checklist at docs/stonybrook-cas-setup.md.',
				'Public front-end visitors remain 100% open (access_who_can_view = everyone); only Approved Users can log into wp-admin.',
				'Also tracked in reports/liam-todo.md.'
			],
			recommendedAction: 'Register the production HTTPS Authorizer Service URL (/wp-login.php?external=cas&id=1) with Stony Brook DoIT IAM, add approved faculty/student @stonybrook.edu emails under Settings → Authorizer → Access Lists, test NetID sign-in, and enable Hide WordPress Logins.'
		},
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
			defaultStatus: 'done',
			category: 'Media & Archive',
			owner: 'Faculty + Web',
			report: 'Faculty Notes & Unfinished Audit',
			title: 'Missing Legacy Speaker Portraits & Honorific Turn Splits: All 142 Restored (Resolved)',
			summary: 'All 107 broken legacy NFD-accented speaker thumbnail references (97 clips) were restored using existing 2026 Media Library headshots, 5 unlabeled speaker clips received their portraits, all 40 multi-speaker/chapter-overview lines + 33 "Varias voces" lines now display Unknown.png, and the honorific line-break bug ("Dr.", "Dra.", "Ing.") is fixed.',
			pages: [
				'/avalos-seminario-testigo-i-espanol/',
				'/avalos-witness-seminar-ii/',
				'/el-paso-wittness-seminar-i/',
				'/seminario-completo/'
			],
			details: [
				'100% of named speakers across all 49 witness seminars & oral histories now have real portrait headshots (restored Carlos Manuel Zaldívar Pérez, Luis Oscar Rodríguez Andriani, Luz Helena Sanín, Joe Piñon, Ezequiel López González, Arturo Limón, Daniel López, Cecilia Valles Aragón, and Luis Santacruz Aranda across 102 clips).',
				'All unknown / unnamed / multi-speaker / section-overview lines (Interviewer, Participant, UNKNOWN, Unknown Speaker, Multiple Speakers, Male Interviewer, Varias voces, and 40 chapter-overview entries) now display the Unknown.png icon consistently.',
				'Fixed honorific & speaker-turn regex in envirodangers-blocks/src/witness-seminar/render.php so "Dr. Chris Sellers:", "Dra. Edna Rico:", "Ing. Georgina Figueroa García:", "Catherine Wilson-Shupe:", "Council Member Willie “Bae” Lewis:", and 5-word Spanish names never split across lines.'
			],
			recommendedAction: 'Resolved — 0 transcript entries lack an avatar and 0 orphan honorific lines remain across all 1,882 timestamps.'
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
			defaultStatus: 'done',
			category: 'Broken Maps & Links',
			owner: 'Faculty Decision',
			report: 'Link & Iframe Audit',
			title: 'Stony Brook EZProxy ProQuest Links: 3 Upgraded to Open URLs & 7 Archive Links Labeled (Resolved)',
			summary: 'Converted 3 verified ProQuest articles (Dowdy 2016, Spangler & Winslow 2013, Campbell 1981) + 1 JSTOR article to direct open publisher URLs, fixed 3 broken TLS ".com." typos, and clearly labeled the 7 remaining pre-2017 archive-only ProQuest links as requiring SBU Library login.',
			pages: ['/mapping-sandys-inequalities/bibliography/', '/mapping-sandys-inequalities/town-case-histories/'],
			details: [
				'Upgraded to direct live publisher URLs: Dowdy (March 30, 2016, Newsday), Spangler & Winslow (Oct 27, 2013, Newsday), Campbell (Aug 29, 1981, New York Times), plus Ingalls (2017, JSTOR).',
				'Remaining 7 ProQuest newspaper archive links (1967 NYT; 1987, 1993, 1996, 2014, 2015, 2016 Newsday) are not freely indexed on publisher sites; kept working SBU EZProxy URLs (with TLS ".com." typos repaired) and labeled them "ProQuest Archive (SBU Library login required)" in the Bibliography and "[SBU login]" inline in Town Case Histories.'
			],
			recommendedAction: 'Resolved — public readers now get direct Newsday/NYT links wherever available and clear SBU Library login labels on archive-only ProQuest citations.'
		},

		// ═══════════════════════════════════════════════════════════════════════
		// PRIORITY 4 — POLISH (EMERALD)
		// ═══════════════════════════════════════════════════════════════════════
		{
			id: 'p4-open-date-and-gc-south',
			priority: 'p4',
			category: 'Editorial & Fact-Checks',
			owner: 'Faculty Decision',
			report: 'Unfinished & Faculty Notes',
			title: 'Minor Content Confirmations: Open-Ended "2014-." Date Range & Garden City South Chart',
			summary: 'All objective spelling typos, display-title typos, heading-wrapped essays, mangled quotes, and garbled OCR citations have been auto-fixed; two minor editorial checks remain.',
			pages: [
				'/primary-sources-ej-search/',
				'/hempstead-garden-city/',
				'/all-population-charts/'
			],
			details: [
				'/primary-sources-ej-search/: Open-ended range reads "National Environmental Justice Advisory Council Reports and Recommendations, 2014-." — confirm closing year (e.g., 2014–2024).',
				'/hempstead-garden-city/: Garden City South CDP appears on /all-population-charts/ (now 17 charts including Wyandanch CDP) — confirm whether Garden City South should also be embedded on /hempstead-garden-city/.'
			],
			recommendedAction: 'Confirm the closing year for the NEJAC date range and whether Garden City South CDP belongs on the Hempstead/Garden City page.'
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

	const DEFAULT_STATUS_BY_ID = Object.fromEntries(
		DEFAULT_TASKS.filter((t) => t.defaultStatus).map((t) => [t.id, t.defaultStatus])
	);

	function getTaskStatus(id) {
		return state.statuses[id] || DEFAULT_STATUS_BY_ID[id] || 'todo';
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

		const companionHtml = task.companionLink
			? `<div class="task-card__companion">
				<a class="companion-cta" href="${esc(task.companionLink.href)}">${esc(task.companionLink.label)}</a>
			</div>`
			: '';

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
					${companionHtml}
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
