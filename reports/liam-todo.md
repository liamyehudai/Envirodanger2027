# Liam's To-Do List — Envirodangers 2027 (Web / TLT Infrastructure)

**Maintained alongside:** [Faculty Review & To-Do App](../faculty-review-app/index.html) (filter by **Lead / Role → Liam (Web / TLT)**)

---

## Active Web & Archival Hardening Tasks

- [ ] **Archive 19 Direct EPA NEJAC PDFs into `TLTMedia/NEJAC/node/`** *(Priority: Medium — Archival Hardening)*
  - **Report & Download Script:** [`reports/nejac-19-epa-pdfs-to-archive.md`](../reports/nejac-19-epa-pdfs-to-archive.md)
  - **Context:** 36 of the 55 recovered NEJAC PDFs already live safely on Stony Brook's `https://tltmedia.github.io/NEJAC/node/*.pdf`. The other 19 (EPA response letters, Chair letters, 2013 Permitting report, 2010 CARE letter, 2007 EJSEAT letter, 2000 Tribal Consultation Guide) currently load live (`HTTP 200`) directly from `https://www.epa.gov/sites/default/files/...`.
  - **Next Steps:**
    1. Run the batch `curl` download script in [`reports/nejac-19-epa-pdfs-to-archive.md`](../reports/nejac-19-epa-pdfs-to-archive.md) inside a clone of `github.com/TLTMedia/NEJAC` (`master` branch, 0 filename collisions).
    2. Commit & push to `TLTMedia/NEJAC`, wait for GitHub Pages to publish, and verify `HTTP 200`.
    3. Swap the 19 `epa.gov/sites/default/files/...` URLs in [`scripts/convert-pages-to-gutenberg.mjs`](../scripts/convert-pages-to-gutenberg.mjs) to `https://tltmedia.github.io/NEJAC/node/<filename>.pdf` and run `npm run wp:convert && npm run wp:import && npm run build:static`.

- [ ] **Activate Stony Brook CAS (NetID) Admin Login on Production Server Migration** *(Priority: Launch / Deployment)*
  - **Setup Guide:** [`docs/stonybrook-cas-setup.md`](../docs/stonybrook-cas-setup.md)
  - **Package:** [`dist/stonybrook-cas-auth.zip`](../dist/stonybrook-cas-auth.zip) & [`web/wp-config-sbu-cas.sample.php`](../web/wp-config-sbu-cas.sample.php)
  - **Next Steps:**
    1. Submit DoIT IAM ticket to register the production HTTPS callback URL (`https://<prod-domain>/wp-login.php`) with Stony Brook CAS (`sso.cc.stonybrook.edu`).
    2. Pre-create WordPress author/editor/admin accounts matching NetIDs (e.g., `csellers`, `mchambers`, Liam's NetID).
    3. Flip `SBU_CAS_ENABLED` to `true` in `wp-config.php` (leaving `SBU_CAS_ALLOW_LOCAL_LOGIN` = `true` during initial testing, then disable once NetID login is confirmed).

- [ ] **Optional: Archive Remaining ~104 Direct `epa.gov` NEJAC Meeting & Report PDFs** *(Priority: Low — Future Archival Hardening)*
  - **Context:** `/primary-sources-nejac-meetings/` and `/nejac-recommendation-reports/` link to ~104 additional 2019–2024 `epa.gov/sites/default/files/` and `epa.gov/system/files/` PDFs that are still live (`HTTP 200`) today. Worth mirroring into `TLTMedia/NEJAC` in a second batch if TLT Media wants a 100% self-hosted NEJAC corpus.

---

## Completed Recently
- [x] **Resolved all 17 dead third-party external links, all 6 TLS-broken `stormrecovery.ny.gov` PDFs, and `ipsnews.net` HTTPS** (0 dead external links remaining site-wide! See [`reports/link-and-iframe-audit.md`](../reports/link-and-iframe-audit.md)).
- [x] **Rescued all 60 dead EPA 2025 NEJAC takedown links** (36 via `tltmedia.github.io/NEJAC/node/`, 19 via live `epa.gov/sites/default/files/`, 5 via internal SBU mirrors & verified Wayback snapshots).
- [x] **Built plug-and-play Stony Brook CAS (NetID) admin authentication plugin** (`stonybrook-cas-auth`, 22/22 unit tests passing, live handshake verified against `sso.cc.stonybrook.edu`).
- [x] **Swapped redesigned homepage to live front page** and retired `/homepage-concept/` with `301` redirect.
- [x] **Expanded "Stories by Place" top menu** to full maximalist hierarchy (90 place pages) and fixed clipped submenu arrows.
