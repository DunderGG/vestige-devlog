---
title: "Hello from the farm"
date: 2026-11-27
draft: true
covers_until: "2026-11-24 23:59"
description: "What Project Vestige is, and what you can already do on the farm."
note: "Before publishing, add two to four screenshots to this folder and place them in the text, for example ![The farm at dawn](farm-dawn.png \"Morning on the farm\")."
---

The game has its first sound. When the watering can fills at the well, it splashes. A script made it rather than a microphone, and my play-test note says "there is a weird metallic cling sound at the start". It plays at the right volume and at the right moments, so for now it stays.

Project Vestige (a working title) is a cozy farming game. It's set decades after a war. You wake up from cryosleep under an overgrown homestead. People are nearly gone, and the robots are still doing the jobs people once gave them. You start by getting the farm going again. There's a town next door that could use help, and past it, the wasteland.

I'm making it on my own, in Unreal Engine 5 and C++, with Blender for the art. All of it is open source and [on GitHub](https://github.com/DunderGG/ProjectVestige), including the notes on why things are the way they are. This is where I'll post what's new, roughly once a week.

## Where it's at

It's an early prototype, and most of what you see is placeholder art. Still, you can now play through a whole 28-day spring.

You till the soil, plant, and water. Every tile remembers how wet it is and dries out a bit each night, so if you skip a day you can see it in the ground. Water comes from the well: the can holds eight waterings, and the well gives 24 a day.

## Crops you can't see

Turnips got company: potatoes (six days, three per plant) and cabbages (ten days, one per plant). The first play-test of them didn't go well. After four nights the cabbage didn't look grown at all, and the potato had only just changed for the first time. The seedlings were 3 to 8 cm across, which from the game's camera is a speck, and a stage that only gets a bit bigger doesn't read as growth.

So all the crops were rebuilt for the camera rather than for realism. Every seedling is now about 21 cm across, every stage is a new shape and clearly bigger than the last, and every crop changes after its first night. In hindsight, I should have looked at them through the game camera from the start.

Crops also care about the season. Every crop in this build is a spring crop: plant spring seeds in summer and the game won't let you, and anything not yet ripe when spring ends withers. The first withered colour was a grey-brown that looked like the well's stone, so dead crops are now a dry straw-brown.

## Money and poisoned ground

Selling is simple for now. You drop the harvest in the shipping bin and it's sold overnight, and the money is there in the morning. Next to the bin stand three seed dispensers: turnip seeds for 10, potato for 20, cabbage for 40. They're grey boxes standing in for a shop at the moment, which is about as honest as placeholder art gets.

The newest part is the poisoned ground. Some of the farm is contaminated, with cracks in the soil to show how bad it is. Normal seeds refuse the worst patches. One tough little crop will grow there and slowly clean the soil, and things grown in the lighter patches sometimes come out mutated: one in four, tinted pink and worth double.

## What's rough

Most of it, to be honest. The farm is a test field, the shop is boxes and the town is empty. I'm getting the systems to work first and making them pretty later, which means screenshots will look like this for a while.

## Next

Next time: the farm's first conversations.
