---
title:  "Resources"
layout: archive
permalink: /Software/
author_profile: true
comments: false
classes: wide
description: "Free software, chemistry databases, styles and guides from the Peverati group, including ACCDB, ASCDB, IQMolX, PETE-style and Coulomb6."
header:
  og_image: /assets/images/preview.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

Software, databases, styles and guides from our group. Our own work is free to download.

## New

<style>
@media (min-width: 37.5em) {
  .two-by-two { display: flex; flex-wrap: wrap; gap: 0 4%; }
  .two-by-two::after { display: none; }
  .two-by-two .feature__item { float: none; clear: none; width: 48%; margin-left: 0; margin-right: 0; }
}
</style>

<div class="feature__wrapper two-by-two">
<div class="feature__item"><div class="archive__item">
<div class="archive__item-teaser"><img src="/assets/resources/pete-style.png" alt="First page of a document in PETE-style"></div>
<div class="archive__item-body">
<h3 class="archive__item-title">PETE-style</h3>
<p class="page__meta">December 2026</p>
<div class="archive__item-excerpt"><p>One look for all our documents: write in Markdown, and one command makes a PDF, a Word or LaTeX file, or a web page, with equations, figures and references numbered.</p></div>
<p><a href="/PETE-style/" class="btn btn--primary btn--small">Open</a></p>
</div></div></div>
<div class="feature__item"><div class="archive__item">
<div class="archive__item-teaser"><img src="/assets/resources/coulomb6.png" alt="A figure in Coulomb6"></div>
<div class="archive__item-body">
<h3 class="archive__item-title">Coulomb6</h3>
<p class="page__meta">December 2026</p>
<div class="archive__item-excerpt"><p>One look for all our figures: six colors that work for color-blind readers, each with its own line style, and settings for matplotlib, gnuplot, R, LaTeX and more.</p></div>
<p><a href="/Coulomb6/" class="btn btn--primary btn--small">Open</a></p>
</div></div></div>
<div class="feature__item"><div class="archive__item">
<div class="archive__item-teaser"><img src="/assets/resources/threshold-masses.png" alt="Bound levels and threshold masses"></div>
<div class="archive__item-body">
<h3 class="archive__item-title">Threshold masses</h3>
<p class="page__meta">November 2026</p>
<div class="archive__item-excerpt"><p>Code and data for our paper <em>Where does a molecule begin?</em>, with exact solvers for three charged particles and everything needed to remake each figure and table.</p></div>
<p><a href="https://github.com/peverati/threebody-threshold-masses" class="btn btn--primary btn--small">GitHub</a> <a href="https://arxiv.org/abs/2611.28300" class="btn btn--inverse btn--small">Paper</a> <a href="https://doi.org/10.5281/zenodo.24398482" class="btn btn--inverse btn--small">Zenodo</a></p>
</div></div></div>
<div class="feature__item"><div class="archive__item">
<div class="archive__item-teaser"><img src="/assets/resources/iqmolx.png" alt="A molecular orbital calculated with xtb and shown in IQMolX"></div>
<div class="archive__item-body">
<h3 class="archive__item-title">IQMolX</h3>
<p class="page__meta">November 2026</p>
<div class="archive__item-excerpt"><p>A molecular builder and viewer based on IQmol 3, with fast xtb calculations inside the program and a link to machine learning potentials and PySCF. Ready to install on Macs with Apple Silicon.</p></div>
<p><a href="https://github.com/peverati/IQmolX/releases" class="btn btn--primary btn--small">Download</a> <a href="https://github.com/peverati/IQmolX" class="btn btn--inverse btn--small">GitHub</a></p>
</div></div></div>
</div>

## Databases

Reference data for testing and developing electronic structure methods.

<div class="feature__wrapper">
<div class="feature__item"><div class="archive__item">
<div class="archive__item-body">
<h3 class="archive__item-title">CLB18</h3>
<p class="page__meta">2021</p>
<div class="archive__item-excerpt"><p>18 molecules with unusually long carbon-carbon bonds, to test how well methods predict structures.</p></div>
<p><a href="https://github.com/peverati/CLB18" class="btn btn--primary btn--small">GitHub</a> <a href="https://doi.org/10.1016/j.cplett.2020.138281" class="btn btn--inverse btn--small">Paper</a></p>
</div></div></div>
<div class="feature__item"><div class="archive__item">
<div class="archive__item-body">
<h3 class="archive__item-title">ASCDB</h3>
<p class="page__meta">2019</p>
<div class="archive__item-excerpt"><p>A small database that stands for the large ones: 200 data points, chosen with statistical methods, that cover a broad range of chemistry.</p></div>
<p><a href="/ASCDB/" class="btn btn--primary btn--small">Browse</a> <a href="https://github.com/peverati/ASCDB" class="btn btn--inverse btn--small">GitHub</a> <a href="https://doi.org/10.1039/C9CP03211H" class="btn btn--inverse btn--small">Paper</a></p>
</div></div></div>
<div class="feature__item"><div class="archive__item">
<div class="archive__item-body">
<h3 class="archive__item-title">ACCDB</h3>
<p class="page__meta">2019</p>
<div class="archive__item-excerpt"><p>A large collection of chemistry databases in one format, with more than 10,000 geometries and the tools to run them automatically.</p></div>
<p><a href="/ACCDB/" class="btn btn--primary btn--small">Browse</a> <a href="https://github.com/peverati/ACCDB" class="btn btn--inverse btn--small">GitHub</a> <a href="https://doi.org/10.1002/jcc.25761" class="btn btn--inverse btn--small">Paper</a></p>
</div></div></div>
</div>

## Guides

- **[SB-DFT Primer](https://peverati.github.io/sb-dft_primer)** (2026): an introduction to density functional theory and symmetry breaking, for new members of the group.
- **[GitHub for the group](/GitHub/)** (2026): how we write, share and comment on documents. There is also an optional guide to [GitHub from the command line](/GitHub-command-line/).
- **[Zotero for the group](/Zotero/)** (2026): how we collect papers and cite them in our documents.
- **[The Devil in the Details](https://github.com/peverati/Devil_DFT_Tutorial_IJQC_2020)** (2020): files for our tutorial review on the overlooked choices in density functional calculations.

Textbooks and course material are on the [Teaching page](/Teaching/).

## More software

- **[Q-Chem](https://www.q-chem.com/)**: we are official developers of this commercial quantum chemistry program. Developers can sign in to the [developer site](https://jubilee.q-chem.com/trac).
- **[QMC-SW](https://github.com/peverati/QMC-SW)** (2019): a workflow for quantum Monte Carlo calculations with CASINO ([paper](https://doi.org/10.1016/j.softx.2018.11.001)).

## For group members

Start with the [group handbook](/Handbook/), then join us at [PVRT-Research on GitHub](https://github.com/PVRT-Research).

## Licenses

The databases, IQMolX and QMC-SW use the GNU GPL. PETE-style, Coulomb6 and the threshold-mass code use the MIT license, and the threshold-mass data CC BY 4.0. If you use our work in a paper, please cite the paper that goes with it.
