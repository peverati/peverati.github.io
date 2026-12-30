---
title:  "Coulomb6"
layout: archive
permalink: /Coulomb6/
author_profile: true
comments: false
classes: wide
header:
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# One look for all our figures

Coulomb6 is the figure style of our group, named after its six colors. It covers everything in a figure: colors, line styles, axis labels, fonts and sizes. **Every figure in our papers, theses and internal documents must use it.** The documents themselves follow [PETE-style](/PETE-style/).

On this page: [the idea](#the-idea), [the colors](#the-colors), [download](#download).

Coulomb6 has settings files for matplotlib, gnuplot, R, Plotly, LaTeX, Excel and more, so our figures look alike whoever makes them and whatever program they use.

![Radial distributions of the hydrogen atom in Coulomb6](/assets/coulomb6/example-light.png){: width="480"}

## The idea

- **Six colors.** Black, cyan, wine, orange, purple and violet stay apart for color-blind readers and in grey print. There is a second set for dark slides.
- **Designed with accessibility in mind.** Every color meets the contrast limit for graphics in WCAG 2.1 AA, the standard commonly used for accessibility under the ADA. An accessible figure also needs a short written description.
- **Axis labels are quantity/unit.** *E*/*E*<sub>h</sub>, not "Energy (E_h)". The numbers on an axis are pure numbers: a quantity divided by its unit.
- **Never color alone.** Each color has its own line style.
- **Drawn at the printed size.** Text is 9, 8 and 7.5 pt on paper, never scaled to fit.
- **No clutter.** No title, grid or legend frame inside the figure. The caption explains it.

| Wrong | Right |
|---|---|
| ![Program defaults](/assets/coulomb6/wrong.png) | ![Coulomb6](/assets/coulomb6/right.png) |

The [one-page rule sheet](/assets/coulomb6/Coulomb6-rules.pdf) has everything.

## The colors

**Where the colors come from.** We developed the six colors for our own publications, where a figure often has several lines, up to six. We wanted six colors that are easy to see as thin lines, easy to tell apart, and pleasant to look at together. We tested the set with simulations of red-green color blindness (deuteranopia and protanopia) and blue-yellow color blindness (tritanopia), and in grey print: all six colors remain distinct. We also designed it with ADA accessibility in mind: lines in all six colors have a contrast of at least 3 to 1 with the background, the WCAG 2.1 AA limit for graphics. As another safeguard, each color has its own line style.

| | Light | Dark slides | Line |
|---|---|---|---|
| Black | `#000000` | `#E6E4DF` | solid |
| Cyan | `#0DA1B9` | `#10C4E0` | long dashes |
| Wine | `#7B1C33` | `#E0708C` | short dashes |
| Orange | `#CD4B03` | `#FF7D38` | dash-dotted |
| Purple | `#420874` | `#9761B3` | dash-dot-dotted |
| Violet | `#5741D0` | `#9585FF` | dotted |

The light set is for a white background. Cyan is too pale for small text, so write labels in one of the other colors. The dark background is `#17171A`. The dark set is made for screens, not for grey print.

![The same figure for a dark slide](/assets/coulomb6/example-dark.png){: width="480"}

## Download

**[Everything in one file (coulomb6.zip, 1.3 MB)](/assets/coulomb6/coulomb6.zip)**: the settings, an example for each program, the rule sheet and the instructions.

| Program | How to install, in short | Status |
|---|---|---|
| matplotlib | copy `matplotlibrc` and the style files to your matplotlib folder | tested |
| gnuplot | copy the lines of `coulomb6.gp` into `~/.gnuplot` | tested |
| R and ggplot2 | `source("coulomb6.R")` | tested |
| Plotly (Python) | `import coulomb6_plotly` | tested |
| LaTeX (pgfplots) | `\usepackage{coulomb6}` | tested |
| Excel, Word, PowerPoint | add the color set, copy the sample chart | not yet tested in Office |
| Origin, MATLAB, Julia | see the instructions | not yet tested |

The full instructions for Mac, Windows and Linux are in `README.md` inside the download. If you already have a settings file, add our lines to it instead of replacing it.

## License and help

Coulomb6 is free to use and change under the MIT license. If something does not work in your program, please [write to me](mailto:rpeverati@fit.edu).
