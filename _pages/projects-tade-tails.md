---
layout: personal
title: "Genetic Architecture"
permalink: /research/trait-tails/
eyebrow: "Complex traits"
description: "How the number, size, and distribution of genetic effects shape differences between people."
---

<a class="project-back" href="{{ '/projects/' | relative_url }}">← All projects</a>

<div class="prose" markdown="1">

Genetic architecture is the pattern of genetic effects behind a trait, including the number of contributing variants, how common they are, and how large their effects are. At one extreme, **monogenic architecture** refers to a single variant in a single gene that largely determines a trait. Most complex traits, including height, are modeled as **polygenic**, with many variants each contributing a small effect.

Both monogenic and polygenic traits can have high or low **heritability (h²)**, the proportion of trait variation in a population associated with genetic variation. At the same h², genetic effects can be concentrated in one variant with a strong association or spread across many variants with weaker associations. Family studies estimate heritability from how closely relatives resemble one another, while population studies estimate how much trait variation is captured by genetic variants measured across many people. Population studies also estimate individual variant effects. Adding up the estimated effects of the variants a person carries gives a **polygenic risk score (PRS)**. **PRS R²** is the proportion of trait variation the score explains.

One important part of our research begins with a question about siblings. [If one child is taller than 95% of children their age, how tall do we expect their sibling to be?]({{ '/tools/sibarc/#sibling-percentile' | relative_url }})&ensp;Even if height were 100% heritable, the polygenic model would put the sibling at about the **79th percentile**. That’s **regression to the mean**.
{: #sibling-similarity}

Why might siblings resemble each other more than expected, or why might one stand out from the rest of the family? Could they share a rare variant of large effect? Could a **de novo** variant explain why only one sibling has an extreme trait value? Working out how much siblings should resemble each other lets us infer complex genetic architecture from sibling data alone. Across many traits, we find that scores built from common variants track trait values through the middle of the distribution but fall short in one or both tails. The **POPout effect** quantifies the gap between observed and expected scores in a given part of the trait distribution. Our simulations show how stabilizing selection can produce that gap. When selection acts against extreme trait values, variants that push a trait far from the middle tend to stay rare. At the extremes, a few of those large effects can outweigh the many small effects captured by a common-variant score.

Can that shift from allele counts toward effect sizes tell us about selection in ancient populations? We’re testing an extension of the POPout idea that uses the composition of the scores themselves. Using existing genetic effect estimates, we can build polygenic scores from ancient genomes and ask how much of the variation in those scores comes from the number of alleles pushing a trait in the same direction and how much comes from their effect sizes. If effect sizes account for more than we expect under a model without selection, that could reveal a signal of selection even when we have no trait measurements.
{: #ongoing-work}

We’re also studying **asymmetric linkage disequilibrium (LD)**. A rare variant can occur almost exclusively on chromosomes that carry a common marker, even though most copies of that marker occur without the rare variant. We’re testing whether negative selection helps produce this pattern and whether it can help identify which variant drives an association.

## Selected publications and software
{: #publications}

- [Distinct genetic architecture in the tails of complex traits](https://doi.org/10.1038/s41586-026-10516-5) — 2026.
- [Sibling similarity can reveal key insights into genetic architecture](https://doi.org/10.7554/elife.87522) — 2025.
- [Inferring genetic architecture using family-based theoretical expectations](https://doi.org/10.1016/j.euroneuro.2022.07.285) — 2022.

### Software

- [sibArc](https://www.sibarc.net/). Infers genetic architecture from sibling-pair trait data.
- [POPout](https://www.tailstests.org/). Uses polygenic risk scores to test whether common-variant models fit people at the extremes of a trait.

</div>
