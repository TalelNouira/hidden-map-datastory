---
layout: default
title: Go further
kicker: Behind the story
lede: The checks, the choices and the figures behind every claim of the story, chapter by chapter. Each figure comes from our results notebook, where the code and the full numbers live.
---

The main story keeps things simple. This page is for readers who want to see how solid each claim is. Every figure links to the same analysis as the [results notebook](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87/blob/main/results.ipynb), and the two annex notebooks contain every intermediate step.

## Which stocks are in the story?
{: #data data-toc="The data"}

We started from 5,884 stock price files of the [Kaggle Stock Market Dataset](https://www.kaggle.com/datasets/jacksoncrow/stock-market-dataset). To compare **the same companies in every chapter**, we kept only the stocks with a price on every trading day from July 2006 to December 2010, and removed investment funds and a few broken price histories.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/data_selection.png' | relative_url }}" width="1379" height="563" alt="Bar chart of the stock selection steps, from 5,884 files to 2,510 stocks" loading="lazy">
  <figcaption><strong>From 5,884 files to 2,510 stocks.</strong> Only 2,847 files cover the whole period. Removing 319 investment funds, 11 business development companies and 7 unusable price histories leaves 2,510 stocks. Companies that went bankrupt or were bought during the crisis are missing: this is the survivorship bias discussed at the end of the story.</figcaption>
</figure>

Industries come from each company's filings with the SEC in 2006–07, converted to the 12 and 48 industries of Fama and French. They are only used to **evaluate** the map, never to build it.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/data_label_coverage.png' | relative_url }}" width="1379" height="504" alt="Coverage of the industry labels" loading="lazy">
  <figcaption><strong>Industry labels.</strong> 96.7% of the stocks have a dated industry label. A stricter subset, whose identity is confirmed by the prices reported in their annual reports, is used as a robustness check.</figcaption>
</figure>

### How reliable are the prices?
{: #quality}

We also checked the price data itself ([results notebook](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87/blob/main/results.ipynb), Section 9). Each check reruns the key numbers of the story, and compares the change with the same change made to other stocks or random days.

- **Thinly traded stocks.** 263 stocks spent at least one calm-year day in ten without their price moving at all. 222 of them sit in the quiet crowd, the biggest group of the map: a stock that barely moves is linked to nothing, so the map lumps these stocks together. Without them, the answers stay the same, except one test (below).
- **Huge one-day moves.** 71 times during the four chapters, a price was multiplied or divided by more than 2.7 in a single day. 43 of these moves are confirmed by the company's own annual report, and none is shown to be an error. Treating the unconfirmed ones as errors changes no answer.
- **The same company.** Of the 2,433 stocks whose company we identified, 2,432 keep the same company, or its successor (a new holding company, a merger, a move abroad), through the crisis. Only one stops filing with the SEC, in October 2009.
- **Return checks.** Dates match the market; dividends and spin-offs are included. Price-based diagnostics flagged 85 daily returns with suspected faulty dividend adjustments, without independent confirmation; adjusting them leaves tested findings unchanged.

Across 132 reruns, residual-cluster ARI (agreement with industries) stays above shuffled-label baselines for FF12/FF48; the tested directional findings of RQ2a (co-movement) and RQ2c (portfolio risk) hold. The full RQ1 raw-versus-residual comparison and NMI (another agreement score) were not recomputed in every variant. RQ2b permutation significance depends on sample composition: p = 0.15 with all stocks falls below 0.05 in 27 reruns (0.015 without thinly traded stocks); 21 of these 27 are placebo reruns removing other stocks or changing random days. We keep the declared result; the calm–crisis gap stays between +0.031 and +0.033 wherever recomputed.

## How big was the storm?
{: #storm-size data-toc="The storm in numbers"}

<figure class="single wide">
  <img src="{{ '/assets/img/figures/context_volatility.png' | relative_url }}" width="1464" height="631" alt="Distribution of stock volatility in each phase" loading="lazy">
  <figcaption><strong>Every stock got wilder.</strong> The typical stock swung 30% a year in the calm year and 73% during the crisis, and was still at 43% in late 2009, even though prices were recovering.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/method_market_model.png' | relative_url }}" width="1889" height="597" alt="How much of each stock the market explains, by phase" loading="lazy">
  <figcaption><strong>The tide grows in a crisis.</strong> The market explains 14% of a typical stock's daily moves in the calm year and 34% during the crisis. Removing it takes out most of the average co-movement: the mean correlation falls from 0.13 to 0.03 in the calm year.</figcaption>
</figure>

## How was the map built?
{: #building data-toc="Building the map"}

The map is a hierarchical clustering. Each pair of stocks gets a distance computed from the correlation ρ of their tide-free returns, d = √(2(1 − ρ)) (Mantegna, 1999), and the algorithm merges the closest stocks and groups step by step. We use **Ward's method**, which merges the two groups whose union stays the most compact.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/method_largest_cluster.png' | relative_url }}" width="1209" height="563" alt="Share of stocks in the largest cluster for Ward and average linkage" loading="lazy">
  <figcaption><strong>Why Ward?</strong> The popular "average" method puts 86% of the stocks in a single group and splits off a few tiny ones; even with 60 groups, its biggest group keeps at least half of the stocks. Ward gives balanced groups, and puts six well-known sectors (banks, oil, chips, utilities, gold, homebuilders) in six different groups.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_correlation_blocks.png' | relative_url }}" width="1036" height="888" alt="Residual correlation matrix ordered by the clustering tree" loading="lazy">
  <figcaption><strong>The map seen from above.</strong> The tide-free correlations of the 2,510 stocks, ordered along the tree. The small groups are the dark squares on the diagonal; most of the area of the big groups is close to zero.</figcaption>
</figure>

### Why 12 groups?

We never chose the number of groups by looking at the industries. Instead, we checked how well the groups are separated and how stable they are when we redraw the map from reshuffled days.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_choice_of_k.png' | relative_url }}" width="2229" height="597" alt="Balance, separation and stability for 2 to 48 groups" loading="lazy">
  <figcaption><strong>No perfect number.</strong> Separation is weak at every number of groups, and stability falls as the number grows (an agreement of 0.77 with 2 groups, 0.19 with 12, 0.10 with 48). We keep 12 as a readable reference, not as an optimum, and repeat our tests with 8, 16, 24 and 48 groups.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_cluster_resolutions.png' | relative_url }}" width="2569" height="2399" alt="The same map cut into 8, 12, 24 and 48 groups" loading="lazy">
  <figcaption><strong>The same map at four resolutions.</strong> Our reference of 12 groups, next to 8, 24 and 48 groups. More groups split the map more finely. Colours and numbers are not the same groups from one panel to the next.</figcaption>
</figure>

## How well does the map match industries?
{: #match data-toc="Map vs industries"}

Removing the tide does not make the map more industry-like: the map drawn with the tide in and the tide-free map each win on one of the two scores (figure below). So the tide is not what hides the industries. We remove it because our question is about what moves stocks **beyond the market** when the storm comes.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_industry_scores.png' | relative_url }}" width="1889" height="765" alt="Agreement scores between clusters and industries against shuffled labels" loading="lazy">
  <figcaption><strong>Real but weak.</strong> Every score beats all 1,000 shuffles of the industry labels. Maps drawn with the tide (raw returns) have a slightly higher Adjusted Rand Index (0.054 against 0.031), tide-free maps a slightly higher normalised mutual information (0.180 against 0.165): removing the market brings no clear gain. The match is three times stronger on the 1,111 stocks (44%) whose moves share much more with other stocks than shuffled data would: ARI 0.103 against 0.031, on the 1,096 of them with an industry label.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_cluster_composition.png' | relative_url }}" width="2228" height="869" alt="Industry composition of each of the 12 groups" loading="lazy">
  <figcaption><strong>Inside each group.</strong> Among labelled stocks, real-estate trusts (98%), utilities (98%) and oil (79%) are both pure and stable. Banks, chips and homebuilders are pure but their borders move. The three biggest groups mix every industry.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq1_robustness_k_linkage.png' | relative_url }}" width="1889" height="1141" alt="Agreement scores for different numbers of groups and linkage methods" loading="lazy">
  <figcaption><strong>Robustness.</strong> With Ward, the agreement stays above chance for every number of groups and both industry lists. With average linkage, the giant group pushes it down to chance level for most numbers of groups.</figcaption>
</figure>

## Did the crisis glue stocks together?
{: #glue data-toc="Tide or glue?"}

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2a_raw_vs_residual.png' | relative_url }}" width="2059" height="801" alt="Mean correlation by phase with and without the market" loading="lazy">
  <figcaption><strong>Tide, not glue.</strong> The same comparison as the story's storm chart, on separate scales. With the market, the mean correlation doubles in the crisis (+0.138, 95% range +0.089 to +0.182). Without it, the change (+0.010, from −0.002 to +0.022) cannot be told apart from zero.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2a_within_between.png' | relative_url }}" width="1889" height="716" alt="Within-group and between-group correlations by phase" loading="lazy">
  <figcaption><strong>The groups stay distinct.</strong> Keeping the 12 calm-year groups fixed: with the market (left), pairs from different groups are as correlated as pairs from the same group, so the groups are invisible. Without it (right), stocks of the same group stay more correlated than stocks of different groups throughout the crisis. The gap only narrows in late 2009.</figcaption>
</figure>

## Did the map change during the crisis?
{: #change data-toc="Did the map change?"}

<figure class="single">
  <img src="{{ '/assets/img/figures/rq2b_split_half.png' | relative_url }}" width="1379" height="903" alt="Agreement between maps of the same phase and of different phases" loading="lazy">
  <figcaption><strong>A possible modest change.</strong> Two crisis maps agree at 0.135, two calm maps at 0.117, and a calm map with a crisis map at 0.094 (120-day samples, 200 draws). The gap, +0.031, is positive in 99% of the draws. The block-permutation test does not establish a general structural break at K=12 (p = 0.15), and this p-value is fragile (<a href="#quality">see the data checks</a>).</figcaption>
</figure>

<figure class="single wide" id="lehman">
  <img src="{{ '/assets/img/figures/rq2b_rolling.png' | relative_url }}" width="2059" height="733" alt="Agreement of rolling 120-day maps with the first calm map" loading="lazy">
  <figcaption><strong>No clear break at Lehman.</strong> A map drawn every 20 days on the previous 120 days stays, most of the time, within the noise band of two calm maps (blue band). During the crisis, consecutive maps agree more with each other (orange) than with the calm map (blue), suggesting reorganisation without establishing a general structural break.</figcaption>
</figure>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2b_industry_by_phase.png' | relative_url }}" width="1379" height="665" alt="Agreement of each phase's map with industries" loading="lazy">
  <figcaption><strong>More industry-like in the crisis.</strong> The map of each chapter, scored against the 12 industries. The crisis map has the highest agreement (0.049 against 0.031 in the calm year; 0.036 against 0.020 at equal sample length, with 60-day samples): sector-wide shocks make stocks of the same industry fall together.</figcaption>
</figure>

<figure class="single">
  <img src="{{ '/assets/img/figures/rq2b_full_phase_ari.png' | relative_url }}" width="912" height="767" alt="Agreement between the full maps of the four phases" loading="lazy">
  <figcaption><strong>All four maps compared.</strong> Agreement between the maps of the four chapters. These full-length maps have different lengths (127 to 377 days), so this picture is descriptive; the equal-length comparison above is the test.</figcaption>
</figure>

## Why did the map portfolios fail?
{: #portfolios data-toc="Why the map failed"}

The portfolio test follows strict rules: groups learned on calm-year data only, 12 stocks selected on 29 June 2007, equal weights reset for each later chapter, then held without rebalancing within that chapter. Each rule is repeated 1,000 times.

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2c_median_differences.png' | relative_url }}" width="1974" height="733" alt="Median differences between cluster and random portfolios in each window" loading="lazy">
  <figcaption><strong>Riskier in every chapter.</strong> The map portfolios are more volatile than random ones in all three test windows, and most of all during the crisis (+6.3 points). The gap stays between +6.1 and +6.8 points with four different random seeds.</figcaption>
</figure>

<p><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="Annualised portfolio volatility equals square root of 252 times sample standard deviation of daily portfolio returns"><msubsup><mi>σ</mi><mi>p</mi><mtext>ann</mtext></msubsup><mo>=</mo><msqrt><mn>252</mn></msqrt><mo>·</mo><mi mathvariant="normal">Std</mi><mo>(</mo><msub><mi>R</mi><mrow><mi>p</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>)</mo></math>, where R<sub>p,t</sub> is the daily buy-and-hold simple return; Std uses sample standard deviation.</p>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2c_maximum_drawdown.png' | relative_url }}" width="1974" height="937" alt="Distributions of maximum drawdown" loading="lazy">
  <figcaption><strong>The same worst fall.</strong> The median worst fall during the crisis is 56.9% for map portfolios and 56.8% for random ones: no protection at the bottom.</figcaption>
</figure>

<p><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="Maximum drawdown equals maximum over t of one minus wealth at t divided by its running peak"><mi mathvariant="normal">MDD</mi><mo>=</mo><munder><mo>max</mo><mi>t</mi></munder><mo>(</mo><mn>1</mn><mo>−</mo><mfrac><msub><mi>V</mi><mi>t</mi></msub><mrow><munder><mo>max</mo><mrow><mi>u</mi><mo>≤</mo><mi>t</mi></mrow></munder><msub><mi>V</mi><mi>u</mi></msub></mrow></mfrac><mo>)</mo></math>, where V<sub>t</sub> is portfolio wealth on day t, including initial capital.</p>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2c_diversification_ratio.png' | relative_url }}" width="1974" height="937" alt="Distributions of the diversification ratio" loading="lazy">
  <figcaption><strong>Less diversification.</strong> The diversification ratio measures how much risk is removed by combining the 12 stocks (higher is better). Random portfolios score higher in every chapter (1.80 against 1.51 in the crisis).</figcaption>
</figure>

<p><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="Initial-weight diversification ratio equals sum over i of initial weight i times stock volatility i divided by square root of w zero transpose Sigma w zero"><msub><mi mathvariant="normal">DR</mi><mn>0</mn></msub><mo>=</mo><mfrac><mrow><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mo>,</mo><mn>0</mn></mrow></msub><msub><mi>σ</mi><mi>i</mi></msub></mrow><msqrt><msubsup><mi mathvariant="bold">w</mi><mn>0</mn><mo>⊤</mo></msubsup><mi>Σ</mi><msub><mi mathvariant="bold">w</mi><mn>0</mn></msub></msqrt></mfrac></math>, where w<sub>i,0</sub> are initial weights, σ<sub>i</sub> individual-stock volatilities, and Σ the evaluation-window sample covariance matrix of daily simple returns. Higher DR means greater diversification by this measure. It is an ex-post diagnostic; its denominator is not the realised buy-and-hold portfolio volatility.</p>

<figure class="single wide">
  <img src="{{ '/assets/img/figures/rq2c_cluster_exposure.png' | relative_url }}" width="2059" height="835" alt="Capital per group and stock volatility per group" loading="lazy">
  <figcaption><strong>The weighting effect.</strong> Left: one stock per group gives every group 1/12 of the money, while random picks put on average 65% in the two biggest mixed groups. Right: before the crisis, the small sector groups were not uniformly riskier; during it, several of them (homebuilders, real-estate trusts, metals and mining) became the most volatile of all.</figcaption>
</figure>

### Other ways to use the map

One stock per group is the most natural way to diversify with the map, but not the only one. We tested two other rules, and a stricter random benchmark. Medians of 1,000 portfolios each, during the crisis (January 2008 to June 2009):

| Rule | Volatility | Worst fall | Diversi&shy;fication ratio |
|---|---|---|---|
| One stock per group, equal weights (Maya) | 47.5% | 56.9% | 1.51 |
| The same stocks, each weighted by the size of its group | 48.5% | 60.3% | 1.49 |
| One stock per group of a map drawn with the tide in | 44.5% | 57.5% | 1.58 |
| 12 random stocks (Leo) | 41.2% | 56.8% | 1.80 |
| 12 random stocks matched to Maya's on pre-crisis volatility | 40.5% | 55.0% | 1.70 |

None of the three ways of using the map beat random picks. Weighting by size concentrates the money: the stocks drawn from the two biggest groups carry 65% of it. The last line answers a fair objection: random stocks just as calm as Maya's before the crisis (matched by bands of pre-crisis volatility) still gave the calmer ride, so her stocks were not simply riskier to start with.

One by one, Maya's stocks were even calmer than Leo's during the crisis (median volatility 77% against 81%). What differs is how they moved together: their average correlation was 0.40, against 0.26 for random picks. In the crisis, the most tightly linked pair of groups was the bank group with the real-estate group (0.63, up from 0.43), followed by the real-estate group with the homebuilders (0.58, up from 0.34). One stock per group always holds a stock from all three.

## What are the limits?
{: #limits data-toc="Limits"}

- **Survivors only.** All 2,510 companies were still listed at the end of 2010. Firms that failed during the crisis are missing, potentially biasing our estimates of correlations and portfolio losses; the direction of this bias is not quantified.
- **One crisis, one history.** Our intervals and our 1,000 portfolios describe uncertainty within 2006–2009. They do not tell how the next crisis will behave.
- **Only the market is removed.** Other shared forces, such as interest rates, company size or commodity prices, stay in the tide-free returns and shape the map.
- **Noisy maps.** A few hundred days for 2,510 stocks give a blurry map; the short early-stress and aftermath chapters only allow weak comparisons.
- **Idealised portfolios.** No trading costs, no taxes, trades at closing prices.
- **Three rules tested.** Our portfolio conclusion covers the three ways of using the map in the table above. Other rules, such as picking the calmest stock of each group, remain untested.

## Glossary
{: #glossary}

- **Correlation**: how closely two stocks move together, from −1 (always opposite) through 0 (no link) to 1 (lockstep).
- **The tide (market)**: SPY, a fund that tracks the S&P 500. Removing it means keeping only the part of each stock's daily move that the market does not explain (the residual of the market model).
- **Volatility**: how wildly a price swings, as a yearly percentage. We call it "bumpiness" in the story.
- **Maximum drawdown**: the worst fall from a previous high.
- **Adjusted Rand Index (ARI)**: agreement between two ways of grouping the same stocks; 0 is chance, 1 is identical.
- **Bootstrap**: redrawing the data many times (here, blocks of consecutive trading days) to see how much a result could vary.

