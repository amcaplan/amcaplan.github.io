---
title: "A Power User AI Setup for Under $2 a Day (Late 2026)"
date: "2026-12-07T22:00:00+02:00"
description: "A funemployed AI enthusiast attempts to build his dream setup without breaking the bank."
tags: ["ai","tools","productivity"]
featured: true
coverImage: "/images/posts/power-user-ai-under-2-a-day.jpg"
coverAlt: "Gouache illustration of a smiling, bearded man in a kippah and a blue T-shirt, sitting at a laptop and facing the viewer. Around his head, a ring of logos circles with motion streaks: the Grok logo, the Google Gemini sparkle, a browser-window icon with a lightning bolt labeled OpenQuick, the Cursor cube, the Google Antigravity logo, a Lenny's campfire badge, and a stack of dollar bills with small white wings."
---

For my last few years at Shopify, I rarely thought about what AI cost. Every frontier model was available everywhere through [AI Proxy](https://venturebeat.com/orchestration/how-shopify-built-an-ai-stack-that-doesnt-care-which-models-survive), and the internal tools around them were extraordinary. [Quick](https://shopify.engineering/quick) put a vibe-coded web page or piece of business software online instantly. [River](https://shopify.engineering/under-the-river) lived in our company Slack and could take an idea all the way to working code. None of this was an accident; Shopify [made reflexive AI usage a baseline expectation](https://x.com/tobi/status/1909251946235437514) early on, and motivated AI champions built the tools to back that up.

Reflexive became incredibly literal. An idea would hit me in line at the supermarket, or at eleven at night, or while pushing a stroller, and I'd find myself with my phone out. I'd fire off a sentence or two to River, put the phone away, and half an hour later there'd be an open pull request waiting for me. The point wasn't just eliminating laborious work; it was collapsing to almost nothing the distance between an idea and its concrete realization.

Then [my role was eliminated](https://www.linkedin.com/posts/ariel-caplan_well-it-finally-happened-last-week-my-activity-7529213339546120192-ptbU), and overnight I was cut off from company Slack. No more messages to `@River`. But the reflex remained, and it was painful. Inspiration would strike, my hand would reach for my phone, and halfway there I'd remember that there was nowhere for the idea to go. It's a strange kind of loss, missing a tool that had become an extension of self. There was a gap in my life, and honestly, I felt a little lost. I knew I had to build it again.

The math was different this time, though. At Shopify, leadership was very clear on using the best model for the task. And it made sense; the ROI was quick and obvious. Now every token comes out of my own pocket. And what I want from software has changed, too. I'm building for myself now: tools and automations that clear away the toil so my attention goes where the value actually gets created. Sometimes that means a fancy grocery list that tracks prices and optimizes a grocery run, or a monitor for the WhatsApp groups where teachers post absurd last-minute things my kids have to bring to school the next morning. Sometimes it's a bit more business-related, like the setup I'm writing this post with.

I also didn't want to give up something I learned at Shopify: Different models are good at different things, and betting everything on one of them is an unstable monoculture. That ruled out the obvious answer. The top Claude plan used to be $200 a month (it's since become Claude Ultra), and [Claude Max](https://claude.com/pricing) now runs $100 a month. Either way, that's one company's models. I knew I needed to go a different route.

So I set off on a quest: Put together a power user's setup at home, without paying power user prices.

Let's see how I did.

## Subscriptions

Step one was shopping.

A while back, someone at Shopify had mentioned [Lenny's Newsletter](https://www.lennysnewsletter.com/). Not for the writing, though; the exciting bit was the [Product Pass](https://www.lennysproductpass.com/), specifically the Insider tier, which comes with a pile of free first-year subscriptions to AI tools. I'd never read the newsletter or listened to one of Lenny's podcasts, but I know a great value when I see one. So I shelled out the $400 and started redeeming codes.

Two of those subscriptions covered most of what I needed:

* Google AI Pro, which includes [Antigravity](https://antigravity.google/), a small monthly Google Cloud budget, and generous access to [Gemini models](https://deepmind.google/models/gemini/). The timing of this was really good, as the Gemini 4 class (especially Neon) has been getting [rave reviews](https://x.com/daniel_mac8/status/2128918317372957024). And [deservedly so](https://www.reddit.com/r/GeminiAI/comments/1ybf85v/is_gemini_4_that_much_better_or_just_hype/).
* The X Subscription: Premium, which comes with [Cursor](https://cursor.com/)[^cursor] and [Grok Bot](https://grok.com/bot).

At retail, those two alone run about $500 a year, so the $400 bundle paid for itself before I'd touched the rest, and it's a fraction of the $200/month (i.e. $2,400 annual) baseline I had in mind. And I've barely scratched the surface; I'm still itching to try out included codes for ElevenLabs, Gamma, Higgsfield, n8n, OpenRouter, and so much more.

## The agents

Grok Bot is the most polished piece of my personal stack. It's a consumer product, and it feels like one: I can have a voice chat that actually flows, I can set recurring tasks trivially, pre-built integrations are abundant and reliable, and safely handing over a password or an API key is a solved problem instead of a lengthy project. Rather than one assistant that does everything, I have a handful of agents built for a purpose: one helps me write, one builds games with my kids, and one handles my networking efforts. Each one knows its job and remembers its own context.

The major catch is that there's no API. If I want something outside Grok Bot to wake one of my agents, say a button on a page I built, I have to go through a little relay I hacked together. (TL;DR of the hack: The bot can set up a [webhook trigger](https://docs.grok.com/grok/automations/webhooks), and then the site calls the webhook with whatever predefined data structure it expects. Then I need to build a path for Grok Bot to post its results somewhere accessible by the caller. So there's no actual request-response cycle.) It works, but it's a hack, and it feels like one. And it's something I have to set up manually inside an actual bot chat every time, rather than defining in code as would be my preference.

One of my first projects with Grok Bot focused on networking. I recently joined [a great local Slack community for AI builders](https://www.agenticisrael.com/), and was looking for people I'd do well to contact about a virtual coffee chat. Rather than sifting through countless channels manually, I assigned a bot the task of reading through people's introductions, hunting for clues indicating their relevance to my professional aspirations, taking into account geography as well. My bot was handily up for the task, and responded some time later with a stack-ranked spreadsheet covering the top ~40 candidates, including background and links, what we can offer each other professionally, and even a suggested intro message. It was a great example of how simple it is to take a task with a daunting quantity of steps and turn it into something an agent can do, and do very well.

Unfortunately, the intro messages turned out pretty weak, and I've found that this is par for the course with Grok Bot. The model just isn't at the level of the rest of the industry, and it shows up noticeably in prose writing. I frequently see too much emphasis on less-relevant details, while the model misses the key details in the big picture. Ultimately, it reads as not totally understanding the assignment, which means I need to check the model's work more carefully.

## Lifting off with Antigravity

Grok Bot is where I talk things through and automate manual tasks. Antigravity is where the code actually gets written.

Antigravity is Google's agentic coding environment, and it came bundled with AI Pro. You set up projects connected to code repositories, and then chat with the coding agent inside each project. It can open a browser right in the interface and drive it, so I can inspect the output, as can the agent itself. It runs either on my own machine (which I can drive from anywhere via [Remote Control](https://antigravity.google/docs/remote-control/)), or in a [fully featured cloud environment](https://antigravity.google/docs/remote-agents/) (which is usually my preference).

Two things made it my default:

1. The limits. Model usage caps are generous enough that I almost never think about them, and after years of not thinking about tokens at Shopify, that turned out to matter nearly as much as the benchmarks. I can hand the agent a meaty task, let it chew, and not do mental arithmetic about what it's costing me.
2. LLM quality. Gemini's models have caught up to the competing frontier labs, big time. Gemini used to be the one I'd try mostly because it was there. (The old Google search habit dies hard!) Recently, though, the models are surprisingly good, and I've come to feel comfortable relying on Neon for thorough code understanding and fixes, not just building an unstable, flashy prototype.

It's not all smooth, though. I want a coding assistant, and Antigravity often feels like more of a project manager that runs coding assistants under the hood. It's very capable, but it can feel a bit bloated and clunky, especially next to the snappy terminal interfaces I'm used to, like [Claude Code](https://claude.com/product/claude-code). Luckily, it also has a [CLI](https://antigravity.google/docs/cli/), so when I want something quicker and closer to the metal, I can drop down to that level. The downside is that I lose the built-in browser environment, and those conversations don't show up in the GUI app's conversation history.

Most of what I built in my first couple of weeks came out of Antigravity. One recent example has to do with a [Mindfulness-Based Stress Reduction (MBSR)](https://en.wikipedia.org/wiki/Mindfulness-based_stress_reduction) course I've been taking. Since the course involves a significant amount of journaling, I figured it would be nice to have a small personal app for organizing my notes. Unfortunately I couldn't use Antigravity to scrape the course site for questions, as passing auth secrets to an agent can be quite complex. Instead, I set up one of my Grok Bot agents with that task, helped it to sign in, and then brought the scraped questions back to Antigravity. Once it had full context, Antigravity designed a beautiful, easy-to-use interface. Every entry opens with a few prompts to get me started, so instead of staring down writer's block, I'm reflecting upon the emotional journey I'm experiencing through the course materials.

Another example: I wanted to teach my kids to communicate more clearly. I realized that haggling with AI is actually a great way to learn that sort of precision in communication! So I decided I'd have my kids design games by talking through their ideas with an LLM.

I've done this by setting up a conversation with a dedicated Grok Bot agent. The bot interviews the kid, then assembles a folder of specs and supporting assets. At that point, I hand it straight to a remote Antigravity session to build. In every case, the time from Antigravity prompt to full working game has been under half an hour. Not too shabby, and my kids have been thrilled with the results! We've made a bubble blaster game, a merge game, and a Sudoku tutor, all ad-free, of course!

## Cursor, benched

Cursor, the agentic coding environment from SpaceX-owned [Anysphere](https://anysphere.inc/), came bundled with my X subscription, and I wanted to give it a fair shot. Like many developers, I've used Cursor in the past, but after its first year of popularity it seemed to fade into the background as an AI tool that just never caught up to the likes of Claude Code. Still, I had access, so I felt it appropriate to try again.

What interested me most initially was [Cursor's Slack integration](https://cursor.com/docs/integrations/slack). After years of sending ideas to River from Slack, the chance to hand a task to a cloud-based coding agent with a quick Slack message felt familiar. Cursor also has an [official app for cloud agents](https://cursor.com/docs/cloud-agent), but Slack was the interface my reflexes were already trained on.

After a quick and painless setup process, I decided to play around with the tool to test its capability. I gave it a single prompt asking for a faithful implementation of Pac-Man. I actually got back a working game, with the original maze, differentiated ghost behavior, waka-waka sound effects, and anything else you could think of. I was honestly impressed at how well it worked with very little prompting.

The problem was the meter. That one prompt ate a startling share of my allotted tokens, exceeding 20% of my weekly allowed usage in under half an hour. And this is the same limit drawn upon by Grok Bot, which I lean on all day. Every Cursor session was devouring my assistant's budget. Meanwhile, I could get so much more done with Antigravity for the same money. So at this point, Cursor mostly sits on the bench. It's nice to have a different set of models in my back pocket for a second opinion on occasion, but it's not going to be my daily driver.

That said, Cursor does have one important role to play in my stack: When a Grok Bot task requires coding work, Grok Bot hands it off to a Cursor cloud session as a more specialized harness. I actually appreciate this as a good way to keep Grok Bot a generalist... with a tech-savvy buddy it can rope in when required.

## A place for every thing, and every thing in its place

Agents are great at making things. But the magic of Quick at Shopify was that as soon as I brought something to life, it had somewhere to live. So the first real piece of infrastructure I set up was [OpenQuick](https://github.com/topmass/openquick), an open-source recreation of Quick that runs on Cloudflare's free tier. The day-to-day flow is straightforward:

1. `oquick init` sets up a directory with `index.html` and agent instructions for how to build.
2. Agent vibe codes a site.
3. `oquick deploy` deploys to your OpenQuick setup. The site is instantly available at a canonical `/path` or `subdomain.yourcustomdomain.com`.
4. In dev or once it's live, every site gets a database, live updates, file uploads, and more with no additional setup required.

I bought a cheap domain for $5 a year, and my agent walked me through configuring the setup so each site would get its own subdomain. This also made it easier to have [Cloudflare enforce authentication](https://www.cloudflare.com/zero-trust/products/access/), so only my family members and myself can access my sites.

OpenQuick doesn't natively integrate a source control system, and I wanted one. So I set up a directory for OpenQuick sites in my personal life monorepo, where each subdirectory is an OpenQuick site. Push changes to main, an action scans for changes to the sites, and moments later the site is live at its own subdomain. 

One key feature of OpenQuick is that there's no backend standing between a site and its data. Each site gets its own schemaless database, and every site user, whether it's me in the web UI, an agent, or a cron job, reads and writes it directly. So the site data becomes a shared, endlessly flexible scratchpad. One massive unlock is that I can now communicate and align with my agents through web UIs instead of chats. We can work together on a document draft, I can configure a process in a custom UI, or my agent can create a one-off site with a form for me to fill out.

Of course, the moment data is shared by a combination of humans, agents, and programs, _plus_ that data lives in a schemaless database, someone's going to break things. So I landed on a convention where every site that stores data gets a `SCHEMA.md`, a short contract that spells out what each collection looks like and who's allowed to write what. Since all my agents are learning about the site from the monorepo, a single note in `AGENTS.md` ensures my agents will always look for the schema file, and I'm mostly confident they will respect the boundaries I've placed for them in prose.

A few tools I mentioned already live in OpenQuick:

* An MBSR journaling tool
* A networking efforts tracking system
* A smart grocery list and price tracker
* Configuration for a WhatsApp monitor

That last one is worth taking a moment to understand. I built a system to monitor overly noisy WhatsApp groups and send me the highlights in Slack. This is obviously primarily a backend system, and exposing a configuration frontend would have been a whole project. Instead, I set it up as an OpenQuick site, and the summary cron job pulls the latest config from the site's database at the beginning of the job.

Similarly, the grocery list does require some always-on backend labor. But the entire UI is just an OpenQuick site, and the interface between frontend and backend is the site's database.

It's certainly an unusual way to build applications, and it's not what you would expect from a security perspective. But in a high-trust environment, like a (healthy) family or within a corporate firewall (assuming coworkers trust each other), it eliminates a huge amount of work and coding from the process of setting up a small service. Not only is it faster to write, it also drastically reduces the amount of maintenance required, as there is so much less code to rewrite later.

## The bill

So what did the quest cost? Year one came to $405: $400 for Lenny's Insider tier and $5 for the domain. That's it. The box in the cloud that runs my background jobs fits inside the Google Cloud allowance that comes with AI Pro, and OpenQuick lives on Cloudflare's free tier.

At list prices, the two subscriptions doing the heavy lifting would run about $500 a year: [Premium on The X Subscription](https://docs.grok.com/x-subscription/pricing) at $300 annually, and [Google AI Pro](https://one.google.com/about/google-ai-plans/) at $199.99. That's what year two looks like when the bundle runs out, and it's still well under the $1,200 a year for Claude Max, which would get me one company's models.

## The report card

**Grok Bot: A for integrations and ease of use, C+ for intelligence.** The interface is super polished and an absolute pleasure to use. But the brains behind it feel like last year's flagship phone: great for its time, and noticeably underpowered by today's standards. I can't see which model is actually doing the work, and I can't upgrade to a better one. As a power user, that hurts.

**Google AI Pro: A-.** This one is genuinely stunning me with how much it unlocks. Antigravity can feel clunky next to a snappy terminal interface, but the raw power is there, my setup can improve itself, and I've barely felt the model limits. That's huge.

**OpenQuick: B+.** It isn't quite as good as Quick, but that's understandable; at Shopify, Quick had a whole company's worth of systems to plug into. For a family, it's plenty.

**Cursor: C.** It's bundled alongside Grok Bot, and it can do a lot. But it eats through the shared usage so fast that it just isn't that helpful outside very specialized circumstances.

One thing I didn't get: model diversity. I'm all-in on Google at the moment, which is exactly the monoculture I said I wanted to avoid, and the bit of Anthropic access in Antigravity or Cursor just runs out too fast. With Gemini this good, though, I'm not suffering yet.

So, did I put together a power user's setup without paying power user prices? Yes, with an asterisk. It isn't Shopify, and the models aren't always the best money can buy. But for $405 a year, I've got agents that know my life, a home for everything they build, and enough raw model power that I rarely hit a wall. The grocery list knows what milk costs. The WhatsApp groups finally shut up. And I wrote this post in an app my agents built, with one of them leaving comments in the margins.

Not long ago, a decent setup meant $200 a month. Now it's a fraction of that, if you're willing to shop around and build a little. Rebuilding with whatever's out there, instead of what Shopify curated for me, has also given me a much better sense of how the other 99% live. Most people don't get every model on tap, wrapped in tooling polished by a dedicated team at a Big Tech company. Turns out you can get surprisingly far without that kind of setup.

Honestly, I'm enjoying it. The constraints keep pushing me to get creative, and I'm nowhere near done exploring.

As for the reflex, that hand reaching for the phone halfway through a stroller walk? That's coming back, too. More on that in the next post, so stay tuned!

[^cursor]: Cursor was recently renamed Grok Build. I'm using the old name since it's still the more familiar one.

