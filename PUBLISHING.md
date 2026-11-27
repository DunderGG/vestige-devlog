# Publishing the devlog

How posts get from a draft to dunder.gg. For the maintainer and the agents.

## How a post gets out

1. Once a week, the `vestige-devlog-editor` agent drafts a post from the game's commits since the last one: `content/posts/<date>-<slug>/index.md`, with `draft: true`, plus screenshots in the same folder.
2. The writer checks it for spoilers and lore mistakes (it lists problems, it doesn't rewrite), and the editor fixes them.
3. You read and edit it. To preview, run `hugo server -D -F` and open http://localhost:1313/vestige-devlog/.
4. To publish, delete the `draft: true` line, commit and push. GitHub Actions builds the site and uploads it to Inleed over FTPS (see the Actions tab; the upload uses `lftp`). A post dated in the future waits until a push after that date.

In-world pieces: every post (never announced as a series) ends with a short piece of fiction from the game's world, set in the post's front matter:

```yaml
inworld:
  kind: postcard  # or notice (an ad, notice or sign) or transmission; postcard when left out
  header: "A postcard with no address, held at the post office for collection."
  text: |
    A few short lines, in Markdown.
  stamp: "18:20. Haze thinning."
```

The `stamp` is a 24-hour time and the weather on a postcard or a transmission; on a notice it is the printed thing's own small line instead (a catalogue page, a print code), never a time.

The `header` is a short in-world description of what the piece is, with no label saying it is fiction: the card styling under the sign-off already sets it apart. The devlog editor never writes these. The writer (`../ProjectVestige/.claude/agents/vestige-writer.md`) writes each one under the rules in `../ProjectVestige/Docs/Spoilers/Devlog.md`, and you approve each piece before it goes out. The voice changes from post to post: unsigned postcards, old ads, notices, short intercepted transmissions, and characters the game already shows. A piece never names or introduces anyone a player hasn't met yet; an unseen writer or speaker stays unnamed and unexplained. Without the field, nothing is shown.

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
