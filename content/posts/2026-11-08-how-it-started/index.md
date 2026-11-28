---
title: "How it started"
date: 2026-11-08
covers_until: "2026-11-08 23:59"
description: "The first two weeks of Project Vestige (a working title): from an empty template to a farm you can play."
cover: "first-blender-art.png"
inworld:
  voice: morrow
  header: "A postcard with no address, held at the post office for collection."
  text: |
    Put in a row of turnips behind the house where I'm staying. Nobody asked me to. I just wanted to.

    The ground is mostly stones. Took two days to clear it. First one's up now, a bit crooked.

    Nobody else lives on this road, just weeds and empty windows.

    The robot at the corner still sweeps it every morning. It swept round my bucket today and kept going.
  stamp: "07:10. Haze, ground still wet."
---

*Written later, in late November, looking back at the first two weeks.*

The farm broke on its first evening. At 22:53 on 25 October I committed the test level, and at 22:57 I was committing it again, restored. A script meant to tidy line endings in the C++ files had also run over the level file and rewritten it as text, and the editor couldn't open it any more. The last good copy was still in Git LFS's local store, so nothing was lost.

That was the end of a busy first day. Project Vestige started that afternoon as an empty Unreal Engine template with a grey mannequin in it. By the end of the day you could walk onto a patch of ground, till it, plant something, water it and watch it grow overnight. There was a clock, days turned into nights, and the farm saved itself every morning. None of it looked like anything yet, but the loop was there.

![The first low-poly art: four growth stages of a turnip on a patch of tilled soil, and a watering can](first-blender-art.png "The very first art, made in Blender on day one")

## A name, and going open source

It started under a plain working title and became **Project Vestige** a few days in. That's still a working title, not the final name. By the end of October the whole thing was public on GitHub: code, art, design documents, and the notes on why each decision went the way it did. The code is GPL, the assets are Creative Commons, and anyone can clone it and press Play.

Early on I also decided the game should be easy to mod. Crops and tools stopped being hard-coded and became data: each one is its own small file with an ID like `Base.Turnip`, and the game finds them on its own. Adding a crop means adding a file, not changing code. Saves store those IDs, so a save doesn't break when a mod is removed.

## A sun that moved too often

I set a performance target early: 60 frames per second at 1080p on a mid-range PC from a few years back. One of the first things a review of the code turned up was the sun. It turned a little every frame, and a sun that changes direction makes the engine redraw all its cached shadows, every frame.

So it started turning in steps, a quarter of a degree at a time. At the test level's speed, a game hour in 1.5 seconds, that looked fine. At the real pace of 40 seconds per game hour, the shadows hopped. I tried 0.1 degrees, which still jittered, then 0.05, which was smooth and still meant far fewer shadow redraws than one every frame.

The clouds and the farm tiles got cheaper to draw too. The clouds, the most expensive thing on screen, went from 0.83 ms to 0.31 ms a frame on High, for slightly grainier edges.

## Jumping as an exploit

Holding E keeps using the tool, so you can walk along a row and till all of it, and the farmer walks at half speed while you do, so the row gets worked evenly. Then I found that jumping got round that: hopping along a row was faster than walking it. Tools no longer work in the air, and a jump with E held is slowed like the walk.

## The rest

Farming costs stamina, and staying up too late leaves you worn out the next day. Saving got rebuilt so each part of the game looks after its own data and older saves still load. The farming rules got automated tests. And the interface moved over to Unreal's proper UI system, with key hints that switch between keyboard and gamepad depending on what you last touched.

By early November there was a first playable prototype: farm a plot day after day, then harvest what you grew. Turning that into a real season of farming came next, and that's where the next post picks up.
