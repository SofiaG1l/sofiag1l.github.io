# Sofia Gil-Clavel's website

**AI disclosure** This is my new website! The first template was created by [Claude](https://claude.ai) (Anthropic) using the prompt:

> "Hi Claude. This is my current personal website: https://www.sofiagilclavel.com/. As you can see, it is kind of simple and outdated. Could you make some suggestions to improve it? It would be great if you can draft/build a new website with all your feedback. Feel free to build it using Hugo. This way you can show me some screenshots of it."

This guide shows where everything is and how to change it. The site is built with [Hugo](https://gohugo.io/), which turns the text files in this folder into web pages.

**I want to…**

- [Preview the site on my computer](#preview-the-site)
- [Find the file behind a page](#where-everything-is)
- [Change my photo, role, email or links](#change-your-details)
- [Add a publication](#add-a-publication)
- [Write a post](#write-a-post)
- [Add a research project](#add-a-research-project)
- [Update teaching or the CV](#update-teaching-or-the-cv)
- [Change the categories](#change-the-categories)
- [Change the logo or browser tab icon](#change-the-logo)
- [Change the header or footer](#change-the-header-or-footer)
- [Credit an image](#credit-images)
- [Change the colours](#change-the-colours)
- [Publish my changes](#publish-your-changes)
- [Fix a problem](#if-something-goes-wrong)

## How it works

You only edit text files and add images. Hugo does the rest.

```mermaid
flowchart LR
    A["You edit a file"] --> B["Preview it with<br>hugo server"]
    B --> C{"Happy with it?"}
    C -- No --> A
    C -- Yes --> D["Push to GitHub"]
    D --> E["The website updates"]
```

## Preview the site

1. [Install Hugo](https://gohugo.io/installation/). Choose the **extended** edition. This site was made with version 0.172.2.
2. Open a terminal in this folder, the one that contains `hugo.toml`.
3. Run:

   ```
   hugo server -D
   ```

4. Open <http://localhost:1313>. The page refreshes each time you save a file.

`-D` also shows drafts. Press `Ctrl+C` in the terminal to stop.

## Where everything is

Most changes happen in three places: `content`, `data` and `hugo.toml`.

```mermaid
flowchart LR
    subgraph files["What you edit"]
        T["hugo.toml"]
        S["static/logo.svg"]
        H["content/_index.md"]
        R["content/research/"]
        P["data/publications.yaml"]
        TE["content/teaching/_index.md"]
        W["content/writing/"]
        CV["content/cv/_index.md"]
    end
    subgraph pages["What visitors see"]
        ALL["Logo, menu, email and<br>profile links on every page"]
        HP["Home"]
        RP["Research"]
        PP["Publications"]
        TP["Teaching"]
        WP["Writing"]
        CP["CV"]
    end
    T --> ALL
    S --> ALL
    H --> HP
    R --> RP
    R --> HP
    R --> PP
    P --> PP
    P --> HP
    TE --> TP
    W --> WP
    CV --> CP
```

### The folders

```
sofia-website/
├── hugo.toml               Photo, email, profile links and menu
├── content/                The text of each page
│   ├── _index.md           Home: your role and introduction
│   ├── research/           One file per project, with its picture
│   ├── publications/       Only the page title
│   ├── teaching/           Courses, workshops and lectures
│   ├── writing/            One folder per post
│   ├── cv/                 Positions, education and grants
│   └── contact/            The introduction on the contact page
├── data/
│   ├── publications.yaml   Publications without a research project
│   └── categories.yaml     The categories used across the site
├── archetypes/             Templates for new posts and projects
├── assets/
│   ├── images/             Your portrait photo
│   ├── css/                Colours and layout, mostly in main.css
│   └── js/                 The category and language buttons
├── static/                 Files copied as they are
│   ├── logo.svg            The logo in the header
│   ├── favicon.svg         The icon in the browser tab
│   ├── Files/              Your CV files (create it if it isn't there)
│   └── fonts/              The font and its licence
├── layouts/                How pages are put together; rarely needs changing
│   └── baseof.html         The header and footer of every page
└── docs/                   The picture used in this guide
```

### The home page, part by part

<img src="docs/home-page-map.png" alt="The home page with its eleven parts numbered from top to bottom" width="450">

| | Part | Where to change it |
| --- | --- | --- |
| 1 | Logo and name | `static/logo.svg` for the logo, `layouts/baseof.html` for the name |
| 2 | Menu | `hugo.toml` |
| 3 | Role and introduction | `content/_index.md` |
| 4 | Photo | `assets/images/` and `hugo.toml` |
| 5 | Profile links | `hugo.toml` |
| 6 | Current projects | Projects in `content/research/` with `featured: true` |
| 7 | Timeline | Drawn from the publications in `content/research/` and `data/publications.yaml` |
| 8 | Selected publications | [Publications](#add-a-publication) with `selected: true` |
| 9 | Symposium | `layouts/home.html`, in the part that starts with `<section class="event">` |
| 10 | Email | `hugo.toml` |
| 11 | Copyright and image credit | `layouts/baseof.html`, near the end |

## Two things to know before you edit

**Many files start with settings between two `---` lines.** The text of the page goes below them. Keep both lines.

```yaml
---
title: My page
blurb: A short summary.
---
The text of the page starts here.
```

**Settings are picky about punctuation.** Keep the spaces at the start of each line. If a value contains a colon followed by a space, put it in double quotes: `title: "Climate: a short guide"`.

In the text itself you can use Markdown:

| To get | Write |
| --- | --- |
| **Bold** | `**Bold**` |
| *Italics* | `*Italics*` |
| [A link](https://example.org) | `[A link](https://example.org)` |
| A heading | `## A heading` |
| A list item | `- A list item` |

## Change your details

**Photo**

1. Put the photo in `assets/images/`, for example `portrait.jpg`. It is cropped to a slightly tall rectangle, keeping the centre, so 960 x 1120 pixels or larger is best.
2. In `hugo.toml`, change `portrait = ""` to `portrait = "images/portrait.jpg"`.

The flower illustration disappears once the photo is set.

**Email and profile links:** edit the addresses under `[params]` in `hugo.toml`.

**Role and introduction:** edit `role` and `intro` in `content/_index.md`.

## Add a publication

You only need to enter a publication once. There are two places to do it, and both lead to the same pages:

```mermaid
flowchart LR
    A["A research project<br>content/research/my-project.md"] --> L["One list, without repeats"]
    B["Everything else<br>data/publications.yaml"] --> L
    L --> P["Publications page"]
    L --> T["Home page timeline"]
    L --> S["Selected publications<br>on the home page"]
```

**If the publication has a research project,** add it to the settings of the project's `.md` file, above the closing `---`:

```yaml
publications:
  - title: "Title of the paper"
    year: 2027
    kind: Article
    lead: true
    authors: "**Gil-Clavel, S.**, & Author, B."
    venue: "Name of the journal, 12(3), 45–67"
    url: "https://doi.org/10.xxxx/xxxxx"
```

For a second publication, repeat the lines from `- title` to `url` below the first one. The publication appears on the site once the project says `draft: false`.

**If it doesn't,** open `data/publications.yaml` and add the same lines to the list, without the `publications:` line and starting at the edge of the page. There, `categories` is required:

```yaml
- title: "Title of the paper"
  year: 2027
  categories: [Climate, Methods]
```

| Setting | What it does |
| --- | --- |
| `year` | Required. Places the publication on the timeline and in the list. |
| `categories` | The first one decides the row on the timeline. In a project, you can leave it out to use the project's own categories. |
| `kind` | The type, such as `Article`, `Dataset` or `Book chapter`. `Working paper` and `Preprint` get a dashed dot on the timeline. |
| `lead: true` | Shows a filled dot on the timeline. Leave the line out if you are a co-author. |
| `selected: true` | Shows the publication on the home page. Leave the line out if you don't want that. |

**When a working paper is published,** update the same entry with the new `year`, `kind`, `venue` and `url`. Its dot then changes to a normal one, and the paper isn't listed twice.

If the same publication is in both places, it is shown once and the project's version is used.

## Write a post

```mermaid
flowchart TD
    A{"What are you writing?"}
    A -- "An opinion or explanation" --> B["essay"]
    A -- "A how-to with code" --> C["tutorial"]
    A -- "A recap of an event" --> D["event"]
    B --> E["Create the post with<br>hugo new content"]
    C --> E
    D --> E
    E --> F["Write the text in index.md"]
    F --> G["Add thumbnail.jpg<br>to the same folder"]
    G --> H["Change draft: true<br>to draft: false"]
```

1. Create the post. Replace `essay` with `tutorial` or `event` if you need to, and `my-new-post` with a short name. The name becomes the web address.

   ```
   hugo new content --kind essay writing/my-new-post
   ```

2. Open `content/writing/my-new-post/index.md`, fill in the settings and replace the example text.
3. Put a thumbnail in the same folder. Name it `thumbnail.jpg` (`.png`, `.webp` and `.svg` also work). It is cropped to fit, keeping the centre, so 1600 x 1000 pixels or larger is best. Without one, the post gets a flower tile. You can also [use an image from the web](#use-an-image-from-the-web).
4. Preview it with `hugo server -D`.
5. When it's ready, change `draft: true` to `draft: false`.

### Use an image from the web

In the settings of the post, add a `thumbnail` line with the address of the image:

```yaml
thumbnail: https://example.org/photo.jpg
thumbnail_alt: "What the picture shows"
```

- **Use the address of the image, not of the page it's on.** Right-click the image and choose **Copy image address**. It often ends in `.jpg`, `.png` or `.webp`.
- Hugo downloads the image when it builds the site, then crops and resizes it like any other thumbnail. If the download is blocked, the page links to the original image instead.
- This line is used instead of any `thumbnail.jpg` in the folder. To go back to your own file, delete the line.
- Check the licence and [credit the image](#credit-images).

Research projects work the same way. See [Add a research project](#add-a-research-project).

### Leave out the thumbnail

To show a post or research project without a picture, write this in its settings:

```yaml
thumbnail: none
```

Its card then shows only the text, and its page opens without a picture. This works even if there is a `thumbnail.jpg` in the folder or an `art` line in the settings. To bring the picture back, delete the line.

### Pictures, languages and older posts

**Pictures inside a post:** put the image in the post's folder and write:

```markdown
![What the picture shows](map.jpg "The caption, with its source")
```

**Language:** use `languages: [en]`, `[es]`, `[nl]` or a combination such as `[en, es]`, with the main language first.

**Two languages with a button:** a post shows an **English | Español** button when its folder has a text in each language.

```
content/writing/my-new-post/
├── index.md        The main text, with the date, categories and draft setting
├── es.md           The Spanish translation
└── thumbnail.jpg   Shared by both
```

1. In `index.md`, set the main language, for example `languages: [en]`.
2. In the same folder, create a text file called `es.md`, paste this in and fill it in:

   ```yaml
   ---
   title: "El título en español"
   blurb: "El resumen en español."
   ---
   El texto en español.
   ```

For a tutorial or event, also copy `toc` and `facts` from `index.md` into `es.md` and translate them.

If the main text is in Spanish, set `languages: [es]` and name the translation `en.md`. To link straight to a translation, add `?lang=es` or `?lang=en` to the post's address.

**The four older posts** are listed on the Writing page but still open at their old addresses. To move one into this site, open its `index.md`, delete the `external` and `build` lines, and paste the text below the second `---`.

## Add a research project

Research works like Writing: each project has a thumbnail, categories and a page of its own. The difference is that a project can be a single file.

1. Create it. Replace `my-project` with a short name, which becomes the web address.

   ```
   hugo new content research/my-project.md
   ```

2. Open `content/research/my-project.md` and fill it in.
3. [Choose a thumbnail](#choose-a-project-thumbnail).
4. Change `draft: true` to `draft: false`.

| Setting | What it does |
| --- | --- |
| `thumbnail` | The picture: a web address, the name of an image file, or `none` for no picture |
| `thumbnail_alt` | A description of the picture for people who can't see it |
| `status` | The label under the summary, such as `Current` or `2022–2024` |
| `weight` | The position in the list; 1 is first |
| `featured: true` | Also shows the project on the home page |
| `facts` | The details beside the text, such as role and funding |
| `publications` | Papers from the project, for the timeline and the Publications page. See [Add a publication](#add-a-publication). |

When a project ends, change its `status` to the years it ran and set `featured` to `false`.

### Choose a project thumbnail

Add one of these lines to the settings at the top of the project's `.md` file:

```yaml
# An image from the web
thumbnail: https://example.org/photo.jpg

# Or an image saved in content/research/, next to the .md file
thumbnail: photo.jpg
```

If there is no `thumbnail` line, the site looks for a picture in this order:

```mermaid
flowchart TD
    A{"Is there a thumbnail line<br>in the settings?"}
    A -- "Yes" --> B["That image, or no<br>picture if it says none"]
    A -- "No" --> C{"Is there an image with the<br>same name as the .md file?"}
    C -- "Yes, such as optima.svg<br>next to optima.md" --> D["That image"]
    C -- "No" --> E{"Is there an art line<br>in the settings?"}
    E -- "Yes" --> F["That drawing"]
    E -- "No" --> G["The flower tile"]
```

So to replace a drawing, you only need to add a `thumbnail` line. You don't have to delete anything.

### A project in two languages

A project can have the **English | Español** button too, but it then needs a folder, like a post:

```
content/research/my-project/
├── index.md        The main text
├── es.md           The Spanish translation
└── thumbnail.jpg   Shared by both
```

To start a new one, run `hugo new content --kind project research/my-project`. To convert an existing project, create a folder with the same name, move the `.md` file into it and rename it `index.md`. Its web address stays the same. Then add `es.md` as described in [Pictures, languages and older posts](#pictures-languages-and-older-posts). You can also translate `status` and `facts` there.

## Update teaching or the CV

**Teaching:** open `content/teaching/_index.md`, copy an item under the right group and edit it. The `url` line is optional.

```yaml
      - title: Name of the course
        url: https://example.org
        details: Bachelor, Vrije Universiteit Amsterdam, 2027
        categories: [Methods]
```

**CV page:** open `content/cv/_index.md`. Each line has a date, a title and a place or detail:

```yaml
  - [2024–now, "Researcher, research engineer and lab manager", "Societal Analytics Lab, Vrije Universiteit Amsterdam"]
```

**CV files:** put the PDFs in `static/Files/` with these exact names, creating the folder if it isn't there:

- `GilClavel_CVfull_en.pdf`
- `GilClavel_CVshort_en.pdf`

To update a CV, replace the file and keep its name.

## Change the categories

Research, Publications, Teaching and Writing share one list, `data/categories.yaml`.

```mermaid
flowchart TD
    C["data/categories.yaml"]
    C --> R["Research"]
    C --> P["Publications"]
    C --> T["Teaching"]
    C --> W["Writing"]
    P --> H["Home page timeline"]
```

- **Use a category:** write its name in the item, such as `categories: [Climate, Methods]`. Put the main one first.
- **Add a category:** add a line to `data/categories.yaml` with a short `id` and a `name`. Its button appears in a section once something there uses it.
- **Rename a category:** change the `name` in `data/categories.yaml`, then in every item that uses it. Leave the `id` as it is, so that existing links keep working.

If a name doesn't match the list, Hugo stops and tells you which item to fix.

## Change the logo

The logo appears in the header, and a second file sets the icon in the browser tab.

```mermaid
flowchart LR
    A["Your new logo<br>as an SVG file"] --> B["static/logo.svg"]
    A --> C["static/favicon.svg"]
    B --> D["Header of every page"]
    C --> E["Browser tab"]
```

1. Save the new logo as `logo.svg` and use it to replace `static/logo.svg`.
2. Save a copy as `favicon.svg` and use it to replace `static/favicon.svg`. The icon is tiny, so a simpler version with few details works best.
3. If somebody else made the logo, or it was made with AI, update the credit in the footer.

The logo is scaled to fit, so any size works, but roughly square shapes look best. The header is white, so avoid very pale logos.

**To use a PNG instead,** put `logo.png` in `static/` and change `logo.svg` to `logo.png` in `layouts/baseof.html`.

## Change the header or footer

Both are in `layouts/baseof.html`, so one change applies to every page.

| To change | Look for |
| --- | --- |
| The name beside the logo | `Sofia Gil-Clavel</a>` |
| The department in the footer | `Communication Science Department` |
| The copyright and image credit | `©`, near the end of the file |

The menu is set in `hugo.toml`, in the blocks that start with `[[menus.main]]`. The one with the lowest `weight` comes first.

**The header stays at the top while people scroll.** This is set at the end of `assets/css/main.css`, below the comment that starts with "Header". To let it scroll away instead, change `position:sticky` to `position:static` there.

## Credit images

**The site's own illustrations** were made with Claude, and the footer says so. The font doesn't need a visible credit, but keep its licence file, `static/fonts/LICENSE.txt`.

**Other people's images:** check that the licence allows your use, then give the title, creator, source and licence in the caption:

```markdown
![A dry river bed](river.jpg "[River in summer](https://example.org) by Name Surname, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped from the original.")
```

- Mention any changes you made, such as cropping.
- If you can't find a licence, ask for permission first.
- Thumbnails have no caption, so credit them at the end of the post.

## Change the colours

The main colours are at the top of `assets/css/main.css`, on the line that starts with `:root`:

| Name | Used for |
| --- | --- |
| `--ink` | Text, the timeline background and the footer |
| `--pink` | Links, buttons and category labels |
| `--apricot` | The symposium section |
| `--soft` | Dates and other secondary text |

The logo and illustrations have their own colours, so they don't change with these.

## Publish your changes

### The first time

The old site was built with Jekyll, so GitHub needs to be told once that this one uses Hugo.

1. Keep a copy of the old site, for example in a branch called `old-site`.
2. Replace the files on the `master` branch with the contents of this folder. `hugo.toml` should be at the top level.
3. In the repository, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
4. In the **Actions** tab, choose **New workflow**, search for "Hugo" and select **Configure**. Check that the branch is `master` and that `HUGO_VERSION` is `0.172.2`, then commit.
5. When the run in **Actions** turns green, open the site. In **Settings > Pages**, check that the custom domain is still `www.sofiagilclavel.com`.

Before you switch, make sure that:

- [ ] your photo and logo are in place
- [ ] both CV files are in `static/Files/`
- [ ] the four older posts have been moved, because their old addresses will stop working

The old addresses `/about/`, `/categories/` and `/CVs/` already lead to Publications, Writing and CV.

### After that

```mermaid
flowchart LR
    A["Save your changes"] --> B["Commit and push<br>to master"]
    B --> C["GitHub builds the site"]
    C --> D{"Green tick<br>in Actions?"}
    D -- Yes --> E["The site is updated"]
    D -- No --> F["Open the run<br>and read the error"]
```

For a small fix, you can also edit a file on github.com: open it, select the pencil, make the change and commit.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| A new post or project is missing | Check that it says `draft: false` and that its date isn't in the future. |
| `Unknown category` | Fix the spelling in the item named in the message, or add the category to `data/categories.yaml`. |
| An error that mentions `yaml` | Look at the line named in the message. A missing quote, or missing spaces at the start of a line, is the usual cause. |
| The flower shows instead of your photo | Check that `portrait` in `hugo.toml` matches the file name exactly, including capital letters. |
| The flower shows instead of a thumbnail | For your own file, check that the name matches exactly and that the file is in the post's folder or, for a project, next to its `.md` file. For a web image, check that the address opens only the image. Hugo also shows a warning that names the post or project. |
| The site still looks old after publishing | Wait a few minutes, then reload the page. |
| The browser tab still shows the old icon | Browsers keep icons for a while. Open the site in a private window to check the new one. |
| The logo is missing | Check that the file is in `static/` and is called exactly `logo.svg`. |

If you get stuck, undo your last change and preview again.

---

The font is Archivo, by the Archivo Project Authors, under the SIL Open Font License (`static/fonts/LICENSE.txt`).
