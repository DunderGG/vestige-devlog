# Credits

The Project Vestige devlog is made by these people. Thank you!

## Devlog

- David Bennehag ([@DunderGG](https://github.com/DunderGG)): posts, screenshots, site

The posts, screenshots and site code are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (full text in [`LICENSE`](LICENSE)). When you share or adapt them, please credit "DunderGG / Project Vestige devlog".

## AI-generated material

- `content/posts/2026-12-25-a-dashboard-for-the-farm/front-*.jpg` and `back-*.jpg` in the same folder depict three fictional photographs and their handwritten backs. The sign in the third photograph uses `Images/ConceptArt/HearthwellMechanical-GMN.jpg` from Project Vestige as a logo reference. Generated with OpenAI image generation on 24 December 2026 at @DunderGG's request and included in the devlog's CC BY-NC-SA 4.0 material.

- `content/posts/2027-01-01-someone-to-hold-the-hoe/title-menu.jpg`: a cropped screenshot of the game's title screen. The painting, logo and blank buttons in it were generated with OpenAI's image tool and approved by @DunderGG for the game on 23 December 2026. The text on the buttons is drawn by the game. Included in the devlog's CC BY-NC-SA 4.0 material.

- `content/technical/caretaker-greeting.mp3`, `content/technical/caretaker-evening.mp3`, and `content/technical/postcard-reading.mp3`: synthetic voice samples generated locally using the Qwen team’s Qwen3-TTS models. The greetings are MP3 exports of processed game lines, and the postcard reading is an MP3 export of a dry reference take.
- `static/img/technical-till-sequence-clear.png` and `static/img/technical-till-sequence.png`: clear-tile and occupied-tile variants of a four-frame robot tilling illustration, generated with OpenAI image generation on 21 December 2026 at @DunderGG's request. The occupied variant shows the rock on the same tile in all four frames; the tile remains untilled in its final frame. The farm screenshot in `content/posts/2026-11-27-hello-from-the-farm/test-field.jpg` was used as a visual reference. Both illustrations are included in the devlog's CC BY-NC-SA 4.0 material.
- `static/img/technical-morning-*.png`: three matching night, dawn and evening farm illustrations showing the clock and crop growth through a day, generated with OpenAI image generation on 21 December 2026 at @DunderGG's request. They are included in the devlog's CC BY-NC-SA 4.0 material.
- `static/img/technical-persistence-*.png`: four matching farm workshop illustrations showing the bag registering, a save being written, the newest readable save being chosen, and inventory being restored, generated with OpenAI image generation on 22 December 2026 at @DunderGG's request. They are included in the devlog's CC BY-NC-SA 4.0 material.

The game itself is licensed separately; see the game repository's [LICENSING.md](https://github.com/DunderGG/ProjectVestige/blob/main/LICENSING.md) and [CREDITS.md](https://github.com/DunderGG/ProjectVestige/blob/main/CREDITS.md).

## Third-party

Every piece of third-party material in the repository is listed here with its source and license. Format: `path`: what it is, by whom, source link, license. None of it is under CC BY-NC-SA.

- Built with [Hugo](https://gohugo.io/). Hugo is a tool, so its license doesn't apply to the site it builds.
- `static/fonts/caveat-500.woff2`: the handwriting font on the postcards, [Caveat](https://github.com/googlefonts/caveat) by The Caveat Project Authors, under the [SIL Open Font License 1.1](static/fonts/Caveat-OFL.txt) (the license travels with the font in `static/fonts/Caveat-OFL.txt`).
- `static/img/paper-ad.jpg`: paper texture under the in-world ads, made from [Paper 005](https://ambientcg.com/view?id=Paper005) by [ambientCG](https://ambientcg.com), [CC0 1.0](https://docs.ambientcg.com/license/).
- `static/img/paper-postcard.jpg`: paper texture under the postcards, made from [Paper 006](https://ambientcg.com/view?id=Paper006) by [ambientCG](https://ambientcg.com), [CC0 1.0](https://docs.ambientcg.com/license/).

For both paper textures, the colour map was combined with the normal map's shading and turned into a light, warm detail map that the stylesheet multiplies over the paper colour.

Drawn for the devlog, not third-party: the background `assets/img/bg-dawn.svg`, the age stains `static/img/paper-blotch.svg` (an SVG noise filter), and the coffee ring and plum stain on the kitchen printout, `static/img/coffee-ring.png` and `static/img/plum-stain.png` (drawn by `tools/stains.py`).
