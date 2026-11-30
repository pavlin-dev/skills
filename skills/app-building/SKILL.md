---
name: app-building
description: How to build an app or website so that it respects the user's attention and can be shown, watched and debugged later. First and most important - attention - every screen has one job and shows by default only what that job needs, with everything else (optional fields, rare actions, settings, details, explanations) one labelled click away instead of all at once; fewer text inputs, defaults and choices instead of typing, one primary action, what must never be hidden, and a script that counts what a screen puts in front of a person. Also covers building the project so any screen in any state can be opened without logging in (demo mode, named scenarios, a state catalog, a guard that keeps it off production), being able to see what happens in production (error tracking, analytics tied to questions, logs, read-only access for investigating, a "how to investigate" note), and, for a PWA or mobile web, staying fast on a slow or missing connection while using little data (a caching rule per kind of data, optimistic writes with a queue, honest offline state). Use whenever building or changing any screen, form, dialog, dashboard, settings page or other UI, when starting or scaffolding a new app, website or PWA, when adding sign-in, error tracking, analytics, logging or an admin area, when the agent needs to show or screenshot the UI during a session, and when the user says a screen is cluttered, overwhelming or has too many fields.
---

# App building

Four things an agent tends to leave out when it builds an app, because nobody asks for them in the task: the screen that shows too much, the UI that cannot be shown without an account, the production nobody can see into, and the app that only works on good wifi.

The first one applies to every screen and is the one agents get wrong most often. Read it before touching any UI, even for a small change. The other three are set up once, early in the project, and are much more expensive to add later.

If the project is a first version nobody has paid for yet, the `opportunity-prototype` skill decides what gets built at all. This skill is about how the built part behaves.

## 1. Attention: do not show everything at once

**A person's attention is the scarcest thing on the screen. Every field, button, number and sentence spends some of it. Show what the person needs for what they came to do, and put the rest one click away.**

Agents do the opposite, for understandable reasons: showing everything feels complete and safe, and the data model is right there, so every column becomes a field and every capability becomes a button. The result works and nobody wants to use it. **The data model is not the screen.**

### Before building a screen

Write these down (in the plan or a comment, three lines is enough):

1. **The job.** What the person came to this screen to do, in one sentence. If it needs "and", it may be two screens.
2. **The primary action.** The one thing most people do here. It gets the visual weight. Everything else is quieter.
3. **What the job needs.** Only this is visible by default.

Then list everything else you were about to put on the screen and give each item a place from the table below. "Visible by default" is a place an item has to earn: most people need it on most visits.

| Where it goes | For what |
|---|---|
| a labelled disclosure in place ("Add a note", "Delivery options") | optional fields, rare options |
| a menu on the item (the three dots) | rare actions on one thing: duplicate, archive, export |
| a detail view opened by a tap | everything about one item beyond what identifies it |
| settings or a secondary screen | things set once and left alone |
| the moment it becomes relevant | a question that only matters after a certain choice |
| nowhere | things nobody asked for and no decision depends on |

### Text inputs cost the most

Typing is the most expensive thing to ask of a person, especially on a phone. For each field, try these in order and stop at the first that works:

1. **Do not ask.** Derive it (time zone, language, country from the browser), reuse what was entered before, or decide it is not needed.
2. **Ask later**, at the moment it is needed. A delivery address belongs to the first order, not to sign-up.
3. **Default it**, and let the person change it. A prefilled value they can confirm beats an empty box.
4. **Offer choices** instead of typing: buttons, chips, a picker, a toggle, suggestions from earlier entries.
5. **Only then a text field**, one that says what it wants, with the right keyboard type and autofill.

Also:

- **Optional fields are not shown as empty boxes.** A link ("Add a note") opens the field. A form with three visible fields and two links gets finished more often than the same form with five boxes.
- **Existing values are shown as text, edited on click.** A profile or a record that already has data is a page to read, not a wall of filled inputs.
- **One field can replace several**: one "name" instead of first and last, one search box instead of five filters, a pasted link that fills the rest.
- **Creating something needs the minimum to exist** (often just a name). The rest is filled in on the thing itself, when wanted.

### The same rule outside forms

- **Lists and tables**: the two to four things that identify a row and drive a decision. Other columns go to the detail or to a column chooser.
- **Dashboards**: the few numbers someone acts on. A number nobody would do anything different because of is decoration.
- **Actions**: one primary button per view. Two equally loud buttons mean the screen has not decided.
- **Explanations**: no paragraph of instructions above the form. A short label, help next to the thing it explains, shown when the person gets there. If a screen needs a manual, change the screen.
- **Empty and first-run states**: one sentence and the one action that starts things, not a tour of every feature.
- **Notifications, badges, banners**: each one claims attention away from the job. Only for things the person must act on.

### What must stay visible

Hiding has a cost too: what people cannot see, they do not find. These never go behind a click:

- the primary action and everything required to complete the job
- errors, and the state that changes what the person should do next (unsaved, offline, failed, expired)
- the price, and any consequence that cannot be undone
- the doorway itself: every hidden group has a visible, specific label ("Delivery options", not "More"), and what is inside is one click away, not three

And do not overdo it:

- **Do not split a short form into steps.** Five related fields on one screen are fine. A wizard is for long flows where later questions depend on earlier answers.
- **If most people open a disclosure, it should be open.** When analytics exist (part 3), use them: what is opened almost every time moves to the default view, what is never used gets removed.
- **Hover-only reveals do not exist on touch screens.**
- **Experts' tools are different.** A screen someone works in all day (a trading desk, an editor, a back office table) can be dense, because its users trained for it. Decide by who uses it and how often, and say which case it is.

### Weak and better

| Weak | Better |
|---|---|
| "New project" form with name, description, colour, icon, visibility, team, tags, due date | a name field and "Create". The rest is edited on the project. |
| sign-up asking for name, company, phone, role, address | email (or a sign-in provider). Ask the rest when a feature needs it. |
| settings page with forty options in one scroll | groups with the five most used on top, the rest behind named sections |
| table with fourteen columns | four columns, tap for the detail |
| card with six buttons | one button and a menu |
| filter bar with eight inputs always open | search box and a "Filters" button showing how many are active |
| three paragraphs explaining the page | a clear heading, and help text at the one field that needs it |

### Check before showing it

Do this for every new or changed screen, before saying it is done:

1. **Look at it** in the size it will be used at (a phone width if it is used on phones). Take a screenshot, do not judge from the code.
2. **Count.** `scripts/attention-audit.mjs <url>` opens the page, counts what is visible in the first viewport (text inputs, other controls, buttons and links, words) and flags counts above its thresholds. It needs Node and Playwright (`npm i playwright`, then `npx playwright install chromium` if no browser is installed; set `CHROME_PATH` to use an existing Chrome or Chromium). `--help` lists the options. The thresholds are rules of thumb, not standards: a flag means "justify this or cut it", not "fail".
3. **Squint test.** Blur the screenshot or look at it for one second. What stands out should be the primary action and the thing it acts on. If nothing stands out, or five things do, it is not done.
4. **Remove test.** For each element ask: if this were gone, would most people notice today? If not, move it or delete it.
5. **Tell the user what you hid and where**, in one or two lines, so they can disagree. A hidden thing the user wanted visible is cheap to fix when said, and expensive when discovered.

## 2. Showable without logging in

During a session the agent has to show the UI to the user many times: after each change, in each state. If that needs an account, a database and three services, it will not happen, and the UI gets judged from code. Build the project from the start so that **any screen in any state opens with one command and one URL, with no account and no network**.

- **One seam for data.** The UI gets its data through one layer (a module, a set of functions, a client). It has a real implementation and a demo implementation with the same types. Nothing in a component knows which one it is talking to.
- **Named scenarios**, not one happy sample: `empty`, `typical`, `full` (many items, very long names, large numbers), `loading`, `error`, plus one per role or plan if screens differ by them. Most UI bugs live in `empty`, `full` and `error`, and those are exactly the states real data rarely shows on demand.
- **A demo mode switch** set when the app starts or builds (an environment variable or a build flag), with the scenario chosen by a URL parameter or a small switcher shown only in demo mode.
- **A fake session.** In demo mode the app acts as signed in as a named demo user. The real sign-in code is not changed, weakened or given a bypass.
- **It must be impossible on production.** A URL parameter or a cookie alone never turns it on. If demo mode is requested in a production environment, the app refuses to start. Where the build tool allows it, the demo code is not in the production bundle at all. Write a test for this guard.
- **A state catalog**: one page (demo mode only) that links to every screen in every scenario. It is the list of what to look at and what to screenshot. If the project already uses a component workshop such as Storybook, use that for components and keep the catalog for whole screens.
- **Deterministic.** Fixed "now", fixed random seed, no calls to the outside, so two screenshots of the same state are identical and a difference means a real change.
- **One line in the README** saying how to start it (the command and the catalog URL). An agent in a later session must find it without searching.
- **Keep it true.** Demo data uses the same types as real data, so a changed field breaks the build instead of silently drifting. Reuse the scenarios in tests.

When the thing to show is backend behaviour, not just the screen, add a seed script that fills a local database with the same scenarios. A single static page does not need any of this.

## 3. See what happens in production

After launch two kinds of questions come up: "what broke for this person?" and "what do people actually do?". Both should be answerable by looking, not by guessing. Set this up with the first deploy, because data that was not collected cannot be collected afterwards.

If the hosting platform has its own way of wiring error tracking, analytics or logs (it injects the configuration, or documents an integration), read that and use it instead of wiring your own.

**Errors** (Sentry or a similar tracker):

- frontend and backend both report, including unhandled errors and failed background jobs
- every event carries the release (commit or version) and the environment, and source maps are uploaded so the stack trace points at real code
- the signed-in user's id is attached (the id, not the email or name)
- errors are not swallowed: an empty `catch` hides exactly what you will want to know
- prove it works: trigger one deliberate error in each part after deploy and see it arrive

**What people do** (product analytics):

- Start from questions, not from "track everything". Write down the few things the user wants to learn (do people finish the main flow, where do they leave, which feature is used, do they come back) and make sure each has events that answer it.
- **Every step of the main flow is an event**, named as an action in one consistent form (`order_started`, `order_paid`), with the properties needed to split it (plan, source, variant). Every new feature ships with its events. A feature without events is a feature nobody can evaluate.
- Automatic capture of page views and clicks, where the tool has it, is a cheap base for "what do people click". It does not replace named events: a pile of anonymous clicks answers little.
- No personal data in events (no emails, names, typed text). Do not record what people type.
- Whether consent is needed depends on the tool and on where the visitors are. Check before launch, and prefer a tool that works without cookies when the choice is open.
- Keep your own traffic out: demo mode, tests and local development do not send events to production.
- Prove it works: do the main flow once on the deployed app and find your own events.

**What happened** (logs): structured (JSON), one request id through the whole request and attached to the error report, the important business moments logged with ids (order created, payment failed, email sent), and never secrets, tokens or personal data.

**Looking inside** when the above is not enough. Go down this list only as far as needed, and agree it with the user at the start of the project, because each step widens access to other people's data:

1. logs, the error tracker and analytics (above). This answers most questions.
2. a version or health endpoint that says which commit is running and whether its dependencies answer
3. read-only access to the data: a database user that can only read (ideally on a replica), or a read-only admin page listing recent records and their state
4. "view as this user", only if support really needs it: every use is logged, and it cannot write unless explicitly allowed

For any such access: its own credential (not the app's), stored where secrets are stored and never in the repository, the least rights that do the job, an audit trail of who looked at what, and no built-in default password. An admin area nobody asked for is an attack surface, not a feature.

**Write down how to investigate.** A short section in the project's README or agent instructions: where errors, analytics and logs are, how to find one user's trail (which id to search), how to see what is deployed. Without it the next session starts from zero.

## 4. If it is a PWA or used on phones: slow and offline

Skip this part for a desktop back office on office wifi. For anything people open on a phone, assume a slow connection, a connection that drops, and a data plan they pay for. The goals pull against each other (instant response and little data both want caching, correctness wants the network), so the first step is a decision, not code.

**Decide per kind of data what may be stale**, with the user where it touches money or availability:

| Kind | Rule |
|---|---|
| app shell (HTML, JS, CSS) | precached, versioned, served from cache |
| static files with a hash in the name, fonts, icons | cache first, kept long |
| content that changes slowly (lists, articles, profiles) | show the cached copy at once, refresh in the background, show how old it is |
| things that must be right (price, balance, stock, permissions) | network first with a short timeout, and if offline say so instead of showing an old value as current |
| what the user writes | applied on screen at once, stored in a local queue, sent when the connection allows |

**Fast response:**

- every tap shows a result at once (optimistic update or an immediate state change), never a frozen screen waiting for the server
- a screen opens from cache or as a skeleton. A blank page with a spinner is the failure this part exists to prevent.
- every request has a timeout, and the slow case has a designed state

**Little data:**

- do not download what has not changed: cache headers and conditional requests (ETag) for the API too
- ask for only what the screen shows: pagination, only the needed fields, no "load everything and filter in the browser"
- images in the size they are displayed, in a modern format, loaded when they come near the viewport
- split the JavaScript so a screen loads its own code, and precache only the shell and the main flow, not the whole app
- no preloading of things the person may never open when the browser reports a data-saving preference

**Honest about its state:**

- a visible sign when offline and when showing an old copy (with its age), and a mark on things not yet sent
- queued writes survive closing the app, are retried, and a write that finally fails is shown to the person, not dropped
- decide what happens when the same thing was changed in two places (last write wins, or ask), before it happens
- background sync is not available in every browser (Safari on iPhones notably), so also send the queue when the app opens and when the connection returns
- the browser may delete cached data to free space. The cache is never the only copy of something the person made.
- a new version must reach people: version the caches, delete old ones, and offer or apply the update, or users stay on old code for weeks
- nothing private in a cache that outlives sign-out: clear cached personal data when the person signs out

Use the framework's PWA support or a library such as Workbox instead of a hand-written service worker. The edge cases are where hand-written ones fail.

**Test it, because none of this shows on a developer's connection:** throttle the network to slow mobile in the browser's developer tools or the test runner, then check the first load, a repeat load, a load fully offline, and a write made offline that syncs after reconnecting. Note the transferred size of the first and the repeat visit, and compare after changes.

## Before saying it is done

- [ ] every new or changed screen: job and primary action named, looked at in real size, counted, hidden things reported to the user
- [ ] no optional field shown as an empty box, no screen with two equally loud actions
- [ ] every screen opens in demo mode in the `empty`, `typical`, `full`, `loading` and `error` scenarios, and demo mode cannot start on production
- [ ] a deliberate error and the main flow's events were seen arriving from the deployed app
- [ ] the README says how to start demo mode and how to investigate production
- [ ] if it is used on phones: loads offline after the first visit, a write made offline arrives later, old data is marked as old

## Traps

- **Completeness mistaken for quality.** "It shows everything" is the problem, not the achievement.
- **Hiding as the new default.** A main action in a menu, a required field behind "More", a label that does not say what is inside. Hide the rare, not the needed.
- **The form that mirrors the table.** One input per column, in column order.
- **Demo mode reachable in production**, or a sign-in bypass added "just for testing".
- **Demo data with only the happy case**, so empty, overflowing and failing screens are first seen by real users.
- **Tracking everything and answering nothing**: hundreds of events, none tied to a question, nobody looks.
- **Tracking nothing until the question comes**, when the data is already lost.
- **Personal data in events or logs.**
- **An admin login with full rights** created by default, with a password in the repository.
- **Caching everything** and showing a week-old price as today's, or caching nothing and showing a spinner in the tunnel.
- **Offline writes silently lost.**

## How solid this is

Part 1 is long-standing interaction design practice (progressive disclosure, reducing form fields, one primary action), and the direction is well supported: shorter, simpler forms are completed more often. The thresholds in the audit script are rules of thumb chosen to catch obvious overload, not measured limits. Parts 2 to 4 are common engineering practice. Browser support for offline features changes, so check the current state for the browsers the project targets.
