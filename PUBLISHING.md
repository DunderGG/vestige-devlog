# Publishing the devlog

How posts get from a draft to dunder.gg. For the maintainer and the agents.

## How a post gets out

1. Once a week, the `vestige-devlog-editor` agent drafts a post from the game's commits since the last one: `content/posts/<date>-<slug>/index.md`, with `draft: true`, plus screenshots in the same folder.
2. The writer checks it for spoilers and lore mistakes (it lists problems, it doesn't rewrite), and the editor fixes them.
3. You read and edit it. To preview, run `hugo server -D -F` and open http://localhost:1313/vestige-devlog/.
4. To publish, delete the `draft: true` line, commit and push. GitHub Actions builds the site and uploads it to Inleed over FTPS (see the Actions tab; the upload uses `lftp`). A post dated in the future waits until a push after that date.

Screenshots: drop them in the post's folder as PNG or JPEG, any size. Write `![What the picture shows](shot.png "Caption")` in the text. The site makes 1600 px WebP copies, and only those get uploaded.

## Setup (once)

- Repository secrets (Settings > Secrets and variables > Actions): `FTP_SERVER` (`ns7.inleed.net`, the name on Inleed's certificate), `FTP_USERNAME` and `FTP_PASSWORD`, for the FTP account that only reaches the `vestige-devlog` folder.
- Optional, for previews: `winget install Hugo.Hugo.Extended`.

## Where things are

| Path | What |
|---|---|
| `content/posts/` | The posts, one folder each |
| `layouts/`, `assets/css/main.css`, `assets/img/` | The page layout, style and background |
| `content/about/` | The "About the game" page |
| `.github/workflows/deploy.yml` | Build and upload |
| `.claude/agents/` | The devlog editor and promoter agents |
| `promotion/` | Sites, their rules, and the log of posts elsewhere |
| `inbox/` | Screenshots you want used in the next post |
