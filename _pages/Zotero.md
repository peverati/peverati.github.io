---
title:  "Zotero for the group"
layout: archive
permalink: /Zotero/
author_profile: true
comments: false
classes: wide
header:
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# How we collect and cite papers with Zotero

This guide is for the students in our group. Zotero is a free program that keeps all your papers in one place and gives us the references for our documents. Start using it with the first paper you read, not when you start to write.

## Why Zotero

- **One library.** Every paper you read, with its PDF and your notes, and you can search all of it.
- **One click to save a paper**, straight from the journal's page.
- **No typing of references.** Title, authors, journal and pages come with the paper, and our [documents](/PETE-style/#citations) are formatted from them.
- **It is yours to keep.** It is free, and it stays with you after you graduate.

## Four words to know

| Word | Meaning |
|---|---|
| Item | one paper or book, with its details and its PDF |
| Collection | a list of items, like a playlist: one paper can be in several |
| Citation key | the short name of a paper, such as `schrodinger1926` |
| `references.bib` | the file with the references of one document, made by Zotero |

## Set up once

1. Install [Zotero](https://www.zotero.org/download/) and, from the same page, the Zotero Connector for your browser. For Safari, it comes with Zotero: turn it on in Safari's settings, under Extensions.
2. Make a free account on [zotero.org](https://www.zotero.org) and sign in to it in Zotero's settings, so your library is also saved online. The details of your papers have no limit. For PDFs, 300 MB are free, so keep a backup of your computer too.
3. Download the plugin [Better BibTeX](https://retorque.re/zotero-better-bibtex/installation/), which gives each paper its key. It is a file that ends in `.xpi`. In Firefox, right-click the link and save the file.
4. In Zotero, choose Tools > Plugins, click the gear at the top right, then Install Plugin From File, and choose that file.
5. In Zotero's settings, open Better BibTeX and set the citation key formula to the one we use in the group:

```
auth.lower + year
```

This gives short keys: the last name of the first author and the year. A second paper with the same name and year gets a letter, as in `schrodinger1926a`. Do this step before you add papers. If you already have some, select them, right-click, and choose Better BibTeX > Regenerate BibTeX key (some versions call it Refresh).

## Add a paper

- **From the browser, the best way.** Open the paper's page on the journal's website and click the Zotero button. The PDF is saved too, when you have access to it.
- **From a DOI.** Click Add Item by Identifier in Zotero, paste the DOI, and press Enter. This works for arXiv numbers and the ISBN of a book too.
- **From a PDF you already have.** Drag it into Zotero. It usually finds the details by itself. If it doesn't, add the paper from its DOI and drag the PDF onto it.

**Then check the details.** Look at the authors, title, journal, year, volume and pages. Any mistake here ends up in your reference list. This takes ten seconds now, and much longer the night before you submit.

## Keep it tidy

- **One collection for each document you write**, with all the papers you cite in it.
- A collection called "To read" is a good place for new papers.
- If a preprint is now published, cite the published paper.
- If the same paper is there twice, open Duplicate Items and merge the two. Don't delete one.

## Cite papers in a document

1. Right-click the collection of your document and choose Export Collection.
2. Choose the format Better BibTeX and tick "Keep updated".
3. Save the file as `references.bib`, next to your document.
4. In the text, write the key in square brackets: `[@schrodinger1926]`.

That is all. The converter adds the numbers and writes the reference list. When you add a paper to the collection, the file is updated by itself, as long as Zotero is open. The [citation rules](/PETE-style/#citations) show how to cite more than one paper.

If you work with [GitHub](/GitHub/), commit `references.bib` together with your document. Don't put the PDFs of papers in the repository: most are under copyright, and they belong in Zotero.

## If something goes wrong

| Problem | What to do |
|---|---|
| "Reference not found" when you make the PDF | The key is misspelled, or the paper is not in the collection. |
| A key looks strange or has no year | The author or the year is missing. Fix the details, then right-click the paper and choose Better BibTeX > Regenerate BibTeX key. |
| A new paper is not in `references.bib` | Check that it is in the right collection. If it is, export the collection again. |
| A key changed | Use the new key in your text, and make the PDF again to find the ones you missed. |

## Three rules

1. Never type a reference by hand, and never edit `references.bib`. Fix the details in Zotero.
2. Save a paper when you open it, not when you need it.
3. Only cite papers you have read.

If you are stuck, [write to me](mailto:rpeverati@fit.edu) or ask in the group.
