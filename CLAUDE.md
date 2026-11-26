# Project Vestige devlog

The devlog of Project Vestige, published at https://dunder.gg/vestige-devlog/. Built with Hugo; posts are Markdown in `content/posts/<YYYY-MM-DD>-<slug>/index.md` with their screenshots beside them.

- The game repository is the sibling folder `../ProjectVestige`. Read it, never change it.
- How publishing works: `PUBLISHING.md`.
- Drafting a post: use the `vestige-devlog-editor` agent. Then run the writer's check: a general-purpose agent told to act as `../ProjectVestige/.claude/agents/vestige-writer.md` and only list spoilers, hints at secrets, lore contradictions and working names used as final in the draft, without rewriting it. The editor fixes what it finds; give the maintainer the findings with the draft. Promotion drafts for other sites: `vestige-promoter`, only after the maintainer has approved a post.
- **Nothing is published without the maintainer.** A post goes live when `draft: true` is removed and the change reaches `main` on GitHub; GitHub Actions then builds and uploads it. Agents never push, deploy, upload or post anywhere.
- Never use anything from `../ProjectVestige/Docs/Spoilers/`, never name other games, and use no AI-made images (`-CGPT` files).
- Commits: author `David Bennehag <david.bennehag@gmail.com>` from his git config, no `Co-Authored-By:`, `Claude-Session:` or other tool attribution, imperative subject.
- Layouts are in `layouts/`, the stylesheet in `assets/css/main.css`. The background is `assets/img/bg-dawn.svg`, drawn for the devlog in the game's palette; text uses system fonts. Only the favicon still comes from the main site (`/img/favicon.ico`). The "About the game" page is `content/about/index.md`.
