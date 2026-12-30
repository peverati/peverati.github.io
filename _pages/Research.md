---
title:  "Research"
layout: archive
permalink: /Research/
author_profile: true
comments: false
classes: wide
description: "How molecules emerge from quantum mechanics, phase transitions in electronic structure, density functional theory, astrochemistry and photochemistry."
header:
  og_image: /assets/images/preview.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# Emergence, phase transitions, and the molecule

Our research sits at the crossroads of **electronic structure theory** (density functional theory and beyond) and the theory of **phase transitions and quantum phase transitions**. The common thread is the study of emergent behavior in molecules: how molecular structure, shape, bonding, and spin order arise from the quantum mechanics of nuclei and electrons, and where, as a control parameter is tuned, a system changes its character. A finite molecule has no true phase transition, only crossovers and sharp thresholds, which makes the molecule a clean setting to ask what survives of a transition when the system is small, and how the approximations of electronic structure theory behave near one.

# Mass as a tuning knob: the emergence of molecular structure

The Born-Oppenheimer (BO) approximation, which treats nuclei as infinitely heavy, is the foundation of the modern concept of molecular structure. We test its boundaries by making the nuclear mass a tuning parameter and solving the full quantum problem of nuclei and electrons together, with no Born-Oppenheimer separation, using high-accuracy variational calculations compared against the exact BO limit. This lets us watch a molecule appear as a function of mass.

**Paper 1: the three-particle family {X<sup>+</sup>,X<sup>+</sup>,e<sup>-</sup>}.** As a function of the mass ratio M = m<sub>X</sub>/m<sub>e</sub>:

- We computed the threshold masses of all 23 excited levels bound below M = 100, with certified upper bounds.
- The BO approximation places every threshold too late by a nearly constant amount, which a parameter-free theory explains and predicts: 18 of 18 symmetric levels passed predictions frozen before the exact calculations.
- The ground state changes character gradually, over a crossover 2.3 decades wide in M, while the thresholds themselves are sharp landmarks: the first rotational level binds at M = 4.208 and the first vibrational level at M = 9.526, where BO places them at 5.54 and 11.08.
- The BO picture therefore orders the spectrum correctly at finite mass and shifts it by an amount that can be computed.

Preprint: [Where does a molecule begin? (arXiv:2611.28300)](https://arxiv.org/abs/2611.28300), submitted to Phys. Chem. Chem. Phys.

**Ongoing and planned.** We are extending the program to the five-particle family {X<sup>+</sup>,X<sup>+</sup>,X<sup>+</sup>,e<sup>-</sup>,e<sup>-</sup>} to ask when a molecule acquires a shape, then to handedness and the role of the environment, and we are developing an open few-body software suite for exact non-Born-Oppenheimer calculations. Calculations run on in-house hardware and on the Florida Tech [ai.panther](https://research.fit.edu/craft/aipanther/) cluster.

# Phase transitions in electronic structure

Mean-field methods such as Hartree-Fock have genuine non-analytic points, for instance the Coulson-Fischer point where a symmetry-broken solution appears, whereas the exact solution of the same finite system only crosses over smoothly. We are asking how these two descriptions relate for molecules, which exact-state signatures of a crossover can be defined independently of how a system is parametrized, and what this reveals about when approximate electronic structure methods can be trusted. This line of work grows directly out of the emergence-of-structure program above.

# Density functional theory and strong correlation

Our theoretical starting point for practical calculations is the most widely used method for electronic structure, density functional theory (DFT). Our current focus is on DFT calculations of spin systems, including spin dynamics. The next frontier we are trying to tackle is calculations of spin states for large and complex systems. We restrict the definition of large systems to molecules with relevant biological activity, without periodicity. Complex systems include small molecules such as Cr<sub>2</sub> and stretched H<sub>2</sub>, which are difficult because of their electronic configuration. The long-term goal is to understand systems that are simultaneously large and complex. We seek developments along two main lines:

- **New DFT functionals:** methods for strong correlation (B13 and derived functionals, quantum Monte Carlo extension of strong-correlation functionals), and methods that are more affordable and scale better with system size (orbital-free DFT and molecular-mechanics corrected DFT in affordable basis sets).
- **Databases and software:** development and analysis of databases with broad chemical purpose, using modern data-science techniques, with a current focus on databases of spin systems. See the [Resources page](/Software/) for the ACCDB and ASCDB web interfaces and our other open-source tools.

![How theory and computers work together: improved theories teach chemistry to the computer, and the computer helps with experimental problems and predicts new chemistry](/assets/images/TheoCompChem.png){: .align-center width="500"}

# Applications and collaborations

- **Astrochemistry and astrobiology:** modeling the photopigments that could power photosynthesis on other worlds, in collaboration with Dr. Manasvi Lingam. The accurate prediction of the absorption spectra of pigments such as chlorophyll is central to interpreting the spectral signatures of putative extraterrestrial life that future telescopes may detect. We benchmarked time-dependent DFT (TD-DFT) methods, with emphasis on modern low-cost approximations, for the absorption spectrum of chlorophyll *a*, and found that global hybrids with a moderate fraction of exact exchange, such as M06 and PW6B95, are the best compromise between cost and accuracy. We also studied a candidate extraterrestrial photopigment, phot0, and showed that the electronegativity of its metal ion directly shifts the absorption peaks: higher electronegativity blue-shifts them and lower electronegativity red-shifts them. See [Illner, Lingam, and Peverati, Mol. Phys. 2023](https://doi.org/10.1080/00268976.2023.2261563) ([arXiv:2307.15536](https://arxiv.org/abs/2307.15536)).
- **Bio-organic and photochemistry:** computational study of the mechanisms of photo-responsive molecules, including the uncaging of caged compounds to deliver neurotransmitters, and light-activated metal chelators. In collaboration with [Dr. Nasri Nesnas](https://research.fit.edu/nesnas/). See, for example, our paper on [light-activated Ca<sup>2+</sup> chelation](/Publications/).

# Philosophy of science

Emergence is also a question about how we think about chemistry. A recent interest of our group is the philosophy of science and education in chemistry. On this line of research, we focus on three important areas of the philosophy of chemistry:

- The importance of models and simulations, and their relations with experiment and reality.
- Symmetry breaking and the emergence of complexity.
- Emergent properties in simulations.
- Pedagogical issues in theoretical chemistry: conveying complex theoretical concepts to experimental scientists vs. science students of different backgrounds.
