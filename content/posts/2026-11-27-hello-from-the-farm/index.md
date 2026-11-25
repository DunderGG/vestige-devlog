---
title: "Hello from the farm"
date: 2026-11-27
draft: true
covers_until: "2026-11-24 23:59"
description: "What Project Vestige is, and what you can already do on the farm."
note: "Before publishing, add two to four screenshots to this folder and place them in the text, for example ![The farm at dawn](farm-dawn.png \"Morning on the farm\")."
---

Project Vestige is a cozy farming life sim set in a retro-futuristic world after the end of the world. You wake from decades of cryosleep under an overgrown homestead. People have almost vanished, and the robots carry on with the jobs people gave them. You bring the farm back to life, help the town next door, and slowly push out into the wasteland.

I'm building it on my own, in Unreal Engine 5 and C++, with Blender for the art. It's open source: the code and the assets are [on GitHub](https://github.com/DunderGG/ProjectVestige), and so is every decision along the way. This devlog is where I'll show what's new, about once a week.

## What works today

The game is an early prototype. A lot of what you'll see is placeholder art. But one season of farming already plays from start to finish:

- **Till, plant and water.** Each tile of soil remembers how wet it is. It dries out a little every night, so a dry week shows.
- **The well.** You fill your watering can at the well, with a splash.
- **Seasons matter.** Every crop has its seasons. When the season turns, crops planted out of season wither, and they turn a dry straw-brown so you can see it.
- **Selling the harvest.** Put your crops in the shipping bin, and they're sold overnight. Your coins show up in the corner of the screen in the morning.
- **A seed shop.** Three seed dispensers stand next to the bin. For now they're plain boxes until they get a proper look.
- **Poisoned ground.** Part of the farm is irradiated. Ordinary seeds won't take in the worst of it, and one hardy crop slowly cleans the soil. Grow things in the lighter patches and some of your harvest comes out mutated.

## What's rough

Almost everything you can see. The farm is a test field, the shop is boxes, and nobody lives in town yet. Right now I'm making the systems work first and making them pretty later.

## Next

The next big piece is the first proper character on the farm, and the dialogue to go with them.
