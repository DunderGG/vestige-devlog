---
title: "Room for the farm"
date: 2026-12-18
draft: true
covers_until: "2026-12-18 18:07"
description: "Thirsty crops are easier to spot, mutations have distinct shapes, and the farm’s on-screen interface is getting a redesign."
cover: "mutated-crops.jpg"
inworld:
  voice: hearthwell-mechanical
  kind: service-tag
  header: "An inspection tag tied to the brass neck of a sprinkler"
  text: |
    **ROTARY SPRINKLER**

    Both brass arms turned freely. All eight plots around the base got wet.

    The centre plot was marked “failed to germinate.” On closer inspection, it was a sprinkler.

    **PASSED**
  stamp: "Hearthwell Mechanical • Irrigation inspection 08"
---

A turnip on dry soil can look healthy enough while you walk past it. Then you go to bed and it hasn't grown. I wanted to be able to spot which row I'd missed while I still had the watering can in hand.

Growing crops now go a little pale and droop when their soil is dry. I kept some green in their leaves so you can still tell a thirsty plant from one that's already withered. In the front row below, the smallest seedlings are on the right.

![Three rows of test crops on dry brown soil, with pale leaves and small seedlings at the right](thirsty-crops.jpg "Dry test rows in daylight. Pale leaves mark the crops that need water.")

## The turnip has changed shape

Colour was doing most of the work on mutated crops, too. The ripe turnip, potato and cabbage now have larger, twisted counterparts. In the front row below, the regular turnip has a tidy spray of leaves. The pink one beside it bends off to one side. You can pick it out by its outline while walking down the row.

![Test rows with ripe crops beside taller, twisted pink variants, including two turnips side by side in the foreground](mutated-crops.jpg "Ordinary and mutated crops side by side in the test field")

## What will grow tonight?

Aim at a crop and the card in the lower right tells you whether it'll grow tonight. A watered crop on lightly contaminated soil may still need a second night with water in the soil before it grows. The card tells you how many of those nights remain, or whether the soil is too contaminated for that crop to grow at all.

For the crops in these rows, the meter fills one segment for each day the plant has grown. A ripe crop gets a full meter and “Ready to harvest”. At the bed, the same card tells you that you'll sleep until morning and puts the button prompt underneath.

## Redesigning the HUD

The HUD is still very much a work in progress. This week I focused on leaving more of the field visible and making the compass easier to read as you turn.

![The farmer standing by a turnip seedling, with a compass at the top, tools along the bottom and crop details on the right](hud-work-in-progress.jpg "An early HUD test from 15 December, with the compass, hotbar and crop card still in development")

Since that test, I've narrowed the compass frame and widened the view it shows from 120 to 225 degrees. In the PC play-test, the old frame took up too much of the screen, and its direction labels slid sideways when the camera trailed the farmer. The new strip fits four or five directions and turns with the camera. When the farmer drifts off-centre, only the orange marker shifts sideways.

The hotbar has a ring around the selected slot, and the row stays level as you switch tools. The tab above it names what's in your hand and shows the use button when there is one.

I still want the lights along the HUD frames to respond as you play. In the current build, the lamp by the stamina meter lights up when you run out. I'm still working out what the other lights should tell you.

Even 80% interface scale felt too big on the farm, so Settings now goes down to 60% and up to 150%. The change shows up immediately in the menus and around the field, and the game remembers your choice.

## A line in the bag

Last time I said the bag hadn't changed. Now there's a short description below the name of whatever item you're looking at. All fourteen items have one, and the panel stays the same height when you move to an empty slot.

A new game also makes a save as soon as the first morning begins. If you quit before going to bed, you can come back to that morning with your starter bag.

I'm trying out harvest pictures on the crop card, so you can see at a glance what you'll pick when the plant is ripe.
