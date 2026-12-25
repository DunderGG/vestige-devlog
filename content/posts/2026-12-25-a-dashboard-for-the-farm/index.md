---
title: "A dashboard for the farm"
date: 2026-12-25
draft: true
covers_until: "2026-12-24 13:21:49 +0100"
description: "How I built the farm’s enamel dashboard in Unreal, and how the hotbar ended up parked on top of the save message."
cover: "summer-morning.jpg"
inworld:
  kind: photographs
  voice: unknown-photographer
  header: Three photographs, found together in a paper envelope.
  photos:
    - scene: An old tractor beside a red barn overlooking a field of grain.
      pencil: "[Faded] laughed so hard when the tractor started I nearly dropped the camera."
    - scene: A person in a faded blue shirt seen from behind, watching a small cream and brass robot inspect the wheat.
      pencil: "That’s [paper torn away] promising to turn around for the next one."
    - scene: The same figure walks away at sunset while two robots work in the wheat. A roadside sign bearing the Hearthwell Mechanical gear, house and flame reads “Let the machines bring in the harvest. Be home for supper!”
      pencil: "I kept calling your name and you just kept walking. Funny how this is still my favourite picture of you."
---

The game saved just fine. You'd have had a hard time reading about it, though, because the hotbar was parked on top of the message.

![The words Game Saved! just above the hotbar, with the tab labelled E Hoe covering everything but the first two and last two letters](buried-message.jpg "Read straight across, it says the game has been hoed.")

Last week I showed an early version of the heads-up display (HUD). This week I got the pieces to look like they belong on the same machine. Getting them to stay out of each other's way took a little longer, and somewhere along the line the farmer forgot how to walk backwards.

## A bit of brass

The idea was to give the farmer an old enamel dashboard, the kind of thing you'd expect to find bolted to a tractor. Your end of things goes on the left, with the clock, your coins and a gauge for how much work you've got left in you. The other end describes whatever you're facing, be it soil, a crop or the well. In between are the tools.

![Three cream panels with brass frames in a row: the time, stamina and coins on the left, the hotbar with the hoe selected in the middle, and a note about tilled soil on the right](dashboard.jpg "The two green corner plates face in towards the tools.")

The clock used to share a line with the date. Together they bumped into one of the corner screws, and late in the season they spilled onto a second line, so now the clock has a little window of its own. The green corner plates were in the concept picture from the start. They were in my own notes, too. I still built both panels without them and had to go back.

I mentioned last week that I wanted the lights to do something. The one by the stamina gauge used to stay dark until you ran out, then flash once. If you were looking at the turnips at the time, that was that. Now it glows steadily while you have stamina and pulses slowly, once every two seconds, for as long as the stamina's gone.

I'd also been trying to work out what the other lights should tell you. For now the answer is nothing. They're just nice to have on.

## Stretching the metalwork

The panel on the right can get away with a couple of words for tilled soil. A growing crop has quite a bit more to say, and it now brings a picture of itself, which I was still trying out last week. If you stretch the whole panel to fit the extra lines, you end up with oval screws.

Unreal lets me cut the frame into nine pieces instead. The four corners keep their shape, the edges stretch along one side each and the middle fills whatever's left. The left and right panels use the same frame and grow upwards as needed.

![The right-hand panel twice, side by side: a short note for tilled soil, and a slightly taller one for a turnip with its picture, a growth meter and the words grows tonight](panel-grows.jpg "Tilled soil keeps it brief. The turnip needs a bit more room, and the screws are still round.")

The shipping bin uses the panel as well. Stand in front of it and you can read what your harvest will pay in the morning, so any disappointment can now be dealt with the evening before.

When you're not facing anything in particular, the panel shows field notes: farming tips and small facts about the valley. Each one stays up for 45 seconds. Right now you'd have to stand in a field doing nothing for about half an hour to read the lot, and I fully expect somebody to do it.

## Forward, mostly

Then there was the walking. W took the farmer forward, which was correct. A, S and D mostly took the farmer forward as well. Jumping still worked, so you could at least go forward with some enthusiasm.

Unreal has a system for letting players pick their own keys, and it's switched on unless you say otherwise. My game doesn't have that feature, but the system went through the controls anyway and muddled up which key meant which way. I've switched it off. There's also a new test that checks every movement key still goes in its own direction, because apparently three out of four need supervision.

## A busy morning

That left the messages. I'd allowed room for the hotbar underneath them and missed the little tabs sticking out of the top. A few days earlier I'd even noticed the Bag tab covering the end of a long message, and put it on a list. Then the Hoe tab got the save message.

I moved the messages up and gave the farm a particularly bad night to test them: 24 spring crops still in the ground when summer arrived, ten turnips in the shipping bin and a farmer who stayed up past midnight.

![The farmer outside the farmhouse under a red dawn sky at 06:00 on the first day of summer, with five messages stacked in the middle of the screen, clear of the hotbar and its tabs](summer-morning.jpg "Ten turnips sold, 24 crops lost to the change of season and an exhausted farmer. Game saved, of course.")

If the coins on the left look a bit low for a farmer who just got paid 250, they're still counting up. I caught them partway through the sum.

All five messages fit, both at 1920 × 1080 and at 1280 × 800. They also all disappear again after three seconds. I'd still like to know how much of that you'd manage to read over breakfast.

I've also been working on something you'll see before you even start a new game, but more on that in the next post.
