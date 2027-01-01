# Publishing the devlog

How posts get from a draft to dunder.gg. For the maintainer and the agents.

## How a post gets out

1. Once a week, the `vestige-devlog-editor` agent drafts a post from the game's commits since the last one: `content/posts/<date>-<slug>/index.md`, with `draft: true`, plus screenshots in the same folder. It also refreshes the technical page (see "Refresh the technical page" below) and checks that the About page is still true.
   A post takes about three topics; the rest go into [`TOPICS.md`](TOPICS.md) for a slow week.
2. The writer checks it for spoilers and lore mistakes (it lists problems, it doesn't rewrite), and the editor fixes them.
3. You read and edit it. To preview, run `hugo server -D -F` and open http://localhost:1313/vestige/.
4. To publish, delete the `draft: true` line, commit and push. GitHub Actions builds the site and uploads it to Inleed over FTPS (see the Actions tab; the upload uses `lftp`). A post dated in the future waits until a push after that date.

In-world pieces: every post (never announced as a series) ends with a short piece of fiction from the game's world, set in the post's front matter:

```yaml
inworld:
  voice: who-wrote-it  # never shown on the site, see below
  kind: postcard  # postcard by default. Also supports notice, service-tag, form, transmission, photographs and kitchen-printout.
  header: "A postcard with no address, held at the post office for collection."
  text: |
    A few short lines, in Markdown.
  stamp: "18:20. Haze thinning."
```

A transmission or notice can carry a sound clip of the piece read aloud: put the MP3 in the post's folder and add `audio: clip.mp3` to the block; the card shows it on an old field receiver above the text (the build stops if the file is missing or isn't MP3). Name the file for what it is (`late-transmission.mp3`), never for the voice. Clips for an unnamed speaker are made with their locked voice profile in the game repository (`Tools/voice_lines.py`, `Docs/VoiceActing.md` section 17), with any radio sound added at export.

Use `service-tag` for an equipment inspection tag. Put the equipment name first and the stamped result last, each as a separate bold paragraph. In a `form`, **bold** marks typed-in blanks and *italics* marks pencil.

Use `kitchen-printout` for a kitchen machine's record on banded printer paper: a **bold** first line as the heading, then one short entry per paragraph, each on its own band.

For `stamp`, use a 24-hour time and the weather on a postcard or a transmission. On a notice, form, service tag or printout, use a short printed line such as a page number or print code.

The `header` is a short in-world description of what the piece is, with no label saying it is fiction: the card styling under the sign-off already sets it apart. The devlog editor never writes these. The writer (`../ProjectVestige/.claude/agents/vestige-writer.md`) writes each one under the rules in `../ProjectVestige/Docs/Spoilers/Devlog.md`, and you approve each piece before it goes out. A piece never looks like an earlier one: look at all the earlier posts, and bring a `kind` back only with paper, colours and layout that are clearly different at a glance. The best ones tell of something that was and is no longer, written by or for one of the characters or made by one of the world's companies. The voice changes from post to post: unsigned postcards, old ads, notices, short intercepted transmissions, and characters the game already shows. A piece never names or introduces anyone a player hasn't met yet; an unseen writer or speaker stays unnamed and unexplained. Without the field, nothing is shown.

The `voice` says who wrote the piece: the character's name in lower case, or, for a printed piece with no character behind it, the brand or source that printed it (`sure-sprout`). It is for you and the agents only, to keep each voice consistent and to make sure two posts in a row don't share one. The writer sets it and reads that voice's sheet before writing: a character's in `../ProjectVestige/Docs/Spoilers/Characters/`, a brand's in `../ProjectVestige/Docs/Spoilers/Brands.md`. A brand gets its entry there before its first piece. No layout reads it, so it is never on the site, in the RSS feed or in the page metadata (checked on 2026-11-28 by building with and without it: the output was identical). It is visible on GitHub, since this repository is public; the sheets it points to are public in the game repository too. To list the pieces by voice, run this in the repository folder (PowerShell):

```powershell
Select-String -Path content\posts\*\index.md -Pattern '^\s+voice:\s*(\S+)' | ForEach-Object { '{0,-14} {1}' -f $_.Matches[0].Groups[1].Value, (Split-Path (Split-Path $_.Path) -Leaf) } | Sort-Object
```

or in Git Bash: `grep -H '^  voice:' content/posts/*/index.md | sed -E 's#^content/posts/([^/]+)/index\.md: +voice: *([^[:space:]]+).*#\2 \1#' | sort`. If a layout ever uses `.Params.inworld` as a whole (`jsonify`, a loop over its keys, a JSON output format), check again that `voice` stays out.

Screenshots: drop them in the post's folder as PNG or JPEG, any size. Write `![What the picture shows](shot.png "Caption")` in the text. The site makes 1600 px WebP copies, and only those get uploaded.

Sound clips: drop an MP3 in the post's folder and write `{{< audio src="clip.mp3" caption="What you hear" >}}` on its own line. The browser's own player plays it; the caption is required, and the build stops on a missing file, a missing caption or a file that isn't MP3. Keep a clip to 5 to 20 seconds at 128 kbps (under about 350 KB), loudness about -16 LUFS with peaks under -1 dBTP; with FFmpeg: `ffmpeg -i in.wav -t 20 -af "afade=t=out:st=18:d=2,loudnorm=I=-16:TP=-1" -ar 44100 -c:a libmp3lame -b:a 128k clip.mp3`. A voice line can run to its natural end, up to about 30 seconds: leave out `-t 20` and the fade. A clip works best when it is worth hearing on its own (ambience, music, a character's voice line); a short effect means little without the action it goes with. Voice lines are usually story, so a clip whose caption has a `Spoiler:` line stays out of posts, like a screenshot. RSS readers usually don't show the player. For an in-world sound in the body of a post (a recording, a broadcast), `{{< radio src="clip.mp3" caption="What you hear" >}}` plays it on the same field receiver instead of the browser's player (`layouts/_partials/radio.html`, `assets/js/radio.js`); without JavaScript the browser's player shows instead.

## When posts go out

Every Friday. The draft is ready by the Wednesday before, so there are two days to read it and approve the in-world piece. A post is dated its Friday, and its `covers_until` is the last game commit it covers, so the next draft starts from there. If a week has little a player would notice, take a topic or two from [`TOPICS.md`](TOPICS.md), after checking that its facts and pictures are still true. If there is nothing worth telling there either, skip the week rather than pad it; the next post just covers two weeks.

## Setup (once)

- Repository secrets (Settings > Secrets and variables > Actions): `FTP_SERVER` (`ns7.inleed.net`, the name on Inleed's certificate), `FTP_USERNAME` and `FTP_PASSWORD`, for the FTP account that only reaches the `vestige` folder (`public_html/vestige`).
- Optional, for previews on Windows: `winget install -e --id Hugo.Hugo` (Hugo 0.172.3 or later).

## Refresh the technical page

The `vestige-devlog-editor` does this with every weekly post, so the page and the post go out together. It needs Node.js 20 or later and the game in the sibling folder `ProjectVestige`. From the devlog root:

```sh
node tools/technical.mjs
```

It counts everything from the game's `origin/main`, so push the game first if the week's work should show. It does two things:

- **Numbers:** it rewrites `data/architecture.json` (the folder map), `data/growth.json` (lines of code per week) and `data/tests.json` (test counts). Every week in the growth chart needs a sentence in `data/growth_notes.yaml` saying what arrived on the farm, and the site doesn't build without one. The newest week is counted before it's over, so next time its sentence may need a change too.
- **Text:** it lists the files the page explains that changed since its text was last checked. Read those changes, correct the text and the line numbers in the code links, then set `checked` in `content/technical/index.md` to the commit it prints. The links open that commit, so they keep pointing at the right lines in between.

If a folder joins the map or changes its job, update its summary in `content/technical/index.md`.

Some things on the page have a date and stay as they are: the benchmarks, the two early changes and the November test counts. Add a benchmark when `Docs/PerformanceBaseline.md` in the game repository has a new run worth showing, and change the voice samples when a voice changes.

Preview the page with `hugo server`. Hugo builds it from the committed files in `data/`, so a site build requires only Hugo.

## Where things are

| Path | What |
|---|---|
| `content/posts/` | The posts, one folder each |
| `layouts/`, `assets/css/main.css`, `assets/img/` | The page layout, style and background |
| `TOPICS.md` | Topics kept for a slow week; not part of the site |
| `content/about/` | The "About the game" page |
| `.github/workflows/deploy.yml` | Build and upload |
| `.claude/agents/` | The devlog editor and promoter agents |
| `promotion/` | Sites, their rules, and the log of posts elsewhere |
| `inbox/` | Screenshots and sound clips for the next post: game sessions drop `<date>-<slug>.png` or `<date>-<slug>.mp3` with a `.txt` caption beside it; a caption's second line `Spoiler: ...` means the shot or clip can't be used as it is |
