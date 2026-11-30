# pavlin-dev skills

Claude Code skills packaged as a plugin. This repository is both the plugin (`pavlin-skills`) and its marketplace (`pavlin-dev`).

## Install

```
/plugin install pavlin-skills --marketplace pavlin-dev/skills
```

Or in two steps (works on older Claude Code too):

```
/plugin marketplace add pavlin-dev/skills
/plugin install pavlin-skills@pavlin-dev
```

Update later with `/plugin marketplace update pavlin-dev`.

## Skills

| Skill | What it does |
|---|---|
| `engaging-video` | Short, beat-synced vertical promo videos (Reels/Shorts/TikTok) in Remotion: hook, story, sound design, music, rendering; two styles (motion design, 2D layouts with 3D transitions). |
| `motion-design-video` | Motion-design promo videos where vector shapes morph into the next scene under one shared 3D camera: workflow, Remotion patterns, SFX mixer, contact sheets. |
| `marketing-strategy` | Thinking like a marketer before making content (B2B and B2C): positioning, buying situations, awareness levels, point of view, raw material only the product has, channel choice, and a cycle of hypothesis, content, measurement and lessons kept in a strategy file (template included). |
| `marketing-content` | Marketing content in general (posts, images, ad copy, videos): research and verified claims, platform fit, and a mandatory review pass as the audience before handing it over. |
| `voice-over` | Narration for videos: script written for the ear, Google Gemini TTS via AI Studio (https://aistudio.google.com/generate-speech), checking the take via transcription, word timings for captions and cuts, mixing under music. |
| `marketing-storytelling-video` | The default for marketing videos (YouTube, Shorts, Reels, TikTok), told as a user's story instead of an ad: the moment of need, the user as hero and the product as the tool at the stuck moment, story beats, no branded end card, faceless execution with screens and voice-over, honesty rules. |
| `sound-design` | Sound for videos: levels of voice, music, effects and ambience measured in LUFS, restraint (sound only story beats), keeping the voice's band clear, cutting music to the story (tape-stop, drop-out, muffle), mastering; scripts for effect stems, music edits and the mix. |
| `storytelling-video` | Narrated story shorts that promote nothing (true stories, history, "how did that happen"): picking a story, hook, escalation, 30-45 s length, fact checking, a living pen-drawing style with a ready template (ink.js, scenes keyed to the voice's word times, headless render) or motion design. |
| `cartoon-world-video` | The coloured cartoon "How it works" look as one continuous world under one camera: living outlines, shaded flat fills, label boxes, a reacting mascot, top captions, full-size "ghost" comparisons that fold into the real thing, camera moves instead of cuts; template (toon.js kit, camera engine, example world) and headless render. |
| `shorts-hook` | Opening a vertical short so people don't swipe away and keeping the picture alive: the first sentence (hook types, rules, weak vs strong rewrites, picking from candidates), first frame + on-screen text + voice in the first second, motion from frame zero, a visual-change budget, the loop, and a script that finds still stretches and a weak opening in a render. |
| `roblox-style-shorts` | Vertical comedy shorts in the blocky yellow-figure 3D style ("with mom vs with dad") built entirely in scripted Blender: rigged characters with exactly bending elbows and knees plus joint limits and an audit, animated shape-key faces (morphs, blinks, gaze), gag physics, camera cuts that track actors, photoreal accents (real photos in frames, posters), sound effects placed on animation events, CC0 music and assets; pipeline scripts and a reference scenario included. |
| `architecture-map` | Showing the architecture of one system so it is understood at first glance and its parts read as separate: the rules found by iterating with a real user (few parts with one sentence each, inputs vs outputs vs services, one word per arrow, data flow not code dependencies, never one row, short right-angle lines, zoom into a part to see its logic as a metro line, concrete animated examples), the approaches that failed and why, and an optional engine that computes the layout from a JSON model. |
| `business-opportunities` | Hub for finding and validating a business idea before building it, in three steps: finding problems from signals (`opportunity-signals`), verifying the problem with real people by their past behaviour, and a cheap first version with a price to see who pays and comes back (`opportunity-prototype`); shared rules, agreeing the search area with the user and looking where others are not, stop criteria written before each test, B2B vs B2C, and an opportunity file with a graveyard (template included). |
| `opportunity-signals` | Step 1 of the `business-opportunities` skill: what a signal of demand is and how strong it is (complained, spent effort, spent money), collecting signals with quotes and links, grouping them into problems, the five-question filter, the crowding check, the case against, and at most three candidate cards. |
| `opportunity-prototype` | Step 3 of business opportunities, and the default start of any new product: the cheapest first version that shows whether people want it (fake door, clickable mockup, Wizard of Oz), what may be faked and never (the value, the payment), what not to build, honest disclosure, visitors and the criterion before launch, and replacing the fake piece by piece once people pay. |
| `app-building` | Building an app or website so it respects attention and can be shown and watched later. Above all: every screen has one job and shows by default only what that job needs, the rest one labelled click away (fewer text inputs, defaults and choices instead of typing, one primary action, what must never be hidden, a script that counts what a screen shows). Also: any screen in any state openable without logging in (demo mode, scenarios, state catalog, production guard), seeing what happens in production (error tracking, analytics tied to questions, logs, read-only access for investigating), and for PWAs staying fast on a slow or missing connection with little data. |
| `skill-writing` | Writing or editing a skill so it changes the agent's judgment instead of handing it a recipe: principles with their reasons, concrete things only as marked examples or where the agent could not work them out, naming the default mistake and its opposite, emphasis as a budget, portability, and a check against a case the file never mentions. |

Skills are invoked automatically by their description, or explicitly as `/pavlin-skills:<skill>`.

## Session rules

The plugin injects `hooks/style-rules.md` into every session start (no long dashes, only the short hyphen). Edit that file to change the rules.

## Adding a skill

1. Create `skills/<name>/SKILL.md` with `name` and `description` frontmatter (helper scripts go to `skills/<name>/scripts/`).
2. Bump `version` in `.claude-plugin/plugin.json`: installed copies only update when the version changes.
3. Check with `claude plugin validate .`
