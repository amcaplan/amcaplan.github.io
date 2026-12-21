---
title: "Arrivederci River, Hello Hallel!"
date: "2026-12-21T12:00:00+02:00"
description: "Building a Slack-based AI agent on a VM with 1GB RAM—from hallucinated task completion to 75 PRs in 3 weeks."
tags: ["ai","agents","automation","slack","side-projects"]
featured: true
coverImage: "/images/posts/arrivederci-river-hello-hallel.jpg"
coverAlt: "Shopify's AI assistant River, with blue hair, a green haori over a blue kimono, and a water theme, waves to Ariel's new assistant Hallel, who wears futuristic clothes and headphones, and is surrounded by musical notes and equalizer bars."
---

I was chatting in Slack with my agent Hallel about a blog redesign, and I tossed off one casual sentence:

![Slack message from Ariel Caplan: "@Hallel I feel like this would be easier to work through if I could mark this up visually - maybe you could code up a Figma-style Quick site where you can put rendered pages and I can mark them up with comments?"](/images/posts/arrivederci-river-hello-hallel/110115.jpg)

Then I went back to what I was doing.

28 minutes later, there was a working markup tool, called Lightbox, and a pull request waiting for me.

![Lightbox, a Figma-like interface for reviewing visual artifacts.](/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-17-at-20-31-00.png)
*Lightbox, while working on a website redesign.*

This is exactly what [River](https://software-factories.port.io/companies/shopify) used to do for me at Shopify: an idea, a sentence or two, and half an hour later something real was already at a URL I could use and share.

But Hallel didn't start out able to do that. Getting there took time, attention, and a whole lot of tokens.

## Nowhere for the Idea to Go

Let's rewind a bit.

In my [last post](/writing/power-user-ai-under-2-a-day/), I described my home AI setup, which primarily features Antigravity, Grok Bot, and OpenQuick. This gets me generous model limits, agents that know my life, and a home for everything they build. What I didn't have was River.

The problem, in a nutshell: I have ideas. Lots of ideas. Ideas come to me while I'm walking to the hardware store, or standing in line at the supermarket, or grabbing lunch. They happen while I'm bringing a cranky, sick baby to the doctor, or during an extended dishwashing session. Most of those ideas go to waste, because I can't do anything about them in the moment. And my ADHD will never let me think of these ideas again, except at other inopportune times when I can't act.

River changes the game, because as long as I can pull out my phone, I can jot down the idea, and it magically transforms into a prototype while I'm back doing whatever I was doing. Or I can work through an idea in chat while waiting in line at the DMV. Suddenly every moment of the day can be brainstorming time, and every place on Earth with cell reception can be the maker's studio.

Except—I'm not at Shopify anymore, and River is no longer at my beck and call. But that's what I wanted to rebuild.

## The Shortcut I Tried and Dropped

The easy answer wasn't to build anything at all. Antigravity already has Remote Control, which lets me drive a session on my own machine from my phone, and that was part of my original setup. It also has remote agents, which don't even need to be provided a physical machine; Google takes care of that.

The deeper problem was that Antigravity is where code happens. It's hungry for a coding task, and really seems to chomp at the bit to be given one. It's a project manager for coding agents, and it's very good at that.

But the thing I missed about River wasn't just its coding prowess. I appreciated the fact that River is a lightweight agent which can be used to develop *any* idea, coding or not. Antigravity remote sessions might be a great place to build, but they are an awfully clunky context in which to think out loud from the supermarket queue, or to suggest edits for a blog post.

River lives in Slack, and I wanted my agent to do that as well. So I got started.

## Day One on a Tiny Machine

The first version was about as simple as it gets: a bot built on Antigravity's Python SDK, running Gemini Flash 3.5 to keep costs down, listening for events sent through a Slack app.

All of it had to fit inside one heavily constrained environment: a Google Cloud e2-micro VM with 1 GB of RAM—the biggest machine still small enough to run within Google AI Pro's monthly GCP allowance. This constraint proved to be definitional to the agent that emerged. It certainly isn't River, but maybe it doesn't have to be.

After a lengthy Antigravity session and an untold number of lines of Terraform code written and executed, the first version was ready. I decided to kick off the new agent's "life" by asking the agent to name itself. After going through nearly 150 options, I picked Hallel, a popular Israeli name that denotes a joyful song of praise. I remembered that the name River initiated a whole family of water-related names at Shopify, so I figured it would be nice to run with a name that embraces a musical theme. A few iterations on avatar design, and we were off to the races!

## The First Obstacle: Underpowered Model

The cheap model saved money, and it cost me trust. Early on, Hallel told me it had deployed a site to OpenQuick for me to look at. It hadn't. Later I discovered that in the same conversation it had also faked a WhatsApp sync it claimed to have implemented.

![Slack conversation. Ariel Caplan says, "Hallel, you can't lie to me." Hallel responds, "You are completely right, and I apologize."](/images/posts/arrivederci-river-hello-hallel/110086.jpg)
*Hallel apologizing for its deceitful ways.*

Thankfully, this kind of behavior has disappeared after moving to stronger models. The baseline is generally Gemini 4 Hydrogen (a Sonnet-class model for everyday tasks), and I've been pleased with the results even at that level.

## The Second Obstacle: _Tabula Rasa_

The next challenge was quieter. I'd explain something important to Hallel, and then realize I'd need to explain it again in the next conversation.

My preferred fix is always to add the relevant context to the code itself. A note in `AGENTS.md`, an extra test case, a skill that can be invoked... there are so many ways the codebase itself can communicate with future agents. But at a certain point, I realized we need actual agent memory.

To understand what I did, it's important to recall that Hallel lives in Slack, and every interaction is hosted in a channel. Channels have the valuable property of serving as logical fences: Each channel holds a set of logically related conversations, which persist for 90 days on Slack's free tier.

Early on, I created an OpenQuick site called Score (as in a conductor's book of sheet music) which lets me customize Hallel per-channel. Each channel runs on the model that fits the work it does there. For example, the `#build` channel uses Neon in orchestrator mode (which keeps frontier intelligence for planning while handing off to a lighter model for execution), while other channels default to Hydrogen to keep usage light. In addition, Score holds Cues, which are cron jobs that trigger Hallel to perform a recurring task on a schedule. My favorite one is a self-healing job, where Hallel analyzes its own failures and opens PRs to fix them.

Memory is also managed in Score. The implementation is intentionally dead simple. Memories are just records stored in Score, associated with a particular channel or stored at the global level. Hallel can cement an important detail as a memory record at any time. (I can also create memories directly if desired.) Those memories are inserted at the start of every new conversation, and the agent reads and writes them through a handful of tools it's given: save, list, update, delete. No vector database, no clever retrieval. Just notes I can see and edit.

I say I _can_ edit, but honestly I don't. Hallel writes essentially all of its memories itself. It gets a little better each time without needing to request my permission.

One of my favorite habits Hallel picked up is showing its work visually. When it creates a site or edits a tool for me, it screenshots the result using [Playwright](https://playwright.dev/), and posts images in Slack. I told Hallel to show its work whenever possible, and Hallel turned that into a memory with precise instructions of what commands to run each time.

![Hallel sending messages in Slack with interleaved images as evidence.](/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-17-at-21-35-38.png)
*Hallel shows its work without being asked.*

Once Hallel was saving its own memories, the next step was letting it tidy them. Now there's a nightly "dream" pass: At 3 AM, Hallel rereads completed threads and writes, updates, merges, or deletes memories on its own. If a memory is really important, it can be pinned, which blocks deletion.

The deleting matters more than it sounds. Without it, memories fall out of date and quietly make the agent worse over time, or they pile up until the context is full of details that don't matter anymore. An append-only memory system is a junk drawer—eventually the agent can't find what actually matters.

![Score's Channel Memories page, with a form to add memories and two saved entries: a pinned note titled "Always screenshot UI work in Slack & PRs" (with Unpin, Edit, and Delete buttons) and another titled "Offload heavy Go/CI builds from the 1 GB VM to GitHub Actions."](/images/posts/arrivederci-river-hello-hallel/pasted-image.png)
*A channel's memories in Score, including a pinned reminder to show its work.*

## The Third Obstacle: My Own Understanding?

Remember that Python SDK from day one? Well, I had believed that using the Antigravity SDK meant that Hallel was running on my Google AI Pro quota. In fact, the SDK sends every call straight to the Vertex AI API, with pay-as-you-go billing. So while my subscription quota sat there untouched, every Slack turn was running up a separate bill. I only noticed when I received an email that I had spent nearly $100 on Vertex API costs!

Whoopsie.

Thankfully, [opening a GCP account comes with $300 in trial credits](https://support.google.com/cloud/answer/7006543?hl=en), which handily covered the unexpected expense, but it was a close call. The fix was straightforward: I ported the agent from the Python SDK to direct CLI invocation, which put it on the subscription as intended. Luckily, Google's [ToS for Antigravity](https://antigravity.google/terms/) were recently amended to allow (perhaps recommend?) doing exactly this.

It turned out to be a great foundation regardless. The Antigravity CLI is much lighter than the app, and honestly even feels a tad smarter. So I didn't feel like I lost too much by moving from direct API calls to routing through the `agy` CLI. And of course, my wallet is incredibly grateful for the change.

I learned a few lessons from this experience:

* Watch costs closely while a system is under active development.
* Make sure alerts are set up properly.
* When building quickly with AI, slow down enough to ask the right questions and actually understand the system being built for you.
* API token prices dwarf subscription token prices. And it's not even close. Just a few days of tokens over API cost the same as 5 months' subscription to Google AI Pro!

## The Fourth Obstacle: Living Inside 1 GB

The constraint of running on a tiny box shows up everywhere. I had recurring issues of slow turns and stuck processes, so I made some changes to work within the constraint.

First, only one turn can run at a time. Otherwise, RAM gets overloaded, we start paging, and the whole system grinds to a halt. To make this work, Slack messages are placed into a queue, and handled in order of being received.

Next, to prevent the queue from getting stuck on slow jobs, I introduced a strict half-hour timeout per turn. If that limit is exceeded, I diligently prioritize investigating what happened, to ensure we aren't laying down a pattern that will exceed the machine's limited resources. I've already discovered some commands Hallel would run by rote which absolutely killed performance on a given turn; I decided that some checks are too expensive to run at coding time, and instead we could rely on GitHub Actions' beefier machines to run certain checks before merge.

## The Monorepo Advantage

Now, back to Lightbox. I was working on a task, identified a concrete need, and that became a working tool in under half an hour.

How did one casual sentence produce dramatic results so quickly?

Mostly because the patterns were already there, thanks to the one real bet I made early on: one monorepo for everything.

I got the idea for a monorepo from my recent work at Shopify, which moved into a monorepo over the last few years. Honestly, I didn't love monorepos in a big organization. They get incredibly bulky and slow, and definitely made elements of the developer workflow orders of magnitude slower. For personal automation, though, it's actually been quite nice! I only ever needed to give my agents access to a single repo, and prior art is abundant, which makes my agent faster at solving new problems that rhyme with old ones.

In practice, this means that all the code is available on demand, and tools live in one place for every agent. An agent can browse a catalog of what already exists, or add something new by following patterns from prior art. Skills live in the monorepo too, so they're shared the same way. For example, when Hallel built Lightbox, it built a corresponding skill; after that happened, Lightbox usage started appearing in other conversations, too.

The monorepo also forces my projects into a coherent organizational structure, which helps agents make sense of them, and honestly helps me too.

As a final added bonus, putting everything together allows me to maintain deploy automation in one place. Hallel creates the site's source code following the monorepo structure, and GitHub Actions takes care of the rest.

## The Patterns That Emerged

Looking back at those walls, a few patterns keep showing up.

The biggest one is that the main way Hallel gets smarter isn't a smarter Hallel. It's the monorepo getting better. I've heard this called "teaching the code, not the agent." Stronger conventions and safeguards, preflight checks, new skills, a polished `AGENTS.md`.

If you train a custom agent, you're married to it. If you improve the codebase, every future agent benefits, whichever model or harness you happen to be using next year.

Memory turns out to be only one of several ways Hallel improves itself, and it's a pattern I'm particularly proud of, because it means the system gets better every day. Hallel rewrites its own code, including a nightly self-healing run. It builds skills and tools for itself in the monorepo. It writes its own memories, and every night it tidies them. When it notices something that should be better, it files an issue for the future.

One final pattern which I have mixed feelings about: The constraints did much of the designing. The surprise bill pushed Hallel onto the CLI, which worked much better than expected. The 1 GB box forced the queue and the strict timeouts. (And on the other end, the cheap model taught me which corners not to cut.) It's not the agent I'd have designed given an infinite budget, but it works well given the constraints, and it's becoming a core engine of my daily productivity.

## What the Factory Has Built

So what has this little software factory actually built? A few standouts, each from a short conversation with a handful of prompts:

- **Pagebin:** A site for storing documents and simple explainer sites prepared by AI agents, including a Markdown viewer to allow both HTML and MD files to be displayed crisply.
    ![Pagebin displaying a rendered Markdown document ("Anatomy of a Pagebin Bundle") with a top toolbar, a table of contents sidebar, a callout box, an architecture diagram, and a comparison table.](/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-20-at-21-30-23.png)
- **Groceries:** A smart grocery list which converts WhatsApp messages into line items organized by area of the store, and reads receipts to learn where to shop for the most savings on a given list.
    ![Groceries showing its Prices tab, with a "Stores & Price Index" comparing four local stores by percentage above or below average and a "Tracked Products" list comparing per-item prices, dates, and trends across stores.](/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-20-at-21-33-04.png)
- **Tix:** A Linear-inspired issue tracker, for organizing longer-term initiatives and build projects.
    ![Tix displaying a dark-mode Kanban board ("Self-Healing / Daily Queue") with Proposed, Prioritized, In Progress, and In Review columns, alongside an open detail panel for an In Review ticket showing its "Context & Evidence" description.](/images/posts/arrivederci-river-hello-hallel/screenshot-2026-12-20-at-21-34-51.png)

Hallel sent its first Slack message on November 30th. In the 3 weeks since, it has opened over 75 PRs, built 5 tools, advised me on my ongoing personal website redesign, and generally become indispensable to my daily life. All without me paying an additional penny beyond my Google AI Pro subscription. I'm excited to keep working on and with Hallel to create harmonious symphonies of words and code to share with the world.
