# Project Vestige devlog

News from the development of **[Project Vestige](https://github.com/DunderGG/ProjectVestige)**, an open-source cozy farming life sim in a retro-futuristic world run by robots, made by one developer in Unreal Engine 5.

📰 **Read it at [dunder.gg/vestige-devlog](https://dunder.gg/vestige-devlog/)**, or follow the [RSS feed](https://dunder.gg/vestige-devlog/index.xml).

## What's here

This repository is the source of the devlog site. A new post comes out about once a week, showing what changed in the game: new features, screenshots and what's still rough. Each post is a Markdown file in [`content/posts/`](content/posts/), with its screenshots next to it.

The game itself, its code, art and design documents live in the [ProjectVestige](https://github.com/DunderGG/ProjectVestige) repository.

## How it's built

- [Hugo](https://gohugo.io/) turns the Markdown posts into a static site, with a small custom layout in [`layouts/`](layouts/) over a dawn landscape drawn in the game's palette.
- A [GitHub Actions workflow](.github/workflows/deploy.yml) builds the site on every push to `main` and uploads it over FTPS.
- Posts are drafted by AI agents from the game's change history and edited and approved by a human before they go out. Crafted by robots, verified by humans.

To preview the site locally, install Hugo (extended) and run `hugo server`, then open http://localhost:1313/vestige-devlog/.

## Feedback

Spotted a mistake in a post? Open an issue here. Questions or ideas about the game itself belong in the [game's repository](https://github.com/DunderGG/ProjectVestige/issues).

## License

The posts, screenshots and site code in this repository are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (full text in [`LICENSE`](LICENSE)). Please credit "DunderGG / Project Vestige devlog".

The handwriting font on the postcards, [Caveat](https://github.com/googlefonts/caveat) by The Caveat Project Authors, is under the [SIL Open Font License 1.1](static/fonts/Caveat-OFL.txt), not CC BY-NC-SA.

The paper textures under the in-world pieces are made from [Paper 005](https://ambientcg.com/view?id=Paper005) and [Paper 006](https://ambientcg.com/view?id=Paper006) by [ambientCG](https://ambientcg.com), released under [CC0 1.0](https://docs.ambientcg.com/license/) (details in [`static/img/paper-textures-CREDITS.txt`](static/img/paper-textures-CREDITS.txt)).

The game itself is licensed separately; see the game repository's [LICENSING.md](https://github.com/DunderGG/ProjectVestige/blob/main/LICENSING.md).
