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

One important part of our research begins with a question about siblings. If one child is taller than 99% of children their age, how tall do we expect their sibling to be?
{: #sibling-similarity}

[Try the sibling percentile calculator]({{ '/tools/sibarc/#sibling-percentile' | relative_url }}).

Even if height were 100% heritable, the polygenic model would put the sibling at about the **88th percentile**. At 90% heritability, it’s the **85th percentile**. That’s **regression to the mean**.

Why might siblings be more alike or more different than expected? When a rare inherited variant of large effect drives an extreme trait value, siblings who both inherit it can be unusually similar. A **de novo** variant that arises in just one sibling can make the pair unusually different. We worked out what sibling resemblance should look like in both cases and developed **sibArc** to infer complex genetic architecture from sibling-pair data. [Run sibArc]({{ '/tools/sibarc/#analyze-sibling-pairs' | relative_url }}).

The same question comes up in genetic prediction. For many traits, polygenic scores built from common variants tracked trait values across much of the population but fell short in one or both tails. The farther out we looked, the more the scores tended to understate how extreme the trait values were. Including rare variants identified by sequencing narrowed that gap, sometimes improving prediction at the extremes with little change in overall R². **POPout** tests for those departures. [Run POPout]({{ '/tools/popout/' | relative_url }}).

Can we detect natural selection in ancient populations from their genomes alone? In *Counts Are Twice as Informative: Decomposition of PRS Signals Can Approximate Selection*, we break polygenic scores into two components: how many alleles push a trait in the same direction and how large their effects are. With typical score weights, allele counts account for about twice as much variation in the score as differences in effect size. We’re testing whether shifts in that balance reveal signatures of selection. Because the test uses the composition of the scores, we can apply it to ancient genomes using existing genetic effect estimates, even when we have no trait measurements for those individuals.
{: #ongoing-work}

We’re also studying **asymmetric linkage disequilibrium (LD)**. A rare variant can occur almost exclusively on chromosomes that carry a common marker, even though most copies of that marker occur without the rare variant. We’re examining how negative selection produces this pattern and whether it can help identify which variant drives an association.

## Selected publications and software
{: #publications}

- [Distinct genetic architecture in the tails of complex traits](https://doi.org/10.1038/s41586-026-10516-5) — 2026.
- [Sibling similarity can reveal key insights into genetic architecture](https://doi.org/10.7554/elife.87522) — 2025.
- [Inferring genetic architecture using family-based theoretical expectations](https://doi.org/10.1016/j.euroneuro.2022.07.285) — 2022.

### Software

- [sibArc](https://www.sibarc.net/). Infers genetic architecture from sibling-pair trait data.
- [POPout](https://www.tailstests.org/). Uses polygenic risk scores to test whether common-variant models fit people at the extremes of a trait.

</div>
