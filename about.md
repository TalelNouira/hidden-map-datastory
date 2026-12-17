---
layout: default
title: About
kicker: The team and the sources
lede: A data story by the LesAdaptables team for the Applied Data Analysis course (CS-401) at EPFL, autumn 2026.
---

## The team
{: #team}

<ul class="team">
  <li>Alex Dorsaz<span>EPFL</span></li>
  <li>Talel Nouira<span>EPFL</span></li>
  <li>Youssef Masmoudi<span>EPFL</span></li>
  <li>Meriem Hammami<span>EPFL</span></li>
  <li>Mohamed Aziz Jribi<span>EPFL</span></li>
</ul>

## Where to find everything
{: #links}

- **Project repository**: the code, tests and data pipeline, on [GitHub](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87).
- **Results notebook**: the main results, with the method and the numbers behind this story ([results.ipynb](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87/blob/main/results.ipynb)).
- **Annexes**: every intermediate step for the two research questions ([RQ1 annex](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87/blob/main/annexes/rq1_details.ipynb), [RQ2 annex](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87/blob/main/annexes/rq2_details.ipynb)).
- **The charts of this page** are generated from the same data with `python -m src.story.build` in the project repository.

## Our research questions
{: #questions}

1. **Before the crisis**, do groups of stocks that move together recover the economic industries, and does removing the market help?
2. **During the crisis**, does co-movement increase beyond the market, does the map reorganise, and do portfolios spread across the pre-crisis groups lose less than random portfolios?

## Data and references
{: #sources}

- Daily prices: [Kaggle Stock Market Dataset](https://www.kaggle.com/datasets/jacksoncrow/stock-market-dataset) (adjusted close prices, SPY as the market).
- Industries: SIC codes from [SEC EDGAR](https://www.sec.gov/edgar) filings of 2006–07, mapped to the [Fama–French 12 and 48 industries](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html).
- R. N. Mantegna (1999), [Hierarchical structure in financial markets](https://arxiv.org/abs/cond-mat/9802256), *The European Physical Journal B*.
- J.-P. Onnela, A. Chakraborti, K. Kaski, J. Kertész, A. Kanto (2003), [Dynamics of market correlations](https://arxiv.org/abs/cond-mat/0302546), *Physical Review E*.
- K. J. Forbes and R. Rigobon (2002), [No contagion, only interdependence](https://doi.org/10.1111/0022-1082.00494), *The Journal of Finance*.
- C. Hennig (2007), Cluster-wise assessment of cluster stability, *Computational Statistics & Data Analysis*.

The website is built with Jekyll on GitHub Pages from the [course template](https://github.com/epfl-ada/ada-template-website); the charts use [Plotly](https://plotly.com/javascript/).
