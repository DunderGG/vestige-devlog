# Project Vestige Devlog

Project Vestige is a cozy farming and life sim set in a retro-futuristic world run by robots. DunderGG is developing it in Unreal Engine 5 and shares progress through devlog posts, screenshots and notes on how the game's systems take shape.

**[Read the devlog](https://dunder.gg/vestige/)** · [Follow via RSS](https://dunder.gg/vestige/index.xml) · [Explore the game repository](https://github.com/DunderGG/ProjectVestige)

> [!CAUTION]
> **Story spoilers in the source files.** The published devlog is spoiler-free. Post metadata and maintainer notes can reveal story and character details.

## About this repository

This repository contains the source for the devlog website. [Hugo](https://gohugo.io/) builds the site from Markdown posts and custom templates. Each post has a folder under [`content/posts/`](content/posts/) for its Markdown and any screenshots or audio clips.

## Preview locally

Install the standard edition of Hugo 0.172.3 or later and run the following command from the repository root.

```sh
hugo server -D -F
```

Open [http://localhost:1313/vestige/](http://localhost:1313/vestige/) to preview the site, including drafts and future-dated posts. The [publishing guide](PUBLISHING.md) covers the maintainer workflow.

## Feedback

- Report a problem with the site or a correction to a post in the [devlog issue tracker](https://github.com/DunderGG/vestige-devlog/issues).
- Share game feedback or report a gameplay bug in the [Project Vestige issue tracker](https://github.com/DunderGG/ProjectVestige/issues).

## License and credits

The devlog's posts, screenshots and site code are licensed under [CC BY-NC-SA 4.0](LICENSE). See [Credits](CREDITS.md) for attribution and third-party licenses.
