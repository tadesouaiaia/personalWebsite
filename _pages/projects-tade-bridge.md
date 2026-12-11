---
layout: personal
title: "Portability, Environment & Disparities"
permalink: /research/bridgeprs/
eyebrow: "Polygenic scores"
description: "How the population and context in which we make a prediction affect what it can tell us."
---

<a class="project-back" href="{{ '/projects/' | relative_url }}">← All projects</a>

<div class="prose" markdown="1">

Genetic studies include far more people from some ancestries than others, and that imbalance affects how well polygenic scores work across populations. BridgePRS combines evidence on shared genetic effects across ancestries to improve prediction where data are limited. Developmental history also matters when interpreting genetic findings. People with the same diagnosis can have different early-life experiences, and grouping them together can hide differences that are relevant to genetic studies.

Estimated genetic effects are often larger across a population than within a family. Population estimates can pick up differences in ancestry and environment that go along with a variant. Comparing two siblings accounts for much of the genetic background and early environment they share.
{: #ongoing-work}

We see a similar drop in estimated effects when we compare **pseudo-siblings**, unrelated people matched on ancestry, polygenic score, geography, or income. For each variant, we compare people who carry different versions of it and use the least similar pairs as **pseudo-strangers**. When the estimated effect shrinks as pairs become more alike, it can point to shared environment or **epistasis**, where a variant’s effect depends on which other variants a person carries.

How well does a model describe genetic variation even within a single population? We are comparing the observed distribution of polygenic scores with the distribution from a model in which a variant’s frequency and the direction of its effect are independent. Differences can reveal patterns consistent with natural selection. Across populations, we ask when a common marker still tracks the same rare variant and what that means for the accuracy of a score.

## Selected publications and software
{: #publications}

- [Autism Heterogeneity Related to Preterm Birth: Multi-Ancestry Results From the Simons Foundation Powering Autism Research for Knowledge Sample](https://doi.org/10.1016/j.bpsgos.2025.100614) — 2026.
- [BridgePRS leverages shared genetic effects across ancestries to increase polygenic risk score portability](https://doi.org/10.1038/s41588-023-01583-9) — 2024.

### Software

- [BridgePRS](https://www.bridgeprs.net/). Builds polygenic risk scores that transfer across ancestries by drawing on shared genetic effects.

</div>
