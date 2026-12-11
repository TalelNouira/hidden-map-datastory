---
layout: default
permalink: /
---

<!--
  HOME PAGE = THE DATA STORY.
  Write in Markdown. Every section below is a placeholder to replace.

  Static figure (PNG/SVG exported from results.ipynb):
    put the file in assets/img/figures/ and write
    ![Alt text]({{ '/assets/img/figures/my_figure.png' | relative_url }})

  Interactive Plotly figure:
    in Python:  fig.write_html("assets/plots/my_plot.html", include_plotlyjs="cdn", full_html=True)
    here:       <iframe src="{{ '/assets/plots/my_plot.html' | relative_url }}" width="100%" height="500" frameborder="0"></iframe>
-->

## Do stocks of the same industry move together?

*TODO: hook. One or two paragraphs saying why the "map" of the market matters to an investor in 2008.*

## The data

*TODO: 2,510 US stocks, daily returns from July 2006 to December 2009, SPY as the market. Explain the survivorship bias in one sentence.*

The story follows four phases:

| Phase | Dates |
| --- | --- |
| Reference (calm) | July 2006 – June 2007 |
| Early stress | July – December 2007 |
| Crisis | January 2008 – June 2009 |
| After the crisis | July – December 2009 |

## Drawing the map in calm times (RQ1)

*TODO: residual clustering (Ward), match with Fama–French industries, comparison with raw correlations.*

## When the storm hits (RQ2a: co-movement)

*TODO: correlations, with and without the market component, across the four phases.*

## Does the map reorganise? (RQ2b: structure)

*TODO: cluster stability across phases compared with sampling variability.*

## Did the map help diversify? (RQ2c: diversification)

*TODO: portfolios spread across pre-crisis clusters against random portfolios: volatility and drawdown.*

## What we take away

*TODO: conclusion and limits.*

---

*Alex Dorsaz, Talel Nouira, Youssef Masmoudi, Meriem Hammami, Mohamed Jribi. EPFL CS-401 Applied Data Analysis, 2026.*
