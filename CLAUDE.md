# Soho Weddings — Knowledgebase Rules for Claude

This repository is the **single source of truth** for how weddings at Soho Estate operate.
Everything else (Word/PDF documents, the Soho Wedding Hub website, the couple wiki,
the vendor directory, marketing material) is **generated from it**.

Owner: Evan Jones (Venue Manager). Claude manages all content and changes on Evan's instruction.

---

## 1. Golden rules

1. **One fact, one place.** Every rule, time, policy or detail lives in exactly one
   `knowledge/` page (or in `data/vendors/`). Documents and Hub pages pull it in — they never
   hold their own copy.
2. **Never edit outputs.** Files in `output/` (Word, PDF) and Hub pages rendered from
   `knowledge/` are generated. Change the source, then rebuild.
3. **No private or couple-specific information. Ever.** This content is visible to all couples.
   No couple names, wedding dates, bookings, payments, guest lists or private correspondence.
   Those belong in Soho Manager / private couple dashboards, not here.
4. **Conflicts get resolved, not copied.** If two sources disagree (e.g. vendor access times),
   stop and ask Evan which is correct, then record the decision in the knowledge page.
5. **Ask when unsure.** Before creating a new document, confirm audience, layout and scope.

---

## 2. Repository structure

```
CLAUDE.md            ← these rules
register.yaml        ← register of every document and which knowledge pages it uses
CHANGELOG.md         ← dated log of every change to knowledge or documents
knowledge/           ← THE KNOWLEDGEBASE — one markdown page per topic
                       (these pages ARE the couple wiki on the Hub)
data/vendors/        ← vendor directory data (source for the wiki directory + PDF)
documents/           ← document definitions: layout + which knowledge sections to include
templates/           ← Soho Word template and brand assets (fonts, logo)
docs/hub-spec/       ← Soho Wedding Hub specification (for Claude Code)
output/              ← generated .docx / .pdf (never edited by hand)
```

### Knowledge page format

Every page in `knowledge/` starts with frontmatter:

```yaml
---
id: vendor-access            # stable ID, referenced by register.yaml
title: Vendor Access & Bump-in
audience: [couples, vendors]  # couples | vendors | internal
wiki: couple                  # which wiki shows it: couple | internal | none
status: draft                 # draft | approved
last_reviewed: 2026-12-11
open_questions: []            # anything awaiting Evan's decision
---
```

Use `##` headings for sections. A document can include a whole page or a single section
(`vendor-access#arrival`).

---

## 3. Change process

When Evan asks for a change:

1. **Locate** the knowledge page (or vendor record) that owns the fact.
2. **Edit** it there only. Update `last_reviewed`.
3. **Find dependents** in `register.yaml` — every document listing that page.
4. **Show Evan** a short summary: what changed, and which documents/pages are affected.
5. **Rebuild** affected documents into `output/`, bump their version in `register.yaml`.
6. **Log** the change in `CHANGELOG.md` (date, what, why, documents affected).
7. **Commit** with a message describing the change in plain words.

Couple-wiki pages update automatically on the Hub because they render from `knowledge/`.

---

## 4. Voice and tone

- **Marketing** (brochure, website, sales): the voice of the Soho Estate Wedding Brochure and
  website — warm, elegant, heritage, exclusive.
- **SOPs and guides for signed couples and vendors**: concise, professional, specific and
  unambiguous. Clearly numbered and structured. Not long or verbose.
- Australian English (colour, organise, licence).

---

## 5. Document template

**Template: the style used for _Soho Estate – Recommended Vendor Directory 20261209_1_.**
This is the approved style for all couple and vendor documents. It was built from the
*Wedding Furniture Inventory 20261106* (layout, fonts, beige bands, bordered tables) with the
Soho logo and masthead from *Guest Transport 20261113*. Reference copies are in
`templates/reference/`; the logo is `templates/soho-logo.png`.
The Word "Soho Estate – Master Template.dotx" and the Canva master template are **not** used.

- **Page:** A4 portrait (always confirm layout with Evan before building a new document).
- **Masthead:** Soho Estate logo top left; document title in spaced capitals, centred, in The Seasons.
- **Fonts:** The Seasons (titles), Red Hat Display (body), Cormorant Garamond italic
  (category introductions and description lines).
- **Sections:** beige band (`#EFEBE5`) with the section/category name in spaced capitals, followed
  by an italic one-line introduction.
- **Entries:** bordered two-column tables (description left; contact details and Soho comment
  right) with small spaced-capital labels. Rows never split across pages; section headings repeat
  on continuation pages.
- **Footer:** document title and page number, right-aligned.
- **Text colour:** dark charcoal throughout — no light grey text.
- **Workflow:** build in Word → publish as PDF. Word is output-only.
- **Contacts box:** Primary — Evan Jones, Venue Manager; Secondary — Kate Sagar;
  events@sohoestate.com.au (details held in `knowledge/contacts.md`).
- The template file is kept in `templates/`. Licensed fonts are not committed.

---

## 6. Vendor directory

- Source: `data/vendors/` (see its README for fields).
- `soho_comments` are **couple-facing** (shown in the wiki and PDF).
- `internal_notes` are **never** published.
- The Claude Sheet "Soho Estate – Master Vendor List" was migrated here on 2026-12-11 and is
  retired as master. Never update it as a source; use it only for import/export.
- Details we don't have are left blank in the data and left out of published versions. Never use "TBC" or "TBA".

---

## 7. Open decisions (keep current)

- Second wiki: purpose and audience not yet defined (internal SOPs? vendor-facing?).
- Vendor access times: Packages doc (2 days prior, 9am–5pm) vs Vendor Guide
  (7:30am–5pm day before; from 7:30am on the day).
- Equipment collection window: 1 day vs 3 business days.
