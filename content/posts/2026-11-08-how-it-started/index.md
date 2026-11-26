---
title: "How it started"
date: 2026-11-08
draft: true
covers_until: "2026-11-08 23:59"
description: "The first two weeks of Project Vestige: from an empty template to a farm you can play."
cover: "first-blender-art.png"
---

*Written later, in late November, looking back at the first two weeks.*

Project Vestige started on 25 October as an empty Unreal Engine template with a grey mannequin in it. By the end of that first day you could walk onto a patch of ground, till it, plant something, water it and watch it grow overnight. There was a clock, days turned into nights, and the farm saved itself every morning. None of it looked like anything yet, but the loop was there.

![The first low-poly art: four growth stages of a turnip on a patch of tilled soil, and a watering can](first-blender-art.png "The very first art, made in Blender on day one")

## A name, and going open source

The project began life as a plain working title. Within a few days it had become **Project Vestige**, and by the end of October the whole thing was public on GitHub: the code, the art, the design documents and the reasons behind every decision. The code is GPL, the assets are Creative Commons, and anyone can clone it and press Play.

## Making it moddable from the start

Early on I decided the game should be easy to mod. So crops and tools stopped being hard-coded and became data: each crop or tool is its own small file with an ID like `Base.Turnip`, and the game finds them on its own. Adding a crop means adding a file, not changing code. Saves store those IDs, so a save doesn't break when a mod is removed.

## Unglamorous but important

A lot of the second week went into things you can't see:

- **Stamina.** Farming now tires you out, and staying up too late has a cost.
- **Performance.** I set a budget early: 60 frames per second at 1080p on a mid-range PC from a few years ago. The sky, the clouds and the farm tiles all got cheaper to draw.
- **Saving.** It was rebuilt so each part of the game saves its own data and old saves keep loading.
- **Tests.** The farming rules are covered by automated tests, so they don't quietly break.
- **The interface** moved to Unreal's UI system, with key hints that switch between keyboard and gamepad.

By early November the first playable prototype was done: you could farm a plot through the days and harvest what you'd grown. Next came the work of turning it into a proper season of farming. That's where the next post picks up.
