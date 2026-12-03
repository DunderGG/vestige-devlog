---
title: "Stars, and the sound of money"
date: 2026-12-04
draft: true
covers_until: "2026-12-01 23:59"
description: "The farm gets a real night sky, ripe crops start to glow, and the shipping bin learns to count."
cover: "moonlit-sky.jpg"
inworld:
  voice: civitas
  kind: notice
  header: "A printed card behind the glass of a coin counter, still lit long after closing."
  text: |
    Notice to all coin users.

    Every coin is counted once, out loud, so that you may hear it counted.

    Please do not count along. Counting along slows the count.

    Coins left after dark are counted overnight and credited at first light.

    Thank you for your patience, which has been noted.
  stamp: "Card 7-C. Replace when faded."
---

The farm needed stars, and I couldn't use the real ones. The star maps I found are built from catalogue data that only allows non-commercial use, and I didn't want to tie the game to that. So a script scatters about 10,000 stars over the sky instead, and they fade in after sunset and out before dawn.

The first version never showed up. The engine skipped the sky material without a word of warning, and I still don't know why. Drawing the stars as a faint layer on top of the normal sky worked, and clouds now dim the stars behind them. They're a bit soft up close: the star map has about 11 pixels for every degree of sky, and a 1080p screen shows about 20. Sharper stars are on the list.

![A night sky full of stars and grey clouds, with a bright moon above a dark horizon](moonlit-sky.jpg "Before dawn, the moon low over the farm")

## A sun that sets

The stars showed up a problem with the old sky. One light played both the sun and the moon. At 20:00 it jumped to the other side of the sky and changed colour in a single frame, and it never went below the horizon, so there was no dusk and no dawn, just a switch.

Now the sun moves all the way round, all day, and sets at the clock's sunset hour. The moon rises opposite it and takes over the shadows once the sun is two degrees under. Everything else, the stars, the light on the ground, the brightness, follows the sun's height with no steps. The evenings went from a light switch to this:

![The sun on the horizon in an orange sky, lighting a path across the ground towards the field, the well and the shipping bin](sunset.jpg "The sun going down behind the farm")

## Coins that count

The shipping bin used to pay overnight and the number on screen just changed. Now it counts up from the old total over about a second, with a coin tick as it goes.

The tick took several tries. The first was made from two sine waves and a bit of noise, and it didn't sound like money. Next came four recorded coin clinks, which sounded cut off. I made them ring longer and they still sounded cut off. In the end it wasn't the clips at all: the game's audio compression was eating the quiet end of each ring, turning it into hiss. The files sounded fine on their own, and only in the game did they go wrong. Stored uncompressed (about 63 KB for all four), they finally ring the way coins do. If you're judging a small bright sound, listen to it in the game, not just in the file.

## Glowing crops

A ripe crop now glows softly from its edges, so you can see from across the field what's ready without walking the rows to check. Each one pulses on its own beat, so a full field shimmers instead of blinking in time. Mutated crops from contaminated soil glow magenta instead, slower and deeper, so you can tell them apart even without the colour.

![A pink mutated cabbage and a cream ripe cabbage on tilled soil in daylight](ripe-day.jpg "Ripe cabbages by day: a normal one and a mutated one")

![The same two cabbages after dark, the mutated one glowing magenta and the ripe one a soft cream](ripe-night.jpg "The same cabbages at night")

## Things to hear

The farm has more sound than one splash now. The hoe strikes soil (four takes, so a row doesn't sound like a loop), the can pours, a harvest pulls, a withered crop comes out with a duller pull, and the bin gives a wooden thud when you drop a stack in. Trying something the game won't let you do gets a short, low double beep. And the well's weird metallic cling from last time is gone, swapped for a recording of real water being poured.

All of it is free-to-use recordings, credited in the repository. The bag and the hotbar are on screen too now, which mostly means I can see what I'm holding.

## What's rough

Still the test field, still the grey floor. Last time I said this post would be about the farm's first conversations. They work, but they aren't ready to show, so you got the sky instead. I also said I'd post about once a week. Every two weeks is closer to the truth, so that's the plan from here.

Next time: what the farm sounds like when nobody's doing anything.
