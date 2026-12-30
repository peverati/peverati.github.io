---
title:  "GitHub for the group"
layout: archive
permalink: /GitHub/
author_profile: true
comments: false
classes: wide
description: "A step-by-step guide to writing, sharing and commenting on documents with Markdown and GitHub, for a research group."
header:
  og_image: /assets/images/preview.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# How we share documents on GitHub

This guide is for the students in our group. It shows how to write a document, share it and get comments on it. You don't need any experience with GitHub or the command line to start.

## Why GitHub

- **One original.** No more `report_final_v3_new.docx`.
- **Every version is kept.** You can always go back, so you can't really break anything.
- **Comments sit next to the line they are about**, and stay there after the document is finished.
- **It is yours to keep.** You use the same account after you graduate.

## Four words to know

| Word | Meaning |
|---|---|
| Repository | your project folder, with its full history |
| Commit | a saved step, with a short note on what you changed |
| Push and pull | send your commits to GitHub, and get the latest ones from it |
| Pull request | "please read this": the place where a document gets comments |

## Set up once

1. Make a free account on [github.com](https://github.com). Choose a professional user name, because you will keep it.
2. Turn on two-factor sign-in, under Settings > Password and authentication.
3. Send me your user name. I create your private repository in our organization, [PVRT-Research](https://github.com/PVRT-Research), and you get an invitation by email. Accept it.
4. Install [GitHub Desktop](https://desktop.github.com) and sign in.
5. In GitHub Desktop choose File > Clone repository, pick your repository, and choose a folder on your computer. Don't use a folder that OneDrive, iCloud or Dropbox also syncs.
6. Install a text editor. [VS Code](https://code.visualstudio.com) is free and shows a preview of your document.

## Your repository

Everyone uses the same folders:

```
reports/    progress reports and anything I should comment on
notes/      meeting notes, how-to guides, notes on calculations
drafts/     first drafts of papers
thesis/     your thesis, one file per chapter
```

Each folder has its own `figures` folder and `references.bib`. Name files with the date first and no spaces: `2027-01-15-hydrogen-test.md`.

## Every time you work

1. **Pull.** In GitHub Desktop, click Fetch origin, then Pull origin if it appears.
2. **Write** in VS Code, and save.
3. **Commit.** Back in GitHub Desktop, write what you changed in a few words, such as "Add table of energies", and click Commit.
4. **Push.** Click Push origin.

Do this at least once each working day. Notes go straight in like this. Only documents that need comments take the next step.

## Getting comments

1. In GitHub Desktop, choose Branch > New branch **before** you write, and name it after the document, for example `january-report`. A branch is a separate copy to work on.
2. Write, commit and push as usual. The first time, the button says Publish branch.
3. Click Create Pull Request. Your browser opens. Say in one or two sentences what you want me to look at, and add me as a reviewer.
4. I comment on single lines. You get an email.
5. Fix the text on the same branch, commit and push. The pull request updates by itself. Answer each comment, even if only with "done".
6. When we are both happy, click Merge pull request. The document is now part of your main folder. In GitHub Desktop, switch back to the `main` branch and pull.

## Two people, one document

You and I, or you and a co-author, can work on the same file. GitHub puts the changes together by itself when they are in different paragraphs. It cannot do it when two people change the same paragraph: that is a conflict, and somebody has to choose.

- **Each document has one owner**, normally you. The owner writes the text and answers the comments.
- **I mostly comment.** Sometimes I suggest new words in the pull request. If you agree, click Commit suggestion, then pull.
- **If I edit the file myself, I tell you first.** Don't change it until I say I am done, then pull.
- **With a co-author, divide the work by section**, and say who has which one.
- **Pull before you write, and push when you stop.** Short turns make conflicts rare.
- **References have one owner too.** The [Zotero guide](/Zotero/#when-two-people-work-on-the-same-document) explains how to add a paper to somebody else's document.
- **Don't commit the PDF while you are still writing.** Each of us makes it from the same files and gets the same result.

## Writing in Markdown

Our [rule](/PETE-style/#the-rule) is that internal documents are written in Markdown. This is nearly all you need:

```
---
title: "Test of the hydrogen atom"
author: "Your Name"
date: "2027-01-15"
project: "Example project"
status: "draft"
bibliography: references.bib
---

# Summary

Two or three sentences. This becomes the abstract.

# Results

Plain text, *italics*, **bold**, and a citation [@schrodinger1926].

An equation in the line, $E = -Z^2/2n^2$, or on its own:

$$
E_n = -\frac{Z^2}{2n^2}
$$

![The caption goes here.](figures/energies.png)

| State | $E/E_\mathrm{h}$ |
|:------|-----------------:|
| 1s    |          −0.5000 |

: The caption of the table goes here.
```

- **Empty lines** separate paragraphs, and go before and after every list, table and equation.
- **Equations** are written in LaTeX, inside the Markdown file: between `$` signs in the line, or between `$$` signs on their own.
- **Figures** follow [Coulomb6](/Coulomb6/), our figure style. It is better to always save both a PDF and a PNG, with the same name. GitHub shows the PNG, and the PDF goes into the final document. For internal reports, PNG alone is allowed.
- **References** come from Zotero. Export them as `references.bib`, and write the citation keys in the text, like `[@schrodinger1926]`. The numbers and the list are made for you. The [Zotero guide](/Zotero/) shows how to set it up.

GitHub shows the text, equations, tables and figures when you open the file. A few things look unfinished there, such as citations and captions. They come out right in the PDF.

## Making a PDF, Word or LaTeX file

Download the [document kit](/assets/pete-style/pete-documents.zip), unzip it into your home folder, and follow its `README.md` to install what it needs. Then open a terminal in the folder of your document and type (on Windows, `python` instead of `python3`):

```
python3 ~/pete-documents/convert.py 2027-01-15-hydrogen-test.md
```

You get one column, which is right for internal documents. For work close to publication, or for co-workers, write `columns: 2` at the top of the file. Longer documents then get numbered sections. [See all versions](/PETE-style/#one-column-or-two).

Your thesis works the same way: copy the `thesis` folder from the kit, and [keep it in Markdown to the end](/PETE-style/#theses). Send me one chapter at a time as a pull request.

Never edit the PDF, Word or LaTeX version of an internal document. Change the `.md` file and convert it again.

## What never goes on GitHub

- Passwords, keys and access codes
- Grades, student records and personal data
- Other people's unpublished data or manuscripts, unless they agreed
- PDFs of published papers
- Big files. GitHub refuses files over 100 MB. Keep large outputs where you ran the calculation, and write down where they are.

Private does not mean secret, and deleting a file does not remove it from the history. If something went in by mistake, tell me right away.

## When something goes wrong

| What you see | What to do |
|---|---|
| Push is refused | Someone changed the file on GitHub. Pull first, then push. |
| "Conflict" | Two people changed the same lines. Open the file, keep the right version, delete the lines with `<<<<`, `====` and `>>>>`, then commit. |
| You wrote on `main` instead of a branch | If you have not committed yet, make the branch now. GitHub Desktop offers to bring your changes along. |
| You want an old version back | In GitHub Desktop, open History, right-click the commit and choose Revert changes in commit. |
| The figure does not show | Check the name and the folder. Capital letters count. |
| The PDF is not made | Read the last lines in the terminal. Usually it is a missing `$` or a missing file. |

Still stuck after 15 minutes? [Write to me](mailto:rpeverati@fit.edu) with a screenshot.

## Ready for more?

GitHub Desktop is all you need for our work. If you like the terminal, or you work on a remote computer without a screen, there is an optional guide to [GitHub from the command line](/GitHub-command-line/).
