# Changelog

All changes to the knowledgebase and published documents. Newest first.

## 2026-12-12
- Rebuilt the Recommended Vendor Directory v1.0 (14 pages, 16 categories, 65 vendors) from `data/vendors/` with the new build script `scripts/build-vendor-directory.js`. Adds Instagram; drops locations (distance kept for accommodation); blank details left out. Replaced "≈" and "★" with words so the brand fonts render them.

## 2026-12-11
- Added the contact details Evan completed for 44 vendors (contact names, phones, emails, websites, Instagram). Unknown details are now left blank; the `missing` field and all "TBC" values are removed. Documents affected: Recommended Vendor Directory, Guest Transport (rebuild pending).
- Removed She’s a Wildflower and Moss Industry Florist from the directory (status: removed; records kept for history). Documents affected: Recommended Vendor Directory (rebuild pending).
- Removed location from all vendors except Guest Accommodation, which keeps it as `distance_from_soho` (listed vendors are assumed to service Soho). Documents affected: Recommended Vendor Directory (rebuild pending).
- Added an optional `instagram` field to every vendor (website also optional). 9 handles moved out of summaries/website fields into it. Documents affected: Recommended Vendor Directory (rebuild pending).
- Migrated the Master Vendor List (67 vendors, 16 categories) into `data/vendors/`; the Claude Sheet is retired as master. 49 vendors still have missing details (see each file's `missing`). Documents affected: Recommended Vendor Directory, Guest Transport (rebuild pending).
- Template confirmed: the Recommended Vendor Directory 20261209_1 style is the standard for all documents; Master Template (.dotx) and Canva template not used.
- Migrated Soho Wedding Hub project spec export into `docs/hub-spec/`; that project is retired.
- Repository created as the single source of truth for Soho Estate wedding operations.
- Added `CLAUDE.md` rules, `register.yaml` (4 documents), knowledge page stubs and vendor data schema.
