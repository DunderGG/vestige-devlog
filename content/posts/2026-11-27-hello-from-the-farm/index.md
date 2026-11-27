---
title: "Hello from the farm"
date: 2026-11-27
draft: true
covers_until: "2026-11-24 23:59"
description: "What Project Vestige is, and what you can already do on the farm."
cover: "turnips.jpg"
inworld:
  kind: notice
  header: "A seed advertisement, printed before the war, still pinned inside the barn door."
  text: |
    Worried your cabbage isn't growing? Stop worrying!

    Every Sure-Sprout seed is grown to be seen: bigger leaves, sooner, guaranteed.

    Your home robot can check the rows each morning, so you never have to.

    Sure-Sprout. Because a garden should look like it's trying.

    Small print: growth visible from standard kitchen-window height only.
  stamp: "07:10. Haze, light wind."
---

I thought my cabbage wasn't growing. I planted it, watered it and slept, four nights in a row, and every morning it looked the same as the day I put it in. The potato next to it had only just changed for the first time.

It was growing. I just couldn't see it. The seedlings were 3 to 8 cm across, fair for a real seedling and a speck from the game's camera. And the cabbage's stages were spread evenly over its ten days, so its first new look didn't come until the third night. A plant that only gets a little bigger doesn't look like it's growing.

So I rebuilt every crop for the camera instead of for realism. Seedlings are now about 21 cm across, each stage is a new shape and clearly bigger, and the changes come early: the cabbage gets a new look after its first night, then again on days 3, 5 and 8. In the next play-test it had visibly grown after two nights. If you're making small things for a game, look at them from the player's camera before you call them done.

![Five ripe turnips with green leaves, and a pink one at the back, on a patch of tilled brown soil, in low evening light](turnips.jpg "Ripe turnips, big enough now to see")

## What this is

Project Vestige (still a working title) is a cozy farming game set decades after a war. You wake up from cryosleep under an overgrown homestead. People are nearly gone, and the robots are still doing the jobs people once gave them. You start by getting the farm going again. There's a town next door that could use help, and past it, the wasteland.

I'm making it on my own, in Unreal Engine 5 and C++, with Blender for the art. It's all open source [on GitHub](https://github.com/DunderGG/ProjectVestige), notes on every decision included. I'll post here about once a week.

## A whole spring

It's an early prototype, mostly placeholder art, but you can now play through a whole 28-day spring. Each tile remembers how wet it is and dries out a step every night, so if you skip a day you can see it in the soil. Water comes from a well across the yard. The can holds eight waterings and the well gives 24 a day, back in full each morning.

The well also brought the game's first sound, a splash when the can fills. A script made it, not a microphone, and it sounds like it: a weird metallic cling, then very artificial water. It stays until I make a better one.

Turnips have company now. Potatoes take six days and give three per plant, cabbages take ten and give one. They're all spring crops, so the game won't let you plant them in summer, and anything that isn't ripe when spring ends withers. My first withered crops were a grey-brown that looked like bits of the well's stone. They're a dry straw-brown now, which at least looks dead on purpose.

## Selling, and the bad ground

Selling is simple: drop the harvest in the shipping bin and the coins are there in the morning. Beside it stand the seed dispensers: turnip seeds for 10, potato for 20, cabbage for 40. They're grey boxes standing in for a shop, which is about as honest as placeholder art gets.

The newest part is the poisoned ground. Much of the field starts out contaminated, with pink cracks in the soil that get denser the worse it is. Crops on the lighter patches grow only every second watered night, and normal seeds refuse the worst. A fourth dispenser sells a tough little crop that grows only in bad soil and cleans it by one level each harvest. And a normal crop that ripens on lightly contaminated soil has a one in four chance of coming out mutated: tinted pale pink and worth double.

![A pale pink turnip beside two ordinary ones, on soil marked with bright pink cracks](mutated-turnip.jpg "A mutated turnip on contaminated soil")

## What's rough

Most of it, to be honest. The farm is a test field, the shop is boxes and the town is empty. Systems first, pretty later, so screenshots will look like this for a while.

![The whole farm from above: a square test field, part tilled with a few crops, on a checkered floor, with a robot, the well and the shipping bin nearby](test-field.jpg "The whole farm so far")

Next time: the farm's first conversations.
