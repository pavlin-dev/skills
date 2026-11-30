---
name: app-building
description: How to build an app or website so that it respects the user's attention and can be shown, watched and debugged later. First and most important - attention - every screen has one job and shows by default only what that job needs, with everything else (optional fields, rare actions, settings, details, explanations) one labelled click away instead of all at once; fewer text inputs, defaults and choices instead of typing, one primary action, what must never be hidden, stated as principles with their reasons, plus a script that counts what a screen puts in front of a person. Also covers building the project so any screen in any state can be opened without logging in (demo mode, named scenarios, a state catalog, a guard that keeps it off production), being able to see what happens in production (error tracking, analytics tied to questions, logs, read-only access for investigating, a "how to investigate" note), and, for a PWA or mobile web, staying fast on a slow or missing connection while using little data (a caching rule per kind of data, optimistic writes with a queue, honest offline state). Use whenever building or changing any screen, form, dialog, dashboard, settings page or other UI, when starting or scaffolding a new app, website or PWA, when adding sign-in, error tracking, analytics, logging or an admin area, when the agent needs to show or screenshot the UI during a session, and when the user says a screen is cluttered, overwhelming or has too many fields.
---

# App building

Four things an agent tends to leave out when it builds an app, because nobody asks for them in the task: the screen that shows too much, the UI that cannot be shown without an account, the production nobody can see into, and the app that only works on good wifi.

This skill gives principles, not recipes. Each one comes with its reason, so that you can apply it to a case nobody listed. The concrete things mentioned are examples of the principle, not a list to tick off. When a principle and an example disagree in your situation, follow the principle.

**Part 1 applies to every screen and is the one agents get wrong most often. Read it before touching any UI, even for a small change.** Parts 2 to 4 are decided once, early in a project, and are expensive to add later.

If the project is a first version nobody has paid for yet, the `opportunity-prototype` skill decides what gets built at all. This skill is about how the built part behaves.

## 1. Attention: do not show everything at once

**A person's attention is the scarcest thing on the screen. Every field, button, number and sentence spends some of it. Show what the person needs for what they came to do, and keep the rest out of the way until they want it.**

Agents do the opposite, for understandable reasons: showing everything feels complete and safe, and the data model is right there, so every column becomes a field and every capability becomes a button. The result works and nobody wants to use it. Completeness is not quality. **The data model is not the screen.**

### The principles

1. **A screen has one job, and the job decides what is visible.** Before building, say in one sentence what the person came here to do, and what the one thing is that most of them do. That thing gets the visual weight. If you cannot say it, the design is not ready, and adding elements will not fix that.

2. **Being visible by default is earned, not given.** The question for each element is not "could someone need this?" (the answer is always yes) but "do most people need this on most visits?". What passes is shown. What does not pass still exists, in a place that fits how rarely it is needed: opened in place, in a menu, in a detail, in settings, at the moment it becomes relevant. Some things belong nowhere, because no decision depends on them.

3. **Typing is the most expensive thing to ask.** So an empty text field is the last resort, not the first. Before asking, consider whether the answer can be known without asking, asked later when it is actually needed, offered as a default to confirm, or picked instead of typed. What already has a value is something to read, not a filled input.

4. **Hidden must still be findable, and what is needed is never hidden.** Hiding has its own cost: what people cannot see, they do not find. So the way in is visible and says what is behind it, and it is close. And some things always stay in view: what is required to finish the job, anything that went wrong, any state that changes what the person should do next, the price, and consequences that cannot be undone. Hide the rare, not the needed.

5. **Who uses it, and how often, sets the density.** A screen someone opens once a month must explain itself and ask little. A tool someone works in all day can be dense, because its users learned it. Decide which one you are building and say so. The first case is the default.

6. **Judge the screen by looking at it, not by reading the code.** In code, twenty fields look tidy. Look at the rendered screen in the size it is used at and ask what stands out in the first second. It should be the main action and the thing it acts on. If nothing stands out, or everything does, it is not done.

7. **Say what you left out of view.** Tell the user in a line or two what you hid and where. Their disagreement costs a minute now and a redesign later. And when real usage data exists, let it correct you: what people open almost every time belongs in view, what nobody uses belongs nowhere.

### What this looks like

These are illustrations, not rules:

| Showing everything | Spending attention carefully |
|---|---|
| a "new project" form with name, description, colour, icon, visibility, team, tags, due date | a name and "Create". The rest is edited on the project, when wanted. |
| sign-up asking for name, company, phone, role, address | an email. The rest is asked when a feature needs it. |
| an optional note as an always-present empty box | "Add a note", which opens the box |
| a table with fourteen columns | the few that identify a row and drive a decision, the rest in the detail |
| a card with six buttons | one button and a menu |
| three paragraphs explaining the page | a clear heading, and help next to the one thing that needs it |
| a dashboard of every number available | the few numbers someone would act on |

The same thinking covers everything that claims attention: lists, tables, dashboards, explanations, empty states, notifications, badges.

Do not swing to the other extreme. A short form split into five steps, a main action buried in a menu and a link called "More" are the same mistake mirrored: the person now has to work to find what they came for.

### A tool for principle 6

`scripts/attention-audit.mjs <url>` opens a page and counts what is visible before scrolling (text inputs, other controls, buttons and links, words), and marks counts above its thresholds. It needs Node and Playwright (`npm i playwright`, then `npx playwright install chromium` if no browser is installed, or set `CHROME_PATH` to an existing Chrome or Chromium). `--help` lists the options.

It is a prompt to look, not a judge. The thresholds are rules of thumb, a screen can pass the count and still be unclear, and a dense expert tool will rightly exceed them. A mark means "justify this or cut it".

## 2. Showable without logging in

**Looking at the UI must be cheap, or it will not happen.** During a session the agent should show the user the screen after each change and in each state. If that takes an account, a database and three services, the UI gets judged from code instead, and part 1 fails with it. So build the project from the start so that any screen can be opened in any state, quickly, with no account and nothing outside the machine.

The principles:

1. **The states that are hard to reach are the ones that matter.** Real data shows the ordinary case. Bugs and ugliness live in the others: nothing there yet, far too much, very long values, still loading, failed, a different role. Each of these should be something you can ask for by name, not something you wait for.

2. **The screen should not know where its data comes from.** When data reaches the UI through one place, that place can be swapped for prepared data without touching the screens. This is the same seam that makes the UI testable.

3. **The demo path never weakens the real one.** Do not add a way around sign-in. A demo is a separate mode that acts as a made-up user, and it must be impossible to switch on where real users and real data are: not by a URL, not by a cookie, not by accident. Treat this as a security property and verify it.

4. **Same input, same picture.** If time, randomness or the network leak into the demo, two looks at the same state differ, and a real change cannot be told from noise.

5. **Prepared data must not drift from real data.** Tie it to the same types or the same checks as the real thing, so a changed field breaks loudly instead of leaving a demo that shows a shape the app no longer has.

6. **The next session must find it.** How to start it and where to look is written where an agent reads first. A capability nobody knows about does not exist.

How much of this a project needs depends on its size. A single static page needs none. An app with accounts and several roles needs all of it. When the thing to show is backend behaviour and not only the screen, the same idea applies one level down: prepared states for a local database.

## 3. See what happens in production

**After launch, questions come that nobody planned for: "what broke for this person?" and "what do people actually do?". They should be answerable by looking, not by guessing.**

The principles:

1. **Data that was not collected cannot be collected afterwards.** So this is set up with the first deploy, not when the first question arrives.

2. **Failures must reach someone, with enough context to act.** An error nobody hears about, or one that says only "something failed", is the same as no error tracking. Enough context means: which version, where, for whom, and what led to it. Swallowing an error to keep things quiet destroys exactly what you will want later.

3. **Measure to answer questions, not to have data.** Start from what the user wants to learn (do people finish the main thing, where do they leave, is this feature used, do they come back) and make sure each question has something recorded that answers it. This cuts both ways: recording everything with no question produces a pile nobody reads, and a feature shipped with nothing recorded can never be evaluated. Every new feature should come with the answer to "how will we know if people use it?".

4. **One person's trail should be followable.** When someone reports a problem, it should be possible to go from who they are to what they did, what the system did, and what failed, across the tools.

5. **Other people's data is not yours to collect or look at freely.** Record what happened, not what people typed or who they are beyond an identifier. Whether consent is needed depends on the tool and on where the visitors are, so check before launch. Your own traffic (development, tests, demos) stays out of the real numbers.

6. **Access into production is widened one deliberate step at a time.** Most questions are answered by what the app already reports. When that is not enough, the next step is being able to read, and only then anything more. Each step is agreed with the user, because each one exposes more of other people's data and is one more thing that can be attacked. It has its own credential, the least rights that do the job, and leaves a trace of who looked at what. An admin area nobody asked for is a liability, not a feature.

7. **Trust only what you have seen work.** After deploy, cause one failure on purpose and do the main flow once, then find both in the tools. Set-up that was never observed working is usually broken.

8. **Write down how to look.** Where things are reported and how to follow one person's trail, in the place an agent reads first. Otherwise every investigation starts from zero.

If the hosting platform has its own way of connecting error tracking, analytics or logs, use that instead of wiring your own. Which tools to use (Sentry and a product analytics tool are common choices) matters less than these principles holding.

## 4. If it is used on phones: slow and offline

Skip this part for a back office tool on office wifi. For a PWA or anything people open on a phone, **assume the connection is slow, drops, and is paid for by the megabyte, and that the person still expects the app to react at once.**

The principles:

1. **Decide first what is allowed to be old.** Speed and low data use both want caching. Being correct wants the network. They pull against each other, so there is no single right setting, only a decision per kind of data: the app's own code and files can come from cache, slowly changing content can be shown from cache and refreshed behind, things that must be right (a price, a balance, stock, permissions) must not be shown old as if current. Make this decision before writing code, and with the user where money or availability is involved.

2. **The screen answers the person, not the network.** A tap shows its result at once and the server catches up. A screen opens with what is already known. A blank screen waiting on a request is the failure this part exists to prevent, and the slow case deserves a designed state as much as the fast one.

3. **Never download the same thing twice, and never download what will not be seen.** Everything the app fetches should be justified by something on screen now or very likely next. What has not changed is not fetched again.

4. **Never lie about the state, and never lose what the person made.** If the app is offline, showing something old, or holding changes not yet sent, it says so. What the person wrote survives closing the app and a failed send, and if it finally cannot be sent, they are told. The local copy is never the only copy for long, because the device may clear it.

5. **Old code must not get stuck.** Anything cached needs a way to be replaced, or people run last month's version indefinitely. And what is private must not outlive signing out.

6. **Test under the conditions you built for.** None of this shows on a developer's connection. Slow the network down and cut it, then try the first visit, a repeat visit, a visit with no connection, and a change made offline that has to arrive later. Measure how much is transferred, so "little data" is a number and not a hope.

Prefer the framework's own offline support or an established library over hand-written caching logic, and check what the browsers you target actually support, because it differs and changes.

## Before saying it is done

Ask these, and answer honestly:

- For every screen I touched: can I say its one job, and did I look at it rendered? Did I tell the user what I kept out of view?
- Can the next session open any screen in its awkward states without an account, and is it impossible to do that on production?
- If something breaks for a real person tomorrow, would anyone know, and could they find out why? Did I see it work?
- If it is used on phones: what happens in a tunnel?

## Traps

- **Completeness mistaken for quality.** "It shows everything" is the problem, not the achievement.
- **Hiding as the new default**: the needed thing behind a click, a label that does not say what is inside.
- **Following the examples instead of the principle**: applying a pattern from this file where the reason behind it does not hold.
- **The form that mirrors the table**: one input per column.
- **A way around sign-in "just for testing"**, or a demo reachable in production.
- **Only the happy case prepared**, so empty, overflowing and failing screens are first seen by real users.
- **Tracking everything and answering nothing**, or tracking nothing until the question comes.
- **Personal data in events or logs.**
- **Full admin access created by default.**
- **Old data shown as current**, or a spinner where a cached answer would do.
- **Work made offline silently lost.**

## How solid this is

Part 1 is long-standing interaction design practice (progressive disclosure, fewer form fields, one primary action), and its direction is well supported: shorter, simpler forms are completed more often. The thresholds in the audit script are rules of thumb. Parts 2 to 4 are common engineering practice stated as principles; how to carry them out depends on the stack, and browser support for offline features changes.
