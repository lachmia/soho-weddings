# Vendor data

Source for the couple wiki's vendor directory and the Recommended Vendor Directory PDF.
One file per vendor: `data/vendors/<category>/<vendor-slug>.yaml`.

| Field | Shown to couples | Notes |
|---|---|---|
| category | yes | Must match a category in `categories.yaml` |
| company | yes | |
| contact_name | yes | |
| email | yes | |
| mobile | yes | |
| website | yes | |
| location | yes | |
| summary | yes | ~50 words, in Soho's words (not copied from their site) |
| soho_comments | yes | Couple-facing Soho view |
| status | no | recommended · listed · paused · removed |
| last_verified | no | Date details were last confirmed |
| internal_notes | **never** | Private — never published |
| source | no | Where the details came from |

Migration from the "Soho Estate – Master Vendor List" Claude Sheet is pending.
