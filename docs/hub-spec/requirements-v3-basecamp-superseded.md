# Soho Estate — Wedding Management System
## Requirements v3 — Basecamp Implementation Design

**Version:** 3.0
**Date:** 27 August 2026
**Supersedes:** v2.0 (platform-agnostic)
**Purpose:** Re-express the requirements against Basecamp's actual structure, so limitations and workarounds are visible and the requirements can be simplified where the compromise isn't worth it.

### How to use this document
Every requirement is marked with one of four flags:

- ✅ **NATIVE** — Basecamp does this directly, no compromise
- 🔧 **WORKAROUND** — achievable, but not how Basecamp is designed; explained in §6
- ⚠️ **DEGRADED** — partially achievable; you lose something real
- ❌ **GAP** — not achievable; requires dropping the requirement or a second tool

**Sections 7 and 8 are the ones to read first if you're short on time.** §7 lists the decisions only you can make; §8 lists what must be verified before committing.

---

## 1. What Basecamp Actually Gives You

Basecamp has no databases, no custom fields, no filters, and no views. Each **project** contains a fixed set of tools, each of which can be switched on or off:

| Tool | What it is | Use here |
|---|---|---|
| **Message Board** | Announcements with threaded comments | Welcome message, updates, questions |
| **To-dos** | Multiple named lists; each item has assignee, due date, notes, comments | Tasks, milestones, decision progress |
| **Docs & Files** | Rich text documents and file storage, in folders | Decision guidance, run sheet, overview |
| **Card Table** | Kanban board with named columns | **Decision status** — see §6.1 |
| **Schedule** | Events (incl. multi-day) and dated to-dos; iCal subscribe | Meetings, venue hire, milestones |
| **Campfire** | Real-time chat | Off — adds noise |
| **Check-ins** | Recurring automated questions | Off |

The whole design below works within these seven tools. Nothing else is available.

---

## 2. Proposed Structure

```
SOHO BASECAMP ACCOUNT
│
├── 📋 Wedding Project Template          (duplicated per wedding)
│
├── 💍 Smith Wedding                     (shared with Smith couple)
├── 💍 Jones Wedding                     (shared with Jones couple)
├── 💍 [28 more active weddings]
│
├── 🔒 Smith Wedding — Internal          (Soho only) ⚠️ see §7.1
├── 🔒 Jones Wedding — Internal          (Soho only)
│
├── 📚 Soho Resources                    (shared with all couples) ⚠️ see §7.2
│
├── 🏛 Soho Operations                    (Soho only — vendor directory, admin)
│
└── 🗄 Archived                           (completed weddings, archived not deleted)
```

**Project count at steady state:** 30 wedding projects + 30 internal projects + 2 shared = **62 active projects**, growing by ~60/year before archiving. Basecamp handles this, but note the sidebar becomes long — projects can be organised into groups.

---

## 3. Anatomy of a Wedding Project

This is the template that gets duplicated for each new wedding.

### 3.1 Message Board
- **Welcome to your Soho wedding planning space** — pinned post explaining how to use it ✅ NATIVE
- Ongoing announcements from Soho ✅ NATIVE
- Couples post questions as messages, Soho replies in comments ✅ NATIVE

### 3.2 Docs & Files

```
📁 Start Here
   📄 Your Wedding Overview
   📄 How This Space Works

📁 Planning Decisions
   📄 01 — Soho Accommodation
   📄 02 — Guest Welcome
   📄 03 — Ceremony
   📄 04 — Cocktail Hour
   📄 05 — Casual Hour / Games
   📄 06 — Reception
   📄 07 — Food & Beverage
   📄 08 — Styling & Decor
   📄 09 — Photography
   📄 10 — Entertainment
   📄 11 — Transport
   📄 12 — Pre-Wedding Day Activities
   📄 13 — Wedding Recovery Activities

📁 Your Wedding Day
   📄 Run Sheet — Couple Version
   📄 Your Vendors

📁 Reference
   📄 Link to Soho Resources
```

**Each decision document contains** (same five-part structure as the Notion build): reference links → about section → available options → decision capture fields → questions raised as document comments. ✅ NATIVE — this is what Basecamp documents are for, and your existing written content transfers directly.

**Your Wedding Overview** holds as plain text: partner contacts, wedding date, venue hire dates, wedding type, package, guest count, coordinator details, venue hire fee, payment plan type, security deposit. 🔧 WORKAROUND — these were structured fields in v2; here they're a formatted document. Perfectly readable, but not filterable or sortable.

### 3.3 Card Table — "Decision Progress"

**This is the centrepiece of the design.** See §6.1 for why.

Columns: **Not Started · In Discussion · Decided · Not Applicable**

13 cards, one per decision area, each linking to its document. Both you and the couple see, at a glance, exactly where every decision stands. Cards move left to right as planning progresses; irrelevant areas move to Not Applicable.

🔧 WORKAROUND — but a strong one. It delivers your primary requirement (status of everything, visible to both parties) using a native Basecamp tool.

### 3.4 To-do Lists

| List | Contents | Visible to couple |
|---|---|---|
| **Your To-Dos** | Couple's actions with due dates | Yes |
| **Payment Milestones** | Deposit due, 50% due, monthly reminders | Yes |
| **Soho To-Dos** | Soho's planning actions | ⚠️ §7.1 |
| **Wedding Day Setup** | 20+ execution tasks | ⚠️ §7.1 |

✅ NATIVE for assignment, due dates, notes, comments, completion, and notification.

### 3.5 Schedule

| Item type | Example | Appears in couple's calendar |
|---|---|---|
| **Event — multi-day** | Venue Hire: 26–28 Dec | Yes ✅ |
| **Event** | Site visit, 10 Dec 2pm | Yes ✅ |
| **Event** | Wedding Day | Yes ✅ |
| **Event** | Final payment due | Yes ✅ |
| **Dated to-do** | Wedding day setup tasks | Only if they subscribe to "events + assignments" |

✅ NATIVE — multi-day venue hire ranges work, which was a specific v2 requirement.

**The calendar-clutter problem solves itself structurally.** Meetings and milestones are *events*; execution tasks are *dated to-dos*. When subscribing to an external calendar you choose events only or events plus assignments. Your v2 "show in calendar" checkbox becomes unnecessary.

⚠️ DEGRADED on sync — see §7.3.

---

## 4. Shared Resources Project

One project containing the reference library, shared with all couples.

```
📁 Venue Locations        (11 location docs with photos)
📁 Furniture & Equipment  (catalogue with photos)
📁 Site Maps & Layout
📁 Policies & Guidelines  (incl. 11pm noise cutoff)
📁 Nearby Accommodation
📁 Transport Guide
📄 Recommended Vendors
📁 Inspiration Gallery
```

✅ NATIVE for content and images. ⚠️ DEGRADED on privacy — see §7.2.

---

## 5. Requirement-by-Requirement Mapping

### MUST HAVE

| # | Requirement | Flag | Notes |
|---|---|---|---|
| 1 | Automatic data isolation | ✅ NATIVE | Project membership. No filters. Strongest reason to consider Basecamp. |
| 2 | Decisions recorded, both parties | ✅ NATIVE | Documents with comments |
| 3 | Status per decision area | 🔧 WORKAROUND | Card Table, §6.1 |
| 4 | Task tracking, responsibility, due dates | ✅ NATIVE | |
| 5 | Payment milestone reminders | ✅ NATIVE | Events + to-dos |
| 6 | Run sheet — couple version | ✅ NATIVE | Document |
| 7 | Run sheet — operational version | 🔧 WORKAROUND | Second document, §6.2 |
| 8 | Per-wedding calendar, couple-visible | ✅ NATIVE | Project Schedule |
| 9 | Sync to Google and Outlook | ⚠️ DEGRADED | One-way, 8–24hr lag, §7.3 |
| 10 | Calendar excludes execution tasks | ✅ NATIVE | Events vs to-dos |
| 11 | Couple asks questions, gets answers | ✅ NATIVE | Message board + doc comments. Better than the Notion design. |
| 12 | Active / archived | ✅ NATIVE | Archive project |
| 13 | Couples free, low learning curve | ✅ NATIVE | Guests free on all plans |

### SHOULD HAVE

| # | Requirement | Flag | Notes |
|---|---|---|---|
| 14 | Pre-populated guidance per topic | ✅ NATIVE | Template documents |
| 15 | Shared image-rich resources hub | ⚠️ DEGRADED | Privacy, §7.2 |
| 16 | Recommended vendors directory | ✅ NATIVE | Document in shared project |
| 17 | Questions in context of a topic | ✅ NATIVE | Comment on the decision document |
| 18 | Automated couple notifications | ✅ NATIVE | Basecamp's default behaviour |
| 19 | Venue hire as multi-day range | ✅ NATIVE | Multi-day events |

### Dropped from v2 as no longer meaningful

| Requirement | Why |
|---|---|
| "Show in calendar" flag | Superseded — events vs to-dos does it structurally |
| Structured fields for coordinator, fee, deposit | Now notes in the Overview doc; nothing is lost since nothing filtered on them |
| Separate operational Vendors records | Now a document plus associated to-dos |

---

## 6. Workarounds Explained

### 6.1 Decision status via Card Table

Your primary requirement is that both parties can see the status of everything. Basecamp has no status field, and a to-do is binary — which would collapse your four states into done/not-done and lose "In Discussion" and "Not Applicable" entirely.

The Card Table solves this. Columns *are* statuses. Thirteen cards move between them.

**What you gain:** all four states, visible at a glance to both parties, native tool, no configuration per wedding.

**What you lose:** cards are a slightly less familiar interface for couples than a checklist. Each card needs a manual link to its document — the card and the doc are not connected automatically.

**To verify:** that Card Table is available on your plan and visible to guests (§8).

### 6.2 Two run sheets

With no views or filters, the couple-facing run sheet and the operational run sheet are two separate documents that must be kept in sync by hand.

**Recommended split:** couple version lives in the wedding project; operational version lives in the internal project. Write the couple version first, then copy and expand.

**Cost:** roughly 15 minutes of duplicated effort per wedding, and a genuine risk of the two drifting apart.

**Alternative worth considering:** keep using your existing Word run sheet template for the operational version. It already works and prints cleanly. The Basecamp document then only ever needs to be the simpler couple-facing one.

### 6.3 Wedding overview as a document

All the reference attributes (contacts, fee, plan type, deposit) sit in one formatted document rather than fields. Since you've descoped reporting, nothing needs to filter or sum these, so the loss is presentational only.

---

## 7. Decisions Required From You

These are the four places where Basecamp forces a compromise. Each needs your call before the design is final.

### 7.1 Where do internal notes and Soho tasks live? ⚠️ **BLOCKING**

Basecamp project membership tends to be all-or-nothing: if the couple is in the project, they see the project. Your requirement for internal-only content (pricing, risk, disputes, and arguably the wedding-day setup list) has no obvious home.

**Option A — Twin projects.** "Smith Wedding" (shared) and "Smith Wedding — Internal" (Soho only).
- *Pro:* absolute separation, no risk of exposure
- *Con:* doubles projects to 60 active; two places to look; setup effort doubles

**Option B — One project, nothing hidden.** Accept that the couple can see the setup list and Soho's tasks.
- *Pro:* simplest structure by far; arguably more transparent, which suits your personalisation ethos
- *Con:* no home at all for pricing or sensitive notes; couples see operational detail they may find confusing

**Option C — Keep internal notes outside Basecamp entirely,** in the finance spreadsheet or a private document.
- *Pro:* keeps Basecamp clean and single-project; internal notes are low-volume
- *Con:* one more place to look

**My suggestion:** Option C, with the wedding-day setup list left visible in the shared project. It avoids 30 extra projects, and there's little harm in a couple seeing that chairs get set up at 9am. But this is genuinely your call — it depends how much sensitive material you actually keep per wedding.

### 7.2 How do couples access shared resources? ⚠️

A single Resources project shared with 30 couples means every couple can see the other members of that project — other couples' names and email addresses.

**Option A — Accept it.** Low-stakes exposure; couples at a shared venue arguably expect other couples to exist.

**Option B — Publish resources publicly.** If Basecamp supports public document sharing, publish the resource docs to public links and reference them from each wedding project. No membership, no exposure. *Verify in §8.*

**Option C — Host resources outside Basecamp** — on the Soho website or a public Google Drive folder — and link from each wedding project. Also solves image storage and gives better photo galleries.

**Option D — Copy resources into each wedding project.** Full isolation, but 30 copies to update whenever the furniture catalogue changes. Not recommended.

**My suggestion:** Option C. Your resources are marketing-adjacent material anyway, and a website or Drive gallery handles images better than any project tool.

### 7.3 Is the calendar sync lag acceptable? ⚠️

Basecamp's external calendar sync is one-way, and Google or Outlook may take 8–24 hours to pick up new items. A meeting agreed this morning may not appear in your Google Calendar until tomorrow.

**Option A — Accept it.** Basecamp remains the source of truth; the external calendar is a convenience mirror.

**Option B — Keep Google Calendar as your primary scheduling tool** (as you do today) and add meetings to the Basecamp Schedule purely so the couple can see them. Duplicate entry, ~30 seconds per meeting, 3–5 meetings per wedding.

**Option C — Automate with Zapier or Make** to push Basecamp events into Google Calendar immediately. Adds cost and a moving part.

**My suggestion:** Option B. It matches your current workflow and the duplication is trivial at 3–5 meetings.

### 7.4 Is the Card Table acceptable as the status mechanism?

If not, the fallback is a 13-item to-do list with binary status, which loses "In Discussion" and "Not Applicable" — and that materially weakens your primary requirement. Worth testing with a real couple's eyes.

---

## 8. Verify Before Committing

In priority order. **If item 1 fails in a way you can't live with, stop.**

1. **Can any content be hidden from a guest inside a project they belong to?** Documents, to-do lists, individual items — test each.
2. **Can guests see and use the Card Table?** Some tools behave differently for guests.
3. **Can documents be published to a public link?** Determines §7.2.
4. **Does a project template reproduce all 13 documents, the card table, and the to-do lists cleanly?** Time the full new-wedding setup.
5. **Does a 40-row run sheet document print acceptably to A4?**
6. **How do guests experience the mobile app?** Couples will use phones.
7. **Does the sidebar remain usable at 30+ projects?** Check project grouping.
8. **Storage headroom** for an image-heavy resources project, if you keep it in Basecamp.

---

## 9. New Wedding Setup Workflow

1. Duplicate the Wedding Project Template
2. Rename to "[Couple] Wedding"
3. Fill in the Wedding Overview document
4. Add venue hire dates and wedding date to the Schedule as events
5. Add payment milestone events per the agreed plan
6. Move any non-applicable decision cards to "Not Applicable"
7. Invite both partners as guests
8. *(If Option A in §7.1)* duplicate the internal template too

**Estimated: 4–6 minutes, with zero data-isolation configuration.**

Compare to Notion: ~8 minutes, 16 filter edits, and — as established — filters that don't actually enforce isolation.

---

## 10. Cost

| Item | Cost |
|---|---|
| Basecamp Plus, 1 seat | ~USD $15/month (~AUD $23) |
| 60 couple guests | Free |
| **Annual** | **~AUD $280** |

If a second staff member is added, that's a second seat. The flat Pro Unlimited tier only becomes worthwhile at around 20 internal users, which you'll never reach.

---

## 11. Honest Summary

**Basecamp is strong where Notion is weak:** isolation is structural rather than configured, couples are free and need no training, questions and answers are native, and setup is fast.

**Basecamp is weak where Notion is strong:** no fields, no views, no filters, no rollups. Everything is a document or a list, maintained by hand.

**The single biggest open question is §7.1.** If internal content can't be separated within a project, you either accept full transparency with the couple, or you double your project count.

**The second biggest is whether the Card Table carries your primary requirement.** It's an elegant fit on paper. It needs to survive contact with a real couple.

**What this design does not do:** any form of aggregation, calculation, or cross-wedding analysis. You've descoped that to the spreadsheet, so it isn't a loss — but be clear that adopting Basecamp closes that door properly. Adding it back later means adding a second tool.

---

## Appendix — v2 Requirements Removed or Changed

| v2 requirement | v3 status |
|---|---|
| "Show in calendar" checkbox | Removed — events vs to-dos handles it |
| Structured fields for coordinator, fee, plan type, deposit | Now notes in a document |
| Vendors as structured per-wedding records | Now a document plus to-dos |
| Two views of one timeline dataset | Now two separate documents |
| Questions as a structured database | Now message board posts and document comments |
| Decision-area status as a select field | Now Card Table columns |
| Conditional logic by wedding type | Already removed in v2; cards move to Not Applicable |
