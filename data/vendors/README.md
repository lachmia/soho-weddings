# Vendor data

**Master source** for the couple wiki's vendor directory and the Recommended Vendor Directory PDF.
Migrated from the "Soho Estate – Master Vendor List" Claude Sheet on 2026-12-11 (67 vendors, 16 categories).
The Sheet is no longer the master: change vendors here (ask Claude), not in the Sheet.

- `categories.yaml` — category order, name and the italic introduction line (published).
- `<category-id>/<vendor-slug>.yaml` — one file per vendor.

| Field | Shown to couples | Notes |
|---|---|---|
| company | yes | |
| category | yes | Category id from `categories.yaml` |
| order | — | Position within the category |
| contact_name | yes | |
| phone | yes | |
| email | yes | |
| website | yes | Optional. Domain only, e.g. `florette.com.au` |
| instagram | yes | Optional. Handle with @, e.g. `@mossindustry` |
| distance_from_soho | yes | Guest Accommodation only, e.g. `Drysdale (≈ 4–5 km from Soho)` |
| summary | yes | ~50 words, in Soho's words (not copied from their site) |
| soho_comments | yes | Couple-facing Soho view |
| status | no | active · paused · removed |
| relationship | no | Recommended · Worked at Soho · Not yet worked with |
| show_in_directory | no | false hides the vendor from the wiki and PDF |
| missing | no | Details still to find; empty fields are left out of published versions |
| last_verified | no | Date details were last confirmed |
| internal_notes | **never** | Private — never published |
| source | no | Where the details came from |

No location is shown for other vendors: every listed vendor services Soho.

A vendor may have a website, an Instagram handle, both or neither; neither counts as missing.

A vendor is published when `status: active` and `show_in_directory: true`.
