# Project Vestige devlog

News from the development of **[Project Vestige](https://github.com/DunderGG/ProjectVestige)**, an open-source cozy farming life sim in a retro-futuristic world run by robots, made by one developer in Unreal Engine 5.

> [!CAUTION]
> **Story spoilers in this repository.** The devlog site is spoiler-free, but its source here is not. The posts' front matter and the agents' instructions carry notes about the story and its characters, and they point into the game's spoiler documents. If you want to find out the story by playing, read the posts on the [site](https://dunder.gg/vestige/) and stop reading this repository here.

📰 **Read it at [dunder.gg/vestige](https://dunder.gg/vestige/)**, or follow the [RSS feed](https://dunder.gg/vestige/index.xml).

## What's here

This repository is the source of the devlog site. A new post comes out about once a week, showing what changed in the game: new features, screenshots and what's still rough. Each post is a Markdown file in [`content/posts/`](content/posts/), with its screenshots next to it.

The game itself, its code, art and design documents live in the [ProjectVestige](https://github.com/DunderGG/ProjectVestige) repository.

## How it's built

- [Hugo](https://gohugo.io/) turns the Markdown posts into a static site, with a small custom layout in [`layouts/`](layouts/) over a dawn landscape drawn in the game's palette.
- A [GitHub Actions workflow](.github/workflows/deploy.yml) builds the site on every push to `main` and uploads it over FTPS.
- Posts are drafted by AI agents from the game's change history and edited and approved by a human before they go out. Crafted by robots, verified by humans.

To preview the site locally, install standard Hugo 0.172.3 or later and run `hugo server -D -F`, then open http://localhost:1313/vestige/.

## Feedback

Spotted a mistake in a post? Open an issue here. Questions or ideas about the game itself belong in the [game's repository](https://github.com/DunderGG/ProjectVestige/issues).

## License

The posts, screenshots and site code are under CC BY-NC-SA 4.0, full text in [`LICENSE`](LICENSE); third-party material and how to credit the devlog are in [`CREDITS.md`](CREDITS.md).

## Refresh the technical page

With Node.js 20+ and the game checked out beside this repository as ProjectVestige, run
`node tools/architecture.mjs` from the devlog root. It reads the local game HEAD without
changing it. Check the revision in `data/architecture.json` before publishing. Review the
folder summaries and architecture status in `content/technical/index.md`, preview with
`hugo server`, and commit the snapshot with the page changes. Hugo builds from the
snapshot alone, so the public site needs neither Node nor the game checkout.
