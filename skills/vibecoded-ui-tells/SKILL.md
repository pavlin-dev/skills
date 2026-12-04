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

A list of common signs at the time of writing, not laws and not complete. One alone means little. Several together are unmistakable. What they share is the reason they are tells: each is the first thing that arrives, and each would fit any product.

**The structure (the strongest tells, and the ones a restyle does not touch)**
- The standard landing page order: hero, three feature cards, social proof, pricing, final call to action, whatever the product is.
- Rows of identical cards: an icon in a tinted rounded square, a bold title, two lines of grey text. The icons decorate and carry no meaning.
- Everything centred and equally weighted, so nothing is clearly the most important thing on the screen.
- A dashboard as a wall of equal number tiles, each with a green arrow and a small sparkline.

**Colour and surface**
- Purple to blue or pink to orange gradients on backgrounds, buttons or headline text.
- Glows, blurred colour blobs behind content, coloured shadows.
- Translucent "glass" cards with a hairline border on a dark gradient.
- Dark with neon accents, chosen because it feels technical.
- The same large radius on everything, a card and the button inside it alike.

**Words**
- Headlines that hype or greet: "Supercharge your workflow", "Unleash", "Seamless", "Elevate", "Welcome back!".
- Emoji as labels or bullets, exclamation marks, one headline word in italic or gradient.
- Small uppercase spaced-out labels over every section, and "New" or "AI-powered" pills on things that are neither.
- The same rhythm everywhere: three short parallel phrases, a headline with a colon.

**Motion and decoration**
- Things that pulse, float, shimmer or bounce when nothing happened. Everything fading up on scroll.
- Filler pictures: abstract shapes, mesh gradients, stock-like people, anything that would decorate any product equally well.

**Carelessness (signs that nobody looked)**
- Gaps that differ by a few pixels without a reason, elements that almost line up.
- Placeholder content left in: "John Doe", "Acme", lorem ipsum, a chart with a smooth invented curve.

A new tell that is not on this list has the same two marks: you have seen it on many unrelated products lately, and it arrived without you thinking about it.

## One thing here is a rule, not a tell

**Do not invent claims: testimonials, customer logos, user counts, ratings, statistics.** Generated pages are full of them, and unlike a gradient they are not a matter of taste. They are false statements about a real product, and they can cost the user their credibility or worse. If the proof does not exist, the section does not exist, or it holds a clearly marked placeholder that the user is told about.

## The mistakes on either side

- **Leaving the default.** The most common one. Assume you drifted onto the tells until you have looked.
- **Swapping to the next template.** Removing the gradient and reaching for whatever style is replacing it (grain, brutalism, a bento grid) is the same mistake one fashion later.
- **Stripping until nothing is left.** Grey boxes and thin type are also a recognisable look, and a lifeless one. "Does not look AI-made" is not the goal. "Could only be this product" is.
- **Fighting convention.** Navigation where people expect it, a form that looks like a form, a pricing table for prices: these are familiar because people rely on them to find their way. Being predictable in how a thing works is a kindness. The tells are about expression and content, not about conventions people navigate by.
- **Redesigning what nobody asked you to.** In an existing product, the design system and the brand are decisions already made, and they win over this list. If you are asked for a small change and you see tells around it, name them and offer, do not restyle the page uninvited.

## How solid this is

The test (would it fit another product?) and the rule about invented claims are firm. The list is an observation of what generated interfaces looked like when this was written, not research, and it will age: update it when the signs change. That people trust generic-looking products less is common experience, not a measured result.

If this repository's `app-building` skill is in use, it covers what a screen shows and how much. This skill covers only whether the way it looks and speaks was decided.
