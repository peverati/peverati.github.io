---
title:  "PETE-style"
layout: archive
permalink: /PETE-style/
author_profile: true
comments: false
classes: wide
header:
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# One look for all our documents and figures

PETE-style is the style of our group, for [documents](#documents) and for the [figures](#figures) in them. The name is a nod to Pete the Panther, the mascot of Florida Tech. It also happens to stand for **PE**verati **TE**mplate.

On this page:

- **[Documents](#documents):** [the rule](#the-rule), [figures](#figures-in-documents), [equations](#equations), [references](#citations), [one column or two](#one-column-or-two), [theses](#theses), [download](#download-the-document-kit)
- **[Figure style](#figures):** [the idea](#the-idea), [the colors](#the-colors), [download](#download-the-figure-style)

## Documents

### The rule

> Internal documents in the group are written in Markdown. The `.md` file is the original. PDF, Word and LaTeX versions are made from it and never edited by hand.

- **In Markdown:** progress reports, meeting notes, project plans, how-to guides, notes on calculations, first drafts of papers, and **theses, from the first page to the final PDF**.
- **Not in Markdown:** papers once they are in the journal's template, documents that outside co-authors edit in Word, university forms, and slides.

Markdown is plain text with a few simple marks. **You write the content, and the formatting is added automatically**: fonts, spacing, section titles, numbers and references all come out right when the converter makes the PDF. Every change can be followed, and the same file becomes a PDF, a Word file or the start of a paper.

We share the files and comment on them on GitHub. The [GitHub guide for the group](/GitHub/) explains how, step by step.

### Figures
{: #figures-in-documents}

**All figures in our documents must use PETE-style.** See [Figure style](#figures) below for the rules, the colors and the settings for each program.

**Figures are separate files, and the Markdown file points to them.** Save each figure in a folder called `figures`, next to your document, as PDF and as PNG with the same name. Then write this line where the figure should go, with an empty line before and after it:

```
![Energy levels of the hydrogen atom.](figures/energies.png)
```

The text in square brackets is the caption, and the part in parentheses is the file. Always write the name of the PNG, because GitHub cannot show a PDF inside the text. The converter uses the PDF for the final document when there is one, and numbers the figure for you. In a thesis chapter, write `../figures/` instead of `figures/`.

**It is better to always save both.** Journals prefer PDF for line plots, it stays sharp at any size, and a figure from a report often ends up in a paper or a thesis. **Only for internal reports, PNG alone is allowed**, with 300 dpi or more. When you change a figure, save both files again, or the old PDF will end up in your document.

### Equations

**Equations are written in LaTeX, inside the Markdown file.** Put a short one between single dollar signs, and a longer one between double dollar signs on lines of their own:

```
The energy is $E = -Z^2/2n^2$, or on its own line:

$$
E_n = -\frac{Z^2}{2n^2}
$$
```

Only the equations are in LaTeX. The text around them stays in Markdown.

### References
{: #citations}

**Citations are keys, and the reference list makes itself.** Every paper in Zotero has a short key, such as `schrodinger1926`. Write it in square brackets with an @ where you want the citation, and separate two or more with a semicolon:

```
The equation is 100 years old [@schrodinger1926].
Others have solved it since [@kolos1964; @pachucki2016].
```

To set it up (the [Zotero guide](/Zotero/) explains each step):

1. Install the free [Better BibTeX](https://retorque.re/zotero-better-bibtex/) plugin in Zotero, and set its key formula to `auth.lower + year`. It gives each paper its key.
2. In Zotero, make a collection for your document. Right-click it, choose Export Collection, then the format Better BibTeX, and tick "Keep updated", so new papers are added to the file by themselves.
3. Save it as `references.bib`, next to your document.
4. Write `bibliography: references.bib` at the top of the document, and `# References` as the last title. Both are already in the starter file.

**Never type a citation number or a reference list by hand.** The converter numbers the citations in the order they appear, writes the list, and formats it. If you add, move or delete a citation, everything is renumbered the next time you make the PDF. If a key is wrong, the converter tells you "Reference not found". Do check the details of each paper in Zotero, because the list is only as good as what is there.

### One column or two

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

### Theses

A thesis stays in Markdown until the very end. Each chapter is its own file, and we comment on it on GitHub like on any other document. One command joins the chapters and makes the PDF in the format of Florida Tech: title page, committee page, table of contents, lists of figures and tables, chapters, references and appendices ([example](/assets/pete-style/thesis.pdf)). The same command makes a PDF of a single chapter. We don't use Word for theses.

The format follows the templates of the university library. We have not yet checked it against the official thesis manual, so show your PDF to the Office of Graduate Programs early.

### What is done for you

- The "Summary" section becomes the abstract.
- Figures, tables and citations are numbered, and the reference list is written and formatted.
- The LaTeX equations move to a paper unchanged.
- Figures made in PETE-style fit one column exactly.
- The LaTeX version is a REVTeX file, ready to grow into a paper.

### Download the document kit

**[pete-documents.zip](/assets/pete-style/pete-documents.zip)**: the starter file, a thesis folder, the converter, the examples and the instructions.

Copy `starter.md`, write in it, and run one command (on Windows, `python` instead of `python3`):

```
python3 ~/pete-documents/convert.py report.md
```

This makes `report.pdf`. Add `word`, `latex` or `all` at the end for the other formats. You need Python, [Pandoc](https://pandoc.org/installing.html) and, for PDFs, LaTeX.

The kit is tested on a Mac, but not yet on Windows or Linux, or in Microsoft Word.

## Figure style
{: #figures}

PETE-style has settings files for matplotlib, gnuplot, R, Plotly, LaTeX, Excel and more, so our figures look alike whoever makes them and whatever program they use.

![Radial distributions of the hydrogen atom in PETE-style](/assets/pete-style/example-light.png){: width="480"}

### The idea

- **Six colors, called Coulomb6.** Black, cyan, wine, orange, purple and violet stay apart for color-blind readers and in grey print. There is a second set for dark slides.
- **Axis labels are quantity/unit.** *E*/*E*<sub>h</sub>, not "Energy (E_h)". The numbers on an axis are pure numbers: a quantity divided by its unit.
- **Never color alone.** Each color has its own line style.
- **Drawn at the printed size.** Text is 9, 8 and 7.5 pt on paper, never scaled to fit.
- **No clutter.** No title, grid or legend frame inside the figure. The caption explains it.

| Wrong | Right |
|---|---|
| ![Program defaults](/assets/pete-style/wrong.png) | ![PETE-style](/assets/pete-style/right.png) |

The [one-page rule sheet](/assets/pete-style/PETE-style-rules.pdf) has everything.

### The colors

**Where Coulomb6 comes from.** We developed Coulomb6 for our own publications, where a figure often has several lines, up to six. We wanted six colors that are easy to see as thin lines, easy to tell apart, and pleasant to look at together. We tested the set with simulations of the two forms of red-green color blindness (deuteranopia and protanopia) and in grey print: all six colors remain distinct. As a second safeguard, each color has its own line style.

| | Light | Dark slides | Line |
|---|---|---|---|
| Black | `#000000` | `#E6E4DF` | solid |
| Cyan | `#10C4E0` | `#10C4E0` | long dashes |
| Wine | `#96223E` | `#E0708C` | short dashes |
| Orange | `#F55904` | `#FF7D38` | dash-dotted |
| Purple | `#420874` | `#9761B3` | dash-dot-dotted |
| Violet | `#6A50FE` | `#9585FF` | dotted |

The dark background is `#17171A`. The dark set is made for screens, not for grey print.

![The same figure for a dark slide](/assets/pete-style/example-dark.png){: width="480"}

### Download the figure style

**[Everything in one file (pete-style.zip, 1.3 MB)](/assets/pete-style/pete-style.zip)**: the settings, an example for each program, the rule sheet and the instructions.

| Program | How to install, in short | Status |
|---|---|---|
| matplotlib | copy `matplotlibrc` and the style files to your matplotlib folder | tested |
| gnuplot | copy the lines of `pete-style.gp` into `~/.gnuplot` | tested |
| R and ggplot2 | `source("pete_style.R")` | tested |
| Plotly (Python) | `import pete_plotly` | tested |
| LaTeX (pgfplots) | `\usepackage{pete-style}` | tested |
| Excel, Word, PowerPoint | add the color set, copy the sample chart | not yet tested in Office |
| Origin, MATLAB, Julia | see the instructions | not yet tested |

The full instructions for Mac, Windows and Linux are in `README.md` inside the download. If you already have a settings file, add our lines to it instead of replacing it.

## License and help

PETE-style is free to use and change under the MIT license. If something does not work in your program, please [write to me](mailto:rpeverati@fit.edu).
