# Soho Wedding Hub — Specification and Decisions Summary

As of 11 December 2026. The Hub is now being built as **Soho Manager**, a Claude-based app that runs the Soho Estate wedding business from first enquiry to the end of the wedding weekend. The live spec is "Soho Manager — Requirements" (https://claude.ai/artifact/6TYjGon9MJcMhsTm5JRCA2, rev 41); this is a summary of it plus the decisions made in the project's chats.

## How the Hub got here

| Period | Approach | Outcome |
|---|---|---|
| Aug–Sep 2026 | Notion "Light System": seven databases (Weddings, Payment Schedule, Timeline/Run Sheet, Decision Areas, Tasks, Vendors, Recommended Vendors) | Dropped: Notion filters don't enforce couple data isolation; setup took ~8 minutes and 16 filter edits per wedding |
| Aug 2026 | Requirements v2 (platform-agnostic), then v3 re-expressed for Basecamp | v3 is the one project doc; Basecamp was strong on isolation and couple experience but weak on fields, status and views |
| Aug–Nov 2026 | Asana, Trello, Todoist, Aisle Planner compared | No tool chosen. Todoist: no read-only access, templates can't count back from a wedding date. Trello: guests become paid seats across boards. Asana: best on structure but harder for couples |
| Nov 2026 | Arbour trialled | Its screens are now the look-and-feel guide |
| Dec 2026 | Build a custom app with Claude: Soho Manager | Current direction |

## Scope

- About 20 multi-day weddings a year, up to roughly 30 active at once.
- Track prospects and convert them to clients when they sign.
- Manage each couple's planning through to the wedding.
- Run each wedding weekend stage by stage from a run sheet.
- Give each couple a private online dashboard they can view and update.
- Keep shared directories of recommended vendors and of everything Soho provides.

## Architecture

| Part | Who sees it | Holds |
|---|---|---|
| Soho Manager (one private page) | Evan only | Pipeline, all couple records, private notes, Gmail threads, staff and contractor instructions, Soho tasks, setup checklists, master templates, combined calendar, open-questions list |
| Couple dashboard (one page per couple) | That couple (Editor) and Evan | Couple-facing run sheet, decisions, questionnaire, questions and replies, client tasks, meetings, messages, payment schedule with "mark as paid", vendors, documents marked visible |
| Couple Guide (one shared page) | All couples, view only | Vendor directory, inventory catalogue, other shared resources |

- A couple page is created from the template when a couple signs.
- Claude copies couple changes back into Soho Manager and pushes Soho updates out, on request and on a schedule (frequency open, G1).
- Every page keeps version history. At wrap-up the couple's access is removed and their page archived.
- Supporting setup: the Claude project "Soho Wedding Hub"; Gmail and Google Calendar connected, Google Drive to add; Drive folders for documents only, named `YYYY-MM-DD Surname-Surname`; scheduled tasks later (daily deadline digest, new enquiries into the pipeline).

## Features in the spec

| Area | What it does |
|---|---|
| Client lifecycle | Enquiry → Prospect → Signed → Planning → Wedding weekend → Wrap-up, plus Lost/archived. Signing converts a prospect and copies in the run sheet template. Stages still to confirm (B7, I2, I3) |
| Couple record | Both partners' details; start, end and wedding dates; package (1/2/3-day); extra nights; guest numbers; wedding party size; other contacts; important family and friends; contract, payments; decisions; run sheet; activity log |
| Gmail | All threads with the couple's addresses shown on their record, newest first, Evan only |
| Vendors per couple | 16 slots: day-of coordinator, wedding planner, celebrant, photographer, videographer, content creator, florist, stylist, hair and makeup, food catering, beverage catering, entertainment, extra marquee/furniture/equipment hire, other services, guest accommodation (non-Soho), guest transport. Each links to the directory or is a one-off |
| Documents | Per-couple files (contract, invoices, floor plans, supplier details), each marked visible to the couple or private |
| Payment plans | Monthly $1,000 + GST ($1,100) by the couple's automatic transfer; or staged 10% on booking, 40% 30 days after booking, 50% 60 days before the wedding, invoiced by Soho. Recorded first in a spreadsheet |
| Security bond | Charged 30 days before the wedding; held, then refunded or partly kept with a note |
| Packages and extras | 1/2/3-day packages priced by guest numbers; extra cottage nights before or after, invoiced to the couple |
| Key dates | Up to 5 planning appointments, the wedding weekend, payments and other deadlines |
| Calendar | Own calendar: list and grid views by year, month, week and day; weddings as bars; on/off filters (bookings, enquiries, payments due, tasks, meetings, unavailable time); period summary; Google Calendar sync; Evan can block unavailable dates |
| Run sheet and decisions | All decisions organised by the Soho run sheet, focused on what Soho needs to know and provide. Shown as a run sheet and as a calendar. Entries follow the package length |
| Run sheet entries (3-day) | Week-before deliveries; couple arrival; day before (setup, rehearsal, small dinner); wedding day: guest arrival, welcome area and drinks, ceremony, photography, cocktail hour, casual hour, reception, entertainment, guest departure; day after: recovery activities |
| Entry layers | Day and times; options and recommendations; what Soho provides; couple decisions; Soho setup; couple and helpers styling and vendor setup; staff and contractor instructions (Evan only). Any can be "Not applicable". Marked upcoming, in progress or done on the day |
| Soho accommodation | 1-day: daytime only unless an extra night is paid; 2-day: the middle night; 3-day: to confirm |
| Couple dashboards | Couples see their dates, appointments, decisions, couple run sheet, vendors and directory links; edit details and choices via online forms; changes show in their record and activity log |
| Standard questionnaire | One master question bank; couples answer online, save partway and change answers; decision answers update the run sheet |
| Questions and requests log | Date, channel (dashboard, email, SMS, phone, in person), question, status, response, link. One list of all open questions, oldest first. Dashboard questions go straight into the log and Evan's reply shows on the dashboard |
| Tasks | Task, due date, done; linked to a run sheet entry, a vendor category or nothing. Client tasks show to the couple; Soho tasks stay private |
| Meetings | Shown on the couple dashboard and added to Evan's Google Calendar; notes can create tasks and log questions |
| Messages | One shared conversation per booking; Soho is alerted to new couple messages |
| Setup checklist | Master checklist grouped by run sheet entry, copied per wedding, ticked off on a phone |
| Vendor directory | Shared with all couples; business, contact, website, service area, price guide, photos, Soho comments. Couples contract with vendors directly |
| Inventory catalogue | Tables, chairs, linen, arbours, lighting, signage and more; photos, dimensions, quantity owned, suitable spaces; stock warning when a wedding needs more than Soho owns |
| Interface (from Arbour, to confirm) | "Needs you" overview; enquiries board by stage; booking record with header, stage tracker and tabs (Overview, Money, Documents, Day of, Messages, Activity); "Brief me" summary button; inbox with "Needs linking"; bottom bar: Overview, Sales, Bookings, Tasks, Payments, Inbox |

## Build phases

1. Sharing test — done 1 Dec 2026.
2. Core: pipeline, couple records, key dates, Gmail threads.
3. Planning: run sheet template, couple decisions, vendor linking.
4. Directories: vendor directory and inventory catalogue.
5. Couple dashboards: live, with online editing that flows back to records.

## Decisions made

| Date | Decision | Source |
|---|---|---|
| 1 Dec 2026 | Build a custom Claude-based app (Soho Manager) rather than adopt an off-the-shelf tool | Wedding venue management app chat |
| 1 Dec 2026 | Three-part architecture: private Soho Manager, one dashboard per couple, shared Couple Guide | Same |
| 1 Dec 2026 | Couples invited by email as Editors to their own page only; they sign in to Claude. Evan accepts that Editors could republish their own page | Same (sharing test passed) |
| 1 Dec 2026 | Private notes, staff instructions, pricing notes and emails never go on couple pages | Same |
| 1 Dec 2026 | Evan is the only internal user | Same |
| 1 Dec 2026 | Decisions organised by the Soho run sheet, shown as run sheet and calendar | Same |
| 1 Dec 2026 | Couples can mark payments made; nothing is flagged overdue; bank reconciliation is later | Same |
| 1 Dec 2026 | Five build phases, sharing test first | Same |
| 1 Dec 2026 | Requirements kept in one living doc with a change log; open questions collected there for Evan to answer; Claude asks before merging the older v3 requirements | Same |
| Oct 2026 onward | Client documents (vendor directory, guest transport document, furniture summary and others) are produced as Word docs from the Word master template; a Canva master template also exists | Soho document template chat; Soho wedding content — sales, marketing, ops project |
| Sep 2026 | Cashflow and cross-wedding reporting descoped to the finance spreadsheet | Planning template selection chat |
| Sep 2026 | Favour 95% of functionality at 70% of complexity | Same |
| Sep 2026 | Shared resources kept centrally and linked, not copied into each couple's space | Same; Todoist chat |
| Sep 2026 | Email stays the channel for chasing couples | Same |

## Open questions (from the live spec, unanswered)

- **A. Files to send:** current run sheet, standard question list, sample payment spreadsheet, package price list, vendor list, inventory list, template wording for one run sheet entry.
- **B. Weddings and run sheet:** 3-day cottage nights; which days a 2-day wedding uses and which entries drop out; the 3–4 ceremony locations; whether couples see "Soho setup"; staff instructions hidden from couples; which times couples can change; pipeline stages.
- **C. Couples and dashboards:** couples view or pick inventory; public vs private vendor comments; who flags questions in emails; auto-emailing couples on replies.
- **D. Money and dates:** Google Sheets or Excel, one per couple or master; whether the spreadsheet stays master; auto-calculating 10/40/50; bond amount; cottage count, beds and rates; other key dates.
- **E. Setup:** where files live today; connecting Google Drive; Google Calendar as main calendar.
- **F. Carried over from v3:** per-entry status (Not started, In discussion, Decided, Not applicable); couple and Soho to-dos and setup checklist; private notes per couple; extra Couple Guide content (locations, site maps, policies, accommodation, transport, inspiration); ~30 active weddings; reporting in the spreadsheet.
- **G. Sync:** how often Claude syncs couple changes; who sends the first invite.
- **H. Tasks, meetings, messages:** separate questions log vs flagged messages; who counts as "everyone on the booking"; setup checklist visibility; an existing checklist; couples suggesting meeting times; email alerts to couples.
- **I. Calendar and interface:** which items go to Google Calendar and which calendar; Arbour booking stages; enquiry stages; which Arbour ideas to keep; the missing couple portal screenshot.
