---
title:  "Coulomb6"
layout: archive
permalink: /Coulomb6/
author_profile: true
comments: false
classes: wide
description: "Coulomb6: six colors for scientific figures that work for color-blind readers, with line styles, markers and free settings for matplotlib, gnuplot, R, LaTeX, Excel and more."
header:
  og_image: /assets/resources/coulomb6.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# One look for all our figures

Coulomb6 is the figure style of our group, named after its six colors. It covers everything in a figure: colors, line styles, axis labels, fonts and sizes. **We use it for every figure in our papers, theses and internal documents.** The documents themselves follow [PETE-style](/PETE-style/).

**These are guidelines, not strict laws.** Use your judgment and always look at the finished figure. If following a rule makes it look bad or hard to read, change that rule slightly. Readability, clarity and good looks always come first.

On this page: [the idea](#the-idea), [the colors](#the-colors), [the gradients](#the-gradients), [download](#download).

Coulomb6 has settings files for matplotlib, gnuplot, R, Plotly, LaTeX, Excel and more, so our figures look alike whoever makes them and whatever program they use.

![Radial distributions of the hydrogen atom in Coulomb6](/assets/coulomb6/example-light.png){: width="480"}

## The idea

- **Six colors.** Black, cyan, wine, orange, green and indigo stay apart for color-blind readers. There is a second set for dark slides.
- **Designed with accessibility in mind.** Every color meets the contrast limit for graphics in WCAG 2.1 AA, the standard commonly used for accessibility under the ADA. An accessible figure also needs a short written description.
- **Axis labels are quantity/unit.** *E*/*E*<sub>h</sub>, not "Energy (E_h)". The numbers on an axis are pure numbers: a quantity divided by its unit.
- **Always two differences.** Two series never differ by color alone: the line style or the marker differs too.
- **Drawn at the printed size.** Text is 9, 8 and 7.5 pt on paper, never scaled to fit.
- **No clutter.** No title, grid or legend frame inside the figure. The caption explains it.

| Wrong | Right |
|---|---|
| ![Program defaults](/assets/coulomb6/wrong.png) | ![Coulomb6](/assets/coulomb6/right.png) |

The [one-page rule sheet](/assets/coulomb6/Coulomb6-rules.pdf) has everything.

## The order

Colors, lines and markers are three lists. **Always start at the top of a list and go down, without skipping.** Do not use other colors, dashes or shapes.

| | Color | Line | Marker |
|---|---|---|---|
| 1 | black | solid | circle |
| 2 | cyan | long dashes | square |
| 3 | wine | short dashes | diamond |
| 4 | orange | dash-dotted | triangle |
| 5 | green | dash-dot-dotted | star |
| 6 | indigo | dotted | triangle down |

- Two series always differ in **at least two of the three**: color, line style and marker. Color and line style, or color and marker. The same line style can come back, as long as both the color and the marker differ.
- Filled and open counts as a difference too. The same color and shape, filled and open, means the same thing in two versions, such as converged and not converged.
- Colors that follow a color bar show a number, not a series, and do not count.
- A figure with three curves is black, cyan and wine, never black, green and indigo.
- An ordered series, such as a set of masses, also starts with black.
- Something that comes back in another figure of the paper keeps its look there, even if that figure then skips a place.
- Reference lines, such as zero or a known value, are gray and do not count.

## The colors

**Where the colors come from.** We developed the six colors for our own publications, where a figure often has several lines, up to six. We wanted six colors that are easy to see as thin lines, easy to tell apart, and pleasant to look at together. We tested the set with simulations of red-green color blindness (deuteranopia and protanopia) and blue-yellow color blindness (tritanopia): all six colors remain distinct. In grey print some look alike (cyan and orange; wine, green and indigo), so there the line styles and markers tell the curves apart. We also designed it with ADA accessibility in mind: lines in all six colors have a contrast of at least 3 to 1 with the background, the WCAG 2.1 AA limit for graphics. 

| | Light | Dark slides | Line |
|---|---|---|---|
| Black | `#000000` | `#E6E4DF` | solid |
| Cyan | `#138EBD` | `#2FDBFE` | long dashes |
| Wine | `#8A010E` | `#E92698` | short dashes |
| Orange | `#F26B06` | `#F4A231` | dash-dotted |
| Green | `#2C6C53` | `#367F2C` | dash-dot-dotted |
| Indigo | `#4600FD` | `#6686FF` | dotted |

The light set is for a white background. Cyan and orange are too pale for small text, so write labels in one of the other colors. The dark background is `#17171A`. The dark set is made for screens, not for grey print.

![The same figure for a dark slide](/assets/coulomb6/example-dark.png){: width="480"}

## The gradients

For maps, such as an energy surface or an orbital, there are three standard gradients and two spares. All five are built from the six colors, with darker and lighter shades at the ends.

![The five gradients: Cold, Warm, Sign, Green and Sign 2](/assets/coulomb6/gradients.png){: width="480"}

| | Gradient | Runs | Use it for |
|---|---|---|---|
| 1 | **Cold** | dark indigo, cyan, cream | energies and other landscapes |
| 2 | **Warm** | dark wine, orange, cream | densities and probabilities |
| 3 | **Sign** | dark cyan, white, wine | anything with plus and minus: orbitals, potentials, differences |
| spare | **Green** | dark green, light green, cream | a third quantity next to Cold and Warm |
| spare | **Sign 2** | indigo, white, dark orange | a second quantity with plus and minus |

- **One quantity, one gradient.** It keeps that gradient in every figure of a paper.
- Gradients are for maps, and for color bars that show a number. Up to six separate curves use the six colors.
- With Sign, white is exactly zero. Use the same range on both sides, for example −0.2 to 0.2. Wine is plus and cyan is minus, unless your field has its own habit. Say which is which in the caption.
- Cold, Warm and Green go steadily from dark to light, so they also work in grey print. In both Sign gradients the two sides look the same in grey: add the zero line, or + and − labels.
- Add a color bar with a label, quantity/unit, unless only the shape matters.
- Lines, points and labels on top of a map are white on the dark parts and black on the light parts.
- No rainbow gradients.

We tested all five with the same color-blindness simulations as the six colors. The steps are nearly even, so equal differences in the data look about equally big.

## The markers

![The six markers, filled and open, in the six colors](/assets/coulomb6/markers.png){: width="480"}

The list of markers is separate from the colors. If the marker shows something else, such as the method, start again at the circle and go down.

- A marker keeps its meaning in every figure of a paper, and the caption says what it is.
- Filled and open can show a second difference, for example measured and calculated.
- The sizes differ a little, so that all markers look equally big.
- Excel can fill only the first four markers and has no triangle pointing down. There, use circle, square, diamond and triangle, filled and then open, which gives eight looks. If a figure needs a fifth shape, make it in another program.

## The sizes

All sizes are for the figure at its printed width. Never scale a figure to fit.

These are our defaults. If a journal has its own template or instructions, those overrule them.

| | Size |
|---|---|
| One column | 3.4 in |
| Full width | 7.0 in |
| Font | STIX |
| Axis labels | 9 pt |
| Tick numbers | 8 pt |
| Legend | 7.5 pt |
| Panel letters | 10 pt, bold |
| Data lines | 1 pt |
| Axes and ticks | 0.7 pt |
| Tick length | 3.5 pt, outward |
| Marker width | circle 3.5, square 3.25, diamond 4.2, triangle 3.9, star 6, triangle down 3.9 pt |
| Marker outline | 0.8 pt |
| Error bars | 0.8 pt, caps 4 pt wide |
| PNG | 300 dpi |

The files set these for you where the program allows it.

## Download

**[Everything in one file (coulomb6.zip, 1.4 MB)](/assets/coulomb6/coulomb6.zip)**: the settings, an example for each program, the rule sheet and the instructions.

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
