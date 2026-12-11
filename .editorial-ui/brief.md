# Brief (editorial-ui)

Project: carpy
Page: home
Date: 2026-12-11
Lane: full
(full for every model, Claude Fable and Mythos included. Write fast only if the user's own message asked for it, quoting it: Lane: fast because the user asked: "<their words>". SKILL.md, One process for every model)

## Direction (step 2)
World: a calm capybara in a Colombian river; problems float downstream and come out solved. Clay paper, deep water, reeds.
Palette: bg #efe9dd, ink #1d2521, accent #d9772b (the tangerine on the capybara's head; ink-3 darkened to #5a615b in this round for WCAG AA)
Display font: Fraunces Variable (SOFT 100)
Text font: Instrument Sans Variable
Navigation: compact bar that turns into a floating paper pill on scroll, sliding tangerine marker, circular-wipe overlay menu on phones
Hero content: living illustration (CapyScene): problems drift down the river and flip to solved as they pass the capybara
Composition: Split, kept from the existing site because the owner likes it and the river scene needs its own frame; rejected Scene-integrated, Cover, Tool (see Split test).
Candidates: 1) Scene-integrated: the headline on the river bank; 2) Cover: the river full-bleed with the headline at the bottom edge; 3) Tool: a live "what do you need" picker as the hero
Split test: existing site the owner already approved (adapting-existing-site: protect what the user loves). Scene-integrated and Cover hide the drifting problems behind the type on phones; Tool duplicates the contact form further down.
Footer composition: dark river band with the giant clipped wordmark "carpy"; the capybara rests on the letters and its tangerine rolls along the word and falls off the "y"
Dials: variance 6, motion 7, density 4
(1 to 10 each: variance = how asymmetric and bold, motion = how choreographed, density = how packed; SKILL.md step 2. The motion dial sets the pattern floor: 2 at 1 to 3, 3 at 4 to 7, 5 at 8 or more)
Exceptions:   (only if a default of step 5 is set aside on purpose: "mono labels, because ...". Empty means the defaults hold)
Motif: the capybara and its tangerine (logo, hero, process path, language curtain, back-to-top, footer)
Glass: none, because the world is matte (clay paper, river water) and the one floating bar sits over flat paper, not over imagery or motion.   (does any control or small surface sit over colour, imagery or motion? Anything but none adds the flag glass and opens references/liquid-glass.md, liquid-glass-fit.md and liquid-glass-catalog.md. The user asking for glass, liquid glass or glassmorphism means controls or surfaces. For none, write only the reason)
Name: concept, because "carpy" reads as capybara and the motif comes from that and from the calm the business sells.
Repeats:   (only if the display font, accent family, composition, navigation or footer equals the last site's: the reason, one line)
Previous pages read: the whole current site (src/), README, git log   (the files you read, or "none found")
Galleries: skipped because this is an existing site adapted to new rules (57 to 62, glass decision) and humanizer 3.3, not a new design   (MANDATORY pass on a new site in the full lane: open 2 or more LIVE sites in a browser, SKILL.md step 1. Skip only for bug fixes, copy or colour tweaks, an existing site, or in the fast lane: "skipped because fast lane, <what you used instead>")
Inspiration:   (2 or more, separated by ;  "source: what I borrow, where it lands". Example: "footer.design/<site>: an object perched on the wordmark, footer; tacotearoa: outline word behind the hero, hero")
Wow: the tangerine falls off the capybara's head in the footer, rolls across the word "carpy" and drops off the "y".   (the one moment a visitor would show someone else, drawn from THIS business's world, one line)
Story: The capybara stays calm and so does your software: carpy solves whatever a business needs in software, without rush, from the corner shop to the company with several branches.   (one sentence, nothing invented)

## Facts (step 3)
Given by the user: services, team, cities, contact data, slogan, privacy policy
Placeholders to mark: [COMPLETAR] fields in src/data/site.ts and team.ts, as listed in the README
Not invented: prices, client names, counts and testimonials are not on the page; demos say "ejemplo"   (brands stocked, prices, shipping, payment methods, counts, series or product titles)

## Delivery (fill ONLY at the very end, once, when the site is final and about to be called deliverable or ready to deploy)
Ship gate: full, 2026-10-28 (commit c75e307: privacy policy ES/EN, form notice, security headers; hCaptcha in 64157b1). Not re-run: this round adds no form, payment, account, upload or third-party script.   (web-ship-gate pass: "light|full|app, date, critical findings N, fixed N, pending for owner N"; or "skipped because mockup / prototype / look-only / bug fix")

## Flags
Flags: existing, forms, live, interactive, story
(any of: story, photos, multipage, forms, live, phone-risk, error-pages, existing, interactive, glass, calibrate. Comma separated. stack-<name> flags (astro, next, react, vue, nuxt, nuxt-ui, svelte, shadcn, three, angular, laravel, tailwind, html) are added by themselves from package.json or composer.json. See SKILL.md, Reference files.)
