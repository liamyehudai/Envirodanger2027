# Archive Report: 19 Live EPA NEJAC PDFs to Mirror into `TLTMedia/NEJAC`

**Owner:** Liam Yehudai (Web / TLT)  
**Date:** December 19, 2026  
**Affected Page:** `/nejac-recommendation-reports/`  
**Target Archive Repository:** [`https://github.com/TLTMedia/NEJAC`](https://github.com/TLTMedia/NEJAC) (`master` branch → `node/` directory → served at `https://tltmedia.github.io/NEJAC/node/<filename>.pdf`)

---

## 1. Why This Matters

During the 2025 EPA web takedowns, the EPA deleted the **60 Drupal HTML pages** under `epa.gov/environmentaljustice/...` and `epa.gov/faca/...`, but left the underlying PDF files live on `epa.gov/sites/default/files/...`.

- **36 of the 55 NEJAC PDFs** were already mirrored in Stony Brook's `TLTMedia/NEJAC/node/` repository and now link permanently to `https://tltmedia.github.io/NEJAC/node/<file>.pdf` (fully immune to future federal takedowns).
- The **19 PDFs listed below** (mostly EPA Administrator response letters, NEJAC Chair letters, the 2013 Permitting report, the May 2010 CARE letter, the 2007 EJSEAT letter, and the 2000 Tribal Consultation Guide) are **not yet in `TLTMedia/NEJAC/node/`**. They currently link directly to their live official URLs on `https://www.epa.gov/sites/default/files/...` (all 19 verified `HTTP 200 application/pdf`).
- **Risk:** If EPA later purges or reorganizes `/sites/default/files/` documents, these 19 links would break again. Mirroring them into `TLTMedia/NEJAC/node/` gives all 55 recovered NEJAC documents permanent Stony Brook hosting.
- **Filename Check:** Confirmed **0 filename collisions** against the 50 existing files in `TLTMedia/NEJAC/node/`.

---

## 2. Complete Inventory of All 19 PDFs to Archive

| # | Document Title & Context | Current Live EPA PDF URL (`HTTP 200`) | Target Path in `TLTMedia/NEJAC` |
| :-: | :--- | :--- | :--- |
| 1 | **EPA Response:** *EPA's Role in Addressing Urgent Water Infrastructure Needs* (April 2019) | `https://www.epa.gov/sites/default/files/2019-05/documents/signed_letter_-_op-19-000-3222.pdf` | `node/signed_letter_-_op-19-000-3222.pdf` |
| 2 | **NEJAC Chair Letter:** Request for Formal Meeting with Acting Administrator Wheeler (2019) | `https://www.epa.gov/sites/default/files/2019-03/documents/nejac-acting-administrator-wheeler-letter-meeting-request-final.pdf` | `node/nejac-acting-administrator-wheeler-letter-meeting-request-final.pdf` |
| 3 | **EPA Response:** Meeting Request Signed Response (February 2019) | `https://www.epa.gov/sites/default/files/2019-03/documents/nejac-acting-administrator-wheeler-letter-meeting-request-signed-response.pdf` | `node/nejac-acting-administrator-wheeler-letter-meeting-request-signed-response.pdf` |
| 4 | **EPA Response:** *Youth Perspectives on Climate Change Report* (September 2018) | `https://www.epa.gov/sites/default/files/2018-10/documents/epa_response_to_youth_perspectives_on_climate_change_09-14-2018.pdf` | `node/epa_response_to_youth_perspectives_on_climate_change_09-14-2018.pdf` |
| 5 | **NEJAC Chair Letter:** Letter from the Chair of NEJAC to EPA Administrator (August 2017) | `https://www.epa.gov/sites/default/files/2018-01/documents/nejac-chair-letter-8-1-17-final_0_0.pdf` | `node/nejac-chair-letter-8-1-17-final_0_0.pdf` |
| 6 | **EPA Response:** *Integrating EJ into EPA's Research Enterprise* (2014) | `https://www.epa.gov/sites/default/files/2015-02/documents/nejac-research-recommendations-2014-epa-resp.pdf` | `node/nejac-research-recommendations-2014-epa-resp.pdf` |
| 7 | **EPA Response:** *January 2014 Chemical Spill in Charleston, WV* (2014) | `https://www.epa.gov/sites/default/files/2015-02/documents/2014-wv-chem-spill-epa-response.pdf` | `node/2014-wv-chem-spill-epa-response.pdf` |
| 8 | **NEJAC Report:** *Recommendations Regarding EPA Activities to Promote EJ in the Permit Application Process* (2013) | `https://www.epa.gov/sites/default/files/2015-02/documents/2013-ej-in-permitting.pdf` | `node/2013-ej-in-permitting.pdf` |
| 9 | **NEJAC Letter:** *Letter Recognizing the Accomplishments of Administrator Jackson in Advancing EJ* (2013) | `https://www.epa.gov/sites/default/files/2015-02/documents/2013-letter-of-recognition.pdf` | `node/2013-letter-of-recognition.pdf` |
| 10 | **EPA Response:** *Prevention of Chemical Plant Disasters* (2012) | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-chem-plant-disasters.pdf` | `node/epa-resp-chem-plant-disasters.pdf` |
| 11 | **NEJAC Letter:** *Recommendations for EPA's CARE Program* (May 2010 — distinct from Nov 2011 `care-letter-2011.pdf`) | `https://www.epa.gov/sites/default/files/2015-02/documents/care-letter-2010.pdf` | `node/care-letter-2010.pdf` |
| 12 | **EPA Response:** *2010 Strategies to Enhance School Air Toxics Monitoring* | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-school-air-toxics-2010.pdf` | `node/epa-resp-school-air-toxics-2010.pdf` |
| 13 | **EPA Response:** *2009 Reducing Air Emissions Associated with Goods Movement* | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-goods-movement-2009.pdf` | `node/epa-resp-nejac-goods-movement-2009.pdf` |
| 14 | **NEJAC Letter:** *Initial Letter Regarding Environmental Justice Strategic Enforcement Assessment Tool (EJSEAT)* (2007) | `https://www.epa.gov/sites/default/files/2015-02/documents/ejseat-letter-2007.pdf` | `node/ejseat-letter-2007.pdf` |
| 15 | **EPA Response:** *2007 NEJAC EJSEAT Letter* | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-ejseat-letter.pdf` | `node/epa-resp-nejac-ejseat-letter.pdf` |
| 16 | **EPA Response:** *Future Mechanisms to Enhance Stakeholder Involvement & Engagement* (2006) | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-future-mech-rpt.pdf` | `node/epa-resp-nejac-future-mech-rpt.pdf` |
| 17 | **EPA Response:** *2005 Gulf Coast Hurricanes and Vulnerable Populations* (2006) | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-disaster-prep-resp-rpt.pdf` | `node/epa-resp-nejac-disaster-prep-resp-rpt.pdf` |
| 18 | **EPA Response:** *Unintended Impacts of Redevelopment and Revitalization Efforts* (2006) | `https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-unint-imp-rpt.pdf` | `node/epa-resp-nejac-unint-imp-rpt.pdf` |
| 19 | **NEJAC Guide:** *Guide on Consultation and Collaboration with Indian Tribal Governments and Indigenous Groups* (2000) | `https://www.epa.gov/sites/default/files/2015-03/documents/ips-consultation-guide_0.pdf` | `node/ips-consultation-guide_0.pdf` |

---

## 3. Step-by-Step Mirroring Workflow

### Step 1: Download & Verify All 19 PDFs Locally
Run this inside a local clone of `https://github.com/TLTMedia/NEJAC` (on the `master` branch):

```bash
mkdir -p node
URLS=(
  "https://www.epa.gov/sites/default/files/2019-05/documents/signed_letter_-_op-19-000-3222.pdf"
  "https://www.epa.gov/sites/default/files/2019-03/documents/nejac-acting-administrator-wheeler-letter-meeting-request-final.pdf"
  "https://www.epa.gov/sites/default/files/2019-03/documents/nejac-acting-administrator-wheeler-letter-meeting-request-signed-response.pdf"
  "https://www.epa.gov/sites/default/files/2018-10/documents/epa_response_to_youth_perspectives_on_climate_change_09-14-2018.pdf"
  "https://www.epa.gov/sites/default/files/2018-01/documents/nejac-chair-letter-8-1-17-final_0_0.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/nejac-research-recommendations-2014-epa-resp.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/2014-wv-chem-spill-epa-response.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/2013-ej-in-permitting.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/2013-letter-of-recognition.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-chem-plant-disasters.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/care-letter-2010.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-school-air-toxics-2010.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-goods-movement-2009.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/ejseat-letter-2007.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-ejseat-letter.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-future-mech-rpt.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-disaster-prep-resp-rpt.pdf"
  "https://www.epa.gov/sites/default/files/2015-02/documents/epa-resp-nejac-unint-imp-rpt.pdf"
  "https://www.epa.gov/sites/default/files/2015-03/documents/ips-consultation-guide_0.pdf"
)

for url in "${URLS[@]}"; do
  fname="node/$(basename "$url")"
  curl -fSL -o "$fname" "$url" && head -c 4 "$fname" | grep -q "%PDF" && echo "OK: $fname" || echo "FAIL: $fname"
done
```

### Step 2: Commit & Push to `TLTMedia/NEJAC`
```bash
git add node/*.pdf
git commit -m "Archive 19 additional NEJAC EPA response letters & reports"
git push origin master
```
Wait ~1–2 minutes for GitHub Pages to publish, then verify that `https://tltmedia.github.io/NEJAC/node/signed_letter_-_op-19-000-3222.pdf` (and all 18 siblings) return `HTTP 200 application/pdf`.

### Step 3: Point Envirodangers 2027 to the New GitHub Pages URLs
1. In [`scripts/convert-pages-to-gutenberg.mjs`](../scripts/convert-pages-to-gutenberg.mjs), update the 19 entries under `// 19 EPA response letters & NEJAC PDFs` from `https://www.epa.gov/sites/default/files/.../<filename>.pdf` to `https://tltmedia.github.io/NEJAC/node/<filename>.pdf`.
2. Re-convert, re-import, rebuild, and test:
   ```bash
   npm run wp:convert && npm run wp:import && npm run build:static && npm run test:ddev && npm run test:static
   ```

> **Note on remaining direct EPA PDFs:** In addition to these 19 recovered documents, `/nejac-recommendation-reports/` and `/primary-sources-nejac-meetings/` also link to ~104 other `epa.gov/sites/default/files/` and `epa.gov/system/files/` PDFs (2019–2024 meeting summaries & newer reports) that were already direct PDF links and remain `HTTP 200` today. If TLT Media wants a complete mirror of the entire NEJAC primary source corpus later, those can be batch-archived using the exact same workflow.
