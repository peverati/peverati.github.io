---
title:  "PETE-style"
layout: archive
permalink: /PETE-style/
author_profile: true
comments: false
classes: wide
description: "PETE-style: write reports, papers and theses in Markdown, and turn them into PDF, Word, LaTeX or web pages with one command. Free to download."
header:
  og_image: /assets/resources/pete-style.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# One look for all our documents

PETE-style is the document style of our group. The name is a nod to Pete the Panther, the mascot of Florida Tech. It also happens to stand for **PE**verati **TE**mplate.

On this page: [the rule](#the-rule), [figures](#figures), [equations](#equations), [references](#citations), [one column or two](#one-column-or-two), [theses](#theses), [the converter](#download-the-document-kit).

## The rule

> Internal documents in the group are written in Markdown. The `.md` file is the original. PDF, Word, LaTeX and web page versions are made from it and never edited by hand.

- **In Markdown:** progress reports, meeting notes, project plans, how-to guides, notes on calculations, first drafts of papers, and **theses, from the first page to the final PDF**.
- **Not in Markdown:** papers once they are in the journal's template, documents that outside co-authors edit in Word, university forms, and slides.

Markdown is plain text with a few simple marks. **You write the content, and the formatting is added automatically**: fonts, spacing, section titles, numbers and references all come out right when [the converter](#download-the-document-kit) makes the PDF. Every change can be followed, and the same file becomes a PDF, a Word file or the start of a paper.

We share the files and comment on them on GitHub. The [GitHub guide for the group](/GitHub/) explains how, step by step.

## Figures
{: #figures}

**All figures in our documents must use Coulomb6**, our figure style. See the [Coulomb6 page](/Coulomb6/) for the rules, the colors and the settings for each program.

**Figures are separate files, and the Markdown file points to them.** Save each figure in a folder called `figures`, next to your document, as PDF and as PNG with the same name. Then write this line where the figure should go, with an empty line before and after it:

```
![Energy levels of the hydrogen atom.](figures/energies.png)
```

The text in square brackets is the caption, and the part in parentheses is the file. Always write the name of the PNG, because GitHub cannot show a PDF inside the text. The converter uses the PDF for the final document when there is one, and numbers the figure for you. In a thesis chapter, write `../figures/` instead of `figures/`.

**Describe each figure for people who cannot see it.** Write the description after the file name. Screen readers read it aloud in the Word file and on the web page. GitHub shows it as normal text next to the figure:

```
![Energy levels of the hydrogen atom.](figures/energies.png){alt="Line plot. The energy rises from −0.5 hartree at n = 1 and levels off toward zero."}
```

Write one to three sentences: the kind of plot, what is plotted, and the main result. Don't repeat the caption. The converter reminds you when a description is missing. The PDF does not carry the descriptions yet, so send the web page or the Word file to someone who uses a screen reader.

**It is better to always save both.** Journals prefer PDF for line plots, it stays sharp at any size, and a figure from a report often ends up in a paper or a thesis. **Only for internal reports, PNG alone is allowed**, with 300 dpi or more. When you change a figure, save both files again, or the old PDF will end up in your document.

## Equations

**Equations are written in LaTeX, inside the Markdown file.** Put a short one between single dollar signs, and a longer one between double dollar signs on lines of their own:

```
The energy is $E = -Z^2/2n^2$, or on its own line:

$$
E_n = -\frac{Z^2}{2n^2}
$$
```

Only the equations are in LaTeX. The text around them stays in Markdown.

**Equations between double dollar signs are numbered automatically**: (1), (2) and so on, at the right. In a thesis the numbers start with the chapter: (2.1). You never type a number yourself.

**To cite an equation, give it a name.** Write `\label{eq:name}` at the end of the equation, inside the dollar signs. Then write `@eq:name` in the text, where you want the number:

```
$$
E_n = -\frac{Z^2}{2n^2} \label{eq:energy}
$$

Eq. @eq:energy gives the energy of each level.
```

In the finished document, the last line becomes "Eq. (1) gives the energy of each level." A few things to know:

- The name must start with `eq:`. After that, choose a short word that says what the equation is. Use each name only once.
- You type "Eq." yourself, and the converter adds the number with its parentheses.
- To cite two equations, write `Eqs. @eq:energy and @eq:radial`.
- If you add, move or delete an equation, all the numbers are corrected the next time you run [the converter](#download-the-document-kit).
- For an equation without a number, write `\notag` at the end of it instead.

GitHub shows the equations, but not their numbers: there you see `@eq:energy` as you typed it. The numbers appear in the PDF, Word, LaTeX and web page versions.

## References
{: #citations}

**Start with the [Zotero guide](/Zotero/).** We keep all our references in Zotero, a free program, and the guide explains step by step how to set it up. This section shows how to use those references in a document.

**Citations are keys, and the reference list makes itself.** Every paper in Zotero has a short key, such as `schrodinger1926`. Write it in square brackets with an @ where you want the citation, and separate two or more with a semicolon:

```
The equation is 100 years old [@schrodinger1926].
Others have solved it since [@kolos1964; @pachucki2016].
```

The setup in short:

1. Install the free [Better BibTeX](https://retorque.re/zotero-better-bibtex/) plugin in Zotero, and set its key formula to `auth.lower + year`. It gives each paper its key.
2. In Zotero, make a collection for your document. Right-click it, choose Export Collection, then the format Better BibTeX, and tick "Keep updated", so new papers are added to the file by themselves.
3. Save it as `references.bib`, next to your document.
4. Write `bibliography: references.bib` at the top of the document, and `# References` as the last title. Both are already in the starter file.

**Never type a citation number or a reference list by hand.** The converter numbers the citations in the order they appear, writes the list, and formats it. If you add, move or delete a citation, everything is renumbered the next time you make the PDF. If a key is wrong, the converter tells you "Reference not found". Do check the details of each paper in Zotero, because the list is only as good as what is there.

## One column or two

All our documents have the look of REVTeX, the LaTeX class of the American Physical Society. There are three versions, made from the same Markdown text:

| | One column | Two columns, short | Two columns, long |
|---|---|---|---|
| Use it for | internal documents and everything simple | short work close to publication, or shared with co-workers | longer work of the same kind |
| Looks like | a clean report | a letter in *Physical Review Letters* | a full article in *Physical Review* |
| Section titles | on the left | centered | centered and numbered: I, then A, then 1 |
| At the top of the file | nothing, it is the default | `columns: 2` | `columns: 2` |
| Example<br>(click to open) | [![A report in one column](/assets/pete-style/document-one.png)](/assets/pete-style/starter.pdf) | [![The same report as a letter](/assets/pete-style/document-two.png)](/assets/pete-style/starter-two-columns.pdf) | [![The same report with numbered sections](/assets/pete-style/document-long.png)](/assets/pete-style/starter-long.pdf) |
{: .pete-columns}

<style>
.pete-columns { display: table; table-layout: fixed; width: 100%; }
.pete-columns th, .pete-columns td { width: 28%; vertical-align: top; overflow-wrap: break-word; }
.pete-columns th:first-child, .pete-columns td:first-child { width: 16%; }
.pete-columns img { display: block; width: 100%; }
</style>

In two columns, the length decides. Up to 3,750 words, the limit of a letter, you get the short version, and above that the long one. To choose yourself, write `numbered: yes` or `numbered: no` at the top.

When a journal, a funding agency or the university has its own template, that template wins. Our figures and tables stay the same.

## Theses

A thesis stays in Markdown until the very end. Each chapter is its own file, and we comment on it on GitHub like on any other document. One command joins the chapters and makes the PDF in the format of Florida Tech: title page, committee page, table of contents, lists of figures and tables, chapters, references and appendices ([example](/assets/pete-style/thesis.pdf)). The same command makes a PDF of a single chapter. We don't use Word for theses.

The format follows the templates of the university library. We have not yet checked it against the official thesis manual, so show your PDF to the Office of Graduate Programs early.

## The converter
{: #download-the-document-kit}

The converter is a small program that turns your Markdown file into a finished document. You run it with one command, on your own computer. It is part of our document kit:

**[Download the document kit (pete-documents.zip)](/assets/pete-style/pete-documents.zip)**: the converter, the starter file, a thesis folder, examples and instructions.

### What it does

- It sets the fonts, the spacing, the title and the section titles.
- It turns the "Summary" section into the abstract.
- It numbers the figures, tables, equations and citations, and writes the reference list.
- For a PDF, it uses the PDF of each figure when there is one, and the PNG otherwise.
- It fills in the number wherever you cite an equation.

It never changes your `.md` file.

### Install it once

1. Install [Python](https://www.python.org).
2. Install [Pandoc](https://pandoc.org/installing.html), the free program that translates Markdown into other formats.
3. For PDFs, install LaTeX: [MacTeX](https://tug.org/mactex/) on a Mac, [TeX Live](https://tug.org/texlive/) on Windows or Linux. It is a big download, so give it time.
4. Unzip the document kit into your home folder, and leave it there. It is the folder `pete-documents`.

### Make a document

1. Copy `starter.md` from the kit into a folder of its own, and give it a new name, for example `report.md`. Put your `figures` folder and `references.bib` next to it.
2. Write your text in it, and save.
3. Open a terminal in that folder. On a Mac, open the Terminal app, type `cd` and a space, drag the folder into the window, and press Return.
4. Run the converter (on Windows, type `python` instead of `python3`):

```
python3 ~/pete-documents/convert.py report.md
```

After a few seconds it says "Made", followed by the name of the new file. `report.pdf` is now next to `report.md`. To change something, edit `report.md` and run the same command again. The new PDF replaces the old one, so anything you changed by hand in the PDF, Word or LaTeX file is lost.

### Choose the format

Add one word at the end of the command:

| Add | You get | Good for |
|---|---|---|
| nothing | `report.pdf` | reading, printing and sending |
| `word` | `report.docx` | someone who can only comment in Word |
| `latex` | `report.tex` | starting a paper, because it is a REVTeX file |
| `web` | `report.html` | reading in any browser, and with a screen reader. The figures are inside the file |
| `all` | all four | |

For example, `python3 ~/pete-documents/convert.py report.md word` makes the Word file.

The look is set at the top of the `.md` file, not in the command: `columns: 2` gives [two columns](#one-column-or-two). For a thesis, run the converter on `thesis.md` for the whole thesis, or on one file in `chapters` for that chapter alone. A thesis is made as PDF or LaTeX only.

### If something goes wrong

| The converter says | What to do |
|---|---|
| "is not a Markdown file I can find" | Check the file name, and that the terminal is in the right folder. |
| "is not installed, or this terminal cannot find it" | Install the program it names. If you just did, close the terminal and open a new one. |
| "Reference not found" | The PDF is made, but a citation key is wrong. Compare it with the key in Zotero. |
| "Equation not found" | You cited an equation with a name that no equation has. Compare it with the name after `\label`. |
| "Tip: no description yet for" a figure | The document is made. Add the [description](#figures) of that figure. |
| "File ... not found" | A figure is missing, or its name is different in the text. |
| "Undefined control sequence" | There is a typing mistake in an equation. The lines below the message show where. |

The kit is tested on a Mac, but not yet on Windows or Linux, or in Microsoft Word.

## License and help

PETE-style is free to use and change under the MIT license. If something does not work, please [write to me](mailto:rpeverati@fit.edu).
