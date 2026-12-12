---
title: "Off the grey floor"
date: 2026-12-11
draft: true
covers_until: "2026-12-11 18:28"
description: "The farm gets real ground, the tools get a proper swing, and the farm finally makes noise when you stand still."
cover: "new-ground.jpg"
inworld:
  voice: stranger-postcard
  kind: form
  header: "A pre-printed card from before the war, its blanks filled in by a household machine, with one line added in pencil. It was never posted."
  text: |
    Dear **Auntie**,

    The weather here is **lovely**, and we are all **very well**.

    This week we chose to **try the new soup**, and it suited us.

    *It rained all week, and I miss you. I wanted one line on here to be mine.*
  stamp: "Composed by your household machine, so you never have to wonder what to say."
---

The last post ended with "still the test field, still the grey floor", and this week that finally changed: the farm now stands on real ground: pale dust, tufts of dead grass, gravel on the path to the well, and gentle rolls in the land beyond the farm's edge, out to 200 metres.

![The farmer standing on pale, dusty ground beside the field's green, pink-cracked tiles, with a dark gravel path leading to the well and the teal shipping bin](new-ground.jpg "The farm on its new ground")

![The old look: the field, its crops and a sprinkler on a grey checkered test floor](old-floor.jpg "Last week: the same field on the old test floor, with the first sprinkler in the middle")

The whole thing is built by a script from the farm's layout, so the ground is flat wherever you work and the grass stays off the field, the paths and the yard. The dead grass costs nothing I could measure.

![Tufts of dry, olive-coloured grass scattered over pale, dusty ground, with a low wall and gently rolling land behind them under a cloudy blue sky](dead-grass.jpg "Dead grass on the dusty ground beyond the field")

## Swinging the tools

Using a tool used to change the soil the instant you pressed the button. Now each one has its own swing, and the soil changes when the tool actually meets it.

The play-test found the swings a little too fast and the hoe's thud late. The fix for the speed was to give each swing a longer wind-up, with a tiny pause at the top, so a use now takes half a second instead of 0.4. The late thud had nothing to do with timing: the recordings had 0.2 to 0.3 seconds of quiet before the hit. They now start a few milliseconds before it.

Every hit also throws something up: clods of soil for the hoe, seeds when planting, drops of water, green bits at harvest and straw when you clear a dead crop. At first the planting and watering bursts were invisible from the normal camera, which sits behind the farmer. Anything lower than about a metre was hidden by the farmer's body. Throwing them from hand height fixed that, but then they appeared out of thin air. Now they're thrown up fast from the soil in a narrow cone, so they still clear the farmer's shoulders. While tuning that I found a default in the effect template that cut every bit's speed by a random amount. The bits had only been rising about half as high as I'd asked.

## Sprinklers

A fifth dispenser now sells a sprinkler, for 500 coins. You place it on the field, and every morning at dawn it waters the tiles around it, using clean water from the same daily supply as the well.

![Four rows of crops on dark tilled soil, from seedlings to ripe plants, with green tiles between them and dusty ground around the field in low, warm light](golden-hour.jpg "The field in the late sun, one row for every crop that grows here")

## A farm you can hear

Last time I promised the bag and what the farm sounds like when you're doing nothing. The bag hasn't changed, so you get half. By day you get breeze and robins, each on its own loose schedule with quiet gaps. After sunset the robins stop and distant owls take over, and the wind drops to about half. Every morning, after you wake up, a short piece of music plays once and then leaves the day to the birds.

{{< audio src="morning-music.mp3" caption="The first 20 seconds of the farm's morning music" >}}

It used to start at full volume, which the play-test found abrupt, so now it fades in, and fades out if dusk comes before it ends.

## Smaller things

The farmhouse is bigger (10 by 10 metres instead of 6 by 8), because the play-test found it tiny and its light clinical. Its lamp was meant to be warm but came out a cold bluish white. The colour type in the engine's scripting lists its channels blue, green, red, alpha, and I'd been passing red, green, blue, so the red and the blue swapped places.

![The dark, flat-roofed farmhouse against a red and orange dusk sky with stars, one window glowing warm yellow and grass tufts in the foreground](farmhouse-dusk.jpg "The farmhouse at dusk, the lamp the colour it was meant to be")

There's also a settings screen (volume, graphics and display, all usable with a gamepad) and a spring of contaminated water that won't let you top up a can that still holds clean water.

## What's rough

The farmer is still the engine's stand-in mannequin, and you can see it in every shot.

Next time: the farm in daylight on its new ground, from morning to night.
