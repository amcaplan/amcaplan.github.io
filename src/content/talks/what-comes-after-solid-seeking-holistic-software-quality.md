---
title: "What Comes After SOLID? Seeking Holistic Software Quality"
date: "2017-04-25T14:40:00-05:00"
event: "RailsConf 2017"
description: "A new way to assess the quality of software, set the right goals, and find balance in our coding practices. Good Code isn't enough."
tags: []
speakerdeckId: "13c5b841f7114d6ca8155dfabb1a9f93"
youtubeId: "5wYcD1nfnWw"
slideImage: "/images/talks/what-comes-after-solid-seeking-holistic-software-quality.jpg"
slideNumber: 67
legacyPath: "/talks/2017/04/25/what-comes-after-solid-seeking-holistic-software-quality/"
---

You care deeply about code quality and constantly strive to learn more. You devour books and blogs, watch conference talks, and practice code katas.

That’s excellent! But immaculately factored code and clean architecture alone won’t guarantee quality software.

As a developer, your job isn’t to write Good Code. It’s to deliver value for people. In that light, we’ll examine the effects of a host of popular coding practices—what they accomplish, and where they fall short—so we can set meaningful goals for well-rounded software that solves important problems for real people.

For a pared-down written version of the talk, see [The 3 Keys to Software Quality](/writing/the-3-keys-to-software-quality/).

### Exercise from the Talk

Download the exercise as a [PDF](/assets/railsconf-2017/exercise.pdf), [Keynote](/assets/railsconf-2017/exercise.key), or [PowerPoint](/assets/railsconf-2017/exercise.pptx) file.

### Talk Errata

Reflecting afterwards, I noticed a few mistakes I made in the presentation, and would like to note them here:

1. I confused [Cyclomatic Complexity](https://en.wikipedia.org/wiki/Cyclomatic_complexity) with the [ABC (Assignments, Branching, and Conditionals)](https://en.wikipedia.org/wiki/ABC_score) metric. Branching is very similar to cyclomatic complexity, but technically [ABC is a software size metric, not a complexity metric](http://wiki.c2.com/?AbcMetric), and it encompasses more than cyclomatic complexity.
2. I mentioned [Flay](http://ruby.sadi.st/Flay.html) when I had intended to reference [Flog](http://ruby.sadi.st/Flog.html); the former is a tool for locating duplication, while the latter is actually a measure of ABC in Ruby.
3. Code Review is generally done after checking code into source control; the intention was that it’s done before code is moved into the main (`master`) branch of a central repository.
