---
name: vibecoded-ui-tells
description: How to notice that an interface you are making looks generated on autopilot ("vibecoded", AI-made, templated) and why that happens - a test for whether a visual choice was decided or just arrived, plus a list of the signs people now recognise within a second (default gradients and glows, hype copy, identical icon cards, the standard landing page order, invented numbers, decoration that fits any product). It is a mirror, not a recipe - it says what to notice, not what to put instead. Use whenever you design, build, restyle or review a visible interface (landing page, website, dashboard, app screen), and when the user says a screen looks generic, AI-made, vibecoded, templated or soulless.
---

# Vibecoded UI tells

Left alone, an agent builds the most probable interface: the average of every page it has seen. The average looks finished, which is why it is tempting, and it is the same average everyone else's agent produced. People recognise it within a second, conclude that nobody thought about this product, and trust it less.

**The test that matters most: could this screen belong to a different product if you swapped the logo and the words? If yes, it is generic, however clean it is.** The list of tells further down is only the current form of that problem. The fashions in it will change. The test will not.

This skill tells you what to notice. It deliberately does not tell you what to put instead, because any fixed replacement becomes the next thing every generated page shares.

## Decided or arrived

A tell is not a forbidden element. It is an element that is there because it came first. The same gradient can be a brand's own colour or the default.

Asking yourself "did I choose this?" is not enough, because a reason can be invented for anything afterwards. So the reason has to pass a harder check: **it names something true of this product that would not be true of another one.** These are examples of the difference:

| A reason that fits any product (so not a reason) | A reason that belongs to this product |
|---|---|
| "the gradient feels modern and innovative" | "these two colours are the brand's, and the gradient is on its packaging" |
| "three cards with icons explain the features clearly" | "the product does one thing, so the page shows that one thing happening" |
| "dark mode looks professional" | "people use this at night, next to a sleeping child" |

Where no such reason exists yet, the honest move is to go and find the material, not to pick the second most probable option. Material is whatever only this product has: its real content and data, its real screens, the words its users say, the place and situation it is used in, what it does differently. If you know too little about the product to answer, that is the finding. Ask the user, or say that the design is generic because the input was.

## When and how to look

- **While deciding, not only at the end.** A default is cheapest to catch at the moment you reach for it.
- **Before showing the result, look at it rendered.** If you can open the page or take a screenshot, do, because most tells are invisible in code. Then go through the list and name the ones present.
- **Tell the user what you found and what you left.** A tell you kept on purpose is worth one line, so they can disagree.

## The tells

Common signs at the time of writing, collected from what designers and developers report when they explain how they spot a generated interface. Not laws and not complete. One alone means little. Several together are unmistakable. What they share is the reason they are tells: each is the first thing that arrives, and each would fit any product.

**The structure (the strongest tells, and the ones a restyle does not touch)**
- The standard landing page skeleton: centred hero with a headline, a subtitle and two buttons, then three or six identical feature cards, numbered "how it works" steps, social proof, pricing, a final call to action, whatever the product is.
- Identical cards everywhere: an icon on top (often in a tinted rounded square), a bold title, two lines of grey text. Cards inside cards, and cards around content that needed no box.
- Everything centred and equally weighted. Every button styled as the main one. Nothing is clearly the most important thing on the screen.
- A row of big numbers with small labels ("10,000+ users · 99.9% uptime"), and dashboards as a wall of equal tiles with an arrow and a sparkline that shows nothing.
- A small pill badge above the headline.

**Colour and surface**
- Purple, indigo or violet as the main colour, and gradients (purple to blue most of all) on backgrounds, buttons, headline text or big numbers.
- Always dark, with a glow or "aurora" behind the hero, neon accents, coloured or very blurred shadows.
- Translucent "glass" panels with a hairline border.
- A thick coloured stripe on one side of each card, often a different colour per card. Coloured status dots on things that have no status.
- The same radius and the same soft shadow on everything, a card and the button inside it alike.

**Type**
- The default typeface nobody picked: Inter, Roboto, Geist or the system font for everything. Or the handful of "characterful" faces every generator reaches for when asked to be less generic (Space Grotesk, Instrument Serif, Fraunces and similar).
- Small uppercase spaced-out grey labels over every section. Monospace on text that is not code, to feel technical.

**Words**
- Headlines that could sit on any product: "Supercharge your workflow", "Transform your X", "Build the future of work". Filler verbs and adjectives: unleash, empower, unlock, elevate, seamless, robust, cutting-edge.
- A subtitle that repeats the headline in other words. Stock openers ("In today's fast-paced world").
- Emoji as icons, bullets or section headers. Exclamation marks. One headline word in italic or gradient.
- Sentences full of long dashes, groups of three parallel phrases, a headline with a colon.
- Generic button labels repeated down the page ("Get started", "Learn more").
- "New" or "AI-powered" pills on things that are neither.

**Motion and decoration**
- Every section fading up on scroll. Every card growing slightly on hover, by the same amount. Things that pulse, float, shimmer or bounce when nothing happened.
- Filler pictures: abstract 3D shapes, blobs, mesh gradients, stock-like or generated people (look for garbled text and wrong hands), anything that would decorate any product equally well.
- A component library left exactly as it ships: its default cards, toasts, spinners, charts and initials avatars, untouched.

**How it behaves (signs that nobody used it)**
- Controls that look clickable and do nothing. Missing hover, focus, pressed and disabled states.
- No loading, empty or error state: a blank area while data loads, "an error occurred" with nothing to do next, a form that greys out its button without saying why.
- A layout that works at the sizes the framework names and breaks between them, or needs hover on a touch screen. Things overlapping that should not (a menu under the hero, text running out of its box).
- Gaps and colours that almost match but not quite, elements that almost line up.
- Leftovers: "John Doe", "Acme", lorem ipsum, "Coming soon", a chart with a smooth invented curve, the framework's default favicon, page title and share image.

A new tell that is not on this list has the same two marks: you have seen it on many unrelated products lately, and it arrived without you thinking about it.

## One thing here is a rule, not a tell

**Do not invent claims: testimonials, customer logos, user counts, ratings, statistics.** Generated pages are full of them, and unlike a gradient they are not a matter of taste. They are false statements about a real product, and they can cost the user their credibility or worse. If the proof does not exist, the section does not exist, or it holds a clearly marked placeholder that the user is told about.

## The mistakes on either side

- **Leaving the default.** The most common one. Assume you drifted onto the tells until you have looked.
- **Swapping to the next template.** This has already happened once in public. When the purple gradient on a dark hero became the known sign, advice against it spread, and generators moved together to a new default: a cream background, a serif headline and a muted green. People now name that combination as the tell. Whatever style you reach for because it is "what the non-generic sites do" is the same mistake one fashion later.
- **Stripping until nothing is left.** Grey boxes and thin type are also a recognisable look, and a lifeless one. "Does not look AI-made" is not the goal. "Could only be this product" is.
- **Fighting convention.** Navigation where people expect it, a form that looks like a form, a pricing table for prices: these are familiar because people rely on them to find their way. Being predictable in how a thing works is a kindness. The tells are about expression and content, not about conventions people navigate by.
- **Redesigning what nobody asked you to.** In an existing product, the design system and the brand are decisions already made, and they win over this list. If you are asked for a small change and you see tells around it, name them and offer, do not restyle the page uninvited.

## How solid this is

The test (would it fit another product?) and the rule about invented claims are firm.

The list is other people's observations gathered from design articles, tool authors and forum threads, plus two rough counts: one person's survey of about 500 newly launched sites, reported as finding five or more of these signs on roughly a fifth of them, and a tally of what people complain about in threads asking why AI-built sites look alike. None of it is controlled research, the sources disagree in places (some call glass panels a tell, one count found people rarely mention them), and it will age: update it when the signs change. Sameness is also older than AI. Before this, every site looked like the default of the popular framework of its day. The cause is the same: an unexamined default.

That people trust generic-looking products less is common experience and a claim these sources repeat, not something measured here.

If this repository's `app-building` skill is in use, it covers what a screen shows and how much. This skill covers only whether the way it looks and speaks was decided.
