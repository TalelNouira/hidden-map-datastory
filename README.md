---
layout: default
permalink: /
title: The Hidden Map of the Stock Market
hero: true
charts: true
kicker: A data story about the 2008 financial crisis
lede: Stocks move in packs. We drew the hidden map of those packs before the 2008 crash, watched what the storm did to it, and asked whether it could have protected your savings.
---

<div class="stat-row">
  <div class="stat"><span class="stat__value">2,510</span><span class="stat__label">US stocks, studied from July 2006 to December 2009</span></div>
  <div class="stat"><span class="stat__value">3.1 million</span><span class="stat__label">pairs of stocks compared, to find which ones move together</span></div>
  <div class="stat"><span class="stat__value">1,000</span><span class="stat__label">pairs of portfolios replayed through the crash, to test whether the map protects you</span></div>
</div>

<div class="quiz" data-quiz>
  <p class="quiz__kicker">Before you start: place your bet</p>
  <p class="quiz__question">June 2007. Two friends each invest $100 in 12 US stocks. <strong>Maya</strong> uses a map of the market: one stock from each of its 12 groups of stocks that move together. <strong>Leo</strong> picks 12 stocks at random. Who will have the calmer ride through the 2008 crash?</p>
  <div class="quiz__options">
    <button type="button" data-choice="map" aria-pressed="false">Maya, the map</button>
    <button type="button" data-choice="random" aria-pressed="false">Leo, the random picks</button>
    <button type="button" data-choice="same" aria-pressed="false">No real difference</button>
  </div>
  <p class="quiz__feedback" hidden></p>
</div>

## June 2007: what could go wrong?
{: #june-2007 data-toc="June 2007"}

It is June 2007, and the stock market is calm. Over the past twelve months, the S&P 500, the index of the 500 largest US companies, has gained 20%.

If you have savings to invest, everyone gives you the same advice: **diversify**. Don't put all your eggs in one basket. But diversifying only works if your stocks do not all fall at the same time. To know which ones do, you would need a map of the market.

Fifteen months later, Lehman Brothers collapses. By March 2009, money invested in the S&P 500 has lost **55%** of its value since the peak of October 2007.

{% include charts/timeline.html %}

<p class="caption">What $100 invested in the S&amp;P 500 (through the SPY fund, dividends included) became between July 2006 and December 2009. The percentage above each chapter is the return within that chapter only; the −55% marked at the bottom is the whole fall from the October 2007 peak. Hover over the line to follow the crisis day by day. Each chapter of the story keeps the same colour in every chart.</p>

We follow the market through four chapters: a **calm year** before any sign of trouble, the **early stress** of late 2007, **the crisis** itself (January 2008 to June 2009), and **the aftermath** of late 2009.

Our question is simple: **does the stock market have a hidden map, and could knowing it have protected you?**

## Stocks move in packs, and the tide moves them all
{: #packs data-toc="Stocks move in packs"}

Picture the market as a sea full of boats. Every day, a tide lifts or sinks all of them at once. That tide is the market as a whole, which we measure with SPY, a fund that tracks the S&P 500.

But boats also drift relative to each other. Two oil producers rise together when the price of oil jumps. Two banks sink together when interest rates move. These shared drifts, **beyond the tide**, are what we call the hidden map.

To see them, we remove the tide: for every stock, we take out the part of its daily move that simply follows the market. Try it on 18 well-known companies.

{% include charts/tide.html %}

<p class="caption">How closely 18 stocks moved together from July 2006 to June 2007, measured by their correlation: 1 means they move in lockstep, 0 means no link at all. Switch to "Without the tide" to remove the market, and hover over a square to see the two companies.</p>

With the tide, almost everything is linked: even a bank and a utility move together (0.27 on average across sectors). Remove it, and the links across sectors vanish (−0.01), while three blocks stay: banks with banks, oil with oil, utilities with utilities (0.51 on average). Those are the boats that sail together.

<details class="method" open>
<summary>How do we remove the tide?</summary>
<p>For each stock and each chapter, we fit the simplest model in finance, the <em>market model</em>: a straight line linking the stock's daily return to the market's daily return. What the line cannot explain, the <em>residual</em> (ε), is the part of the stock's move not explained by the SPY market model.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="r i t equals alpha i plus beta i times r SPY t plus epsilon i t"><msub><mi>r</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>α</mi><mi>i</mi></msub><mo>+</mo><msub><mi>β</mi><mi>i</mi></msub><msub><mi>r</mi><mrow><mtext>SPY</mtext><mo>,</mo><mi>t</mi></mrow></msub><mo>+</mo><msub><mi>ε</mi><mrow><mi>i</mi><mo>,</mo><mi>t</mi></mrow></msub></math></p>
<p>In the calm year, the market explains only 14% of the daily ups and downs of a typical stock. During the crisis, it explains 34%.</p>
</details>

## Can we draw the hidden map?
{: #map data-toc="Drawing the map"}

We removed the tide for **2,510 US stocks**. To follow the same companies in every chapter, we kept only those with a price on every trading day from July 2006 to December 2010, one year beyond the end of our story. For each of the 3.1 million pairs of stocks, we measured how closely their tide-free moves followed each other during the calm year.

An algorithm then grouped the stocks that move alike: it builds a family tree of stocks, merging the closest ones first, and we cut that tree into **12 groups**.

Here is the result. Each dot is a stock, and stocks that moved alike sit close together.

{% include charts/map.html %}

<p class="caption">The hidden map of 2,510 US stocks, learned from July 2006 to June 2007. Pick one of our 12 groups, or an official industry, to light up its stocks, and hover over any dot to see the company. Squeezing thousands of distances onto a flat page bends some of them; the groups themselves are computed on the full data.</p>

Three **islands** jump out: real-estate investment trusts (companies that own malls, offices and flats), oil and gas producers, and utilities. Each is mostly one industry (79% to 98% of its labelled stocks). And each comes back almost unchanged, about 80% identical, when we redraw the map from reshuffled trading days.

Banks, chip makers and homebuilders form their own groups too, but their borders move from one redraw to the next.

And then there is the **continent**. Three huge groups hold three stocks out of four, and in each of them no single industry makes up more than one stock in six. Many of these companies barely follow anything: not the market, and not each other. Part of the reason is thin trading: in the biggest group, the quiet crowd, 222 of the 913 stocks spent at least one calm-year day in ten without their price moving at all. A stock that barely moves is linked to nothing, so the map lumps such stocks together.

{% include charts/islands.html %}

<p class="caption">Our 12 groups, by size and by how much one industry dominates them. The bigger the group, the more it mixes industries. Hover over a dot for the details.</p>

### Does the map match the industries?
{: #industries}

Partly. We compared our groups with the official industry of each company, taken from the documents it filed with the US regulator, the SEC, in 2006 and 2007.

The link is real: our map beats all 1,000 random reshufflings of the industry labels we tried. But it is weak overall. On a scale where 0 is chance and 1 is a perfect match, our map scores **0.03**. The three islands match their industries well, but they hold only 164 stocks. The continent, three stocks out of four, mixes industries and drowns them out. Removing the tide does not improve the match: a map drawn with the tide left in scores about as weakly ([see Go further](go-further#match)).

<details class="method">
<summary>How do we score the match?</summary>
<p>We use the Adjusted Rand Index. It looks at every pair of stocks and checks whether the map and the official industries agree on putting them together or apart. It is 0 when the agreement is what chance alone would give, and 1 when the two classifications are identical.</p>
<p>To make sure the score is not luck, we shuffled the industry labels 1,000 times: 95% of the shuffles scored below 0.004, and none reached the score of our map. The answer holds with 8 to 48 groups, with a coarse (12) or fine (48) list of industries, and when we keep only the companies whose identity we confirmed in their annual reports.</p>
</details>

## When the storm hits, does everything fall together?
{: #storm data-toc="The storm"}

Then came 2008. The volatility of a typical stock, how wildly its price swings, jumped from 30% a year to 73%. And stocks started to fall together: the average correlation between two stocks **doubled**, from 0.13 to 0.27.

So did the packs tighten, or did the tide simply get stronger?

{% include charts/storm.html %}

<p class="caption">Average correlation between two stocks in each chapter, over all 3.1 million pairs. Click "Remove the tide" to see what is left once the market is taken out. Hover over a dot for the uncertainty.</p>

With the tide, co-movement doubles during the crisis. Without it, the dots barely move: **+0.01**, a change too small to tell apart from zero. The crisis hardly glued the boats together. It turned the tide into a tsunami.

And the packs? **Beyond the tide**, stocks of the same pre-crisis group kept moving together more than with outsiders, just as before. The storm did not erase the map. It drowned it out.

<details class="method">
<summary>How sure are we?</summary>
<p>We rebuilt each chapter 1,000 times by resampling its trading days in blocks of 10 consecutive days, and recomputed the averages each time. With the tide, the crisis increase is +0.138 (95% range: +0.089 to +0.182). Without it, the increase is +0.010 (95% range: −0.002 to +0.022), a range that includes zero. Blocks of 5 or 20 days give the same answer.</p>
</details>

## Did the storm tear the map apart?
{: #reshuffle data-toc="Did the map tear?"}

Maybe the groups survived on average but their members got reshuffled. To find out, we drew a brand-new map from crisis data only, and followed where each calm-year group ended up.

{% include charts/sankey.html %}

<p class="caption">Where the stocks of each calm-year group (left) ended up in the map of the crisis (right). Pick a group to follow it, or hover over a flow. Flows of fewer than 5 stocks, 56 stocks in total, are not drawn.</p>

**The islands held.** 65 of the 66 real-estate trusts and 38 of the 43 utilities stayed together. The core of the banks did too, and during the crisis the banks formed the purest group of all: 110 of its 112 stocks are banks. Insurers, mixed in with other financial firms in the calm year, gathered in a group of their own.

**Other groups merged in ways that make economic sense.** Oil producers joined miners and steelmakers in a **commodities** pack. All 11 homebuilders joined retailers, transport companies and restaurants in a **consumer and housing** pack, right at the heart of the crisis.

The continent reshuffled, but it was already unstable in calm times.

Overall, a crisis map differs from a calm map only slightly more than two calm maps drawn from different days. No sudden break is evident at Lehman ([see the map redrawn every 20 days](go-further#lehman)). If anything, the crisis map matches industries **better** than the calm one (0.049 against 0.031): when a shock hits a whole sector, banks, housing or commodities, its stocks fall as one.

<details class="method">
<summary>How do we separate real change from noise?</summary>
<p>A map drawn from a few hundred days of 2,510 stocks is noisy: two maps of the same calm year, drawn from different days, only partly agree. So we compare like with like. In the calm year and in the crisis, we drew pairs of maps from separate 120-day samples, 200 times.</p>
<p>Two crisis maps agree at 0.135, two calm maps at 0.117, and calm–crisis maps at 0.094. The descriptive gap, +0.031, is positive in 99% of the draws, but block-permutation p = 0.15 does not establish a general structural break.</p>
<p>That p-value is fragile. When we rerun the analysis on slightly changed data (without the thinly traded stocks, with doubtful prices corrected, or simply with random stocks removed), it falls below 0.05 in 27 of 132 reruns. The gap itself stays between +0.031 and +0.033 in every rerun where we recompute it, so it is the number we trust.</p>
</details>

## Would the map have saved your savings?
{: #savings data-toc="Would it save you?"}

Back to Maya and Leo. In June 2007, Maya uses the map: she buys one stock in each of the 12 groups, learned from calm-year data only. Leo picks 12 stocks at random. Both split their money equally and simply hold on.

Here is how their portfolios went through the crisis. Draw a few pairs yourself.

{% include charts/paths.html %}

<p class="caption">Two portfolios replayed day by day from January 2008 to June 2009, starting from $100 each. The pairs come from our 1,000 simulations. "Bumpiness" is the annual volatility; "worst fall" is the largest drop from a previous high.</p>

We replayed this bet 1,000 times with different stocks, and the answer is clear: **no, spreading your money across the map would not have saved you.**

{% include charts/risk.html %}

<p class="caption">How the 1,000 map portfolios (violet) and the 1,000 random portfolios (grey) did during the crisis. Switch between the two measures.</p>

Maya's map portfolios had the **bumpier** ride: 47.5% volatility a year, against 41.2% for random picks. The map portfolio was the calmer one in only 17% of the head-to-head pairs. And at the bottom, both lost the same: about 57% of their value.

Using the map differently does not save Maya either. Weighting each group by its size makes the ride even bumpier (48.5%). A map drawn with the tide left in does a little better (44.5%), but still worse than random picks (41.2%).

Why? Not because Maya picked wilder stocks: one by one, her stocks were calmer than Leo's, before the crisis and even during it. All of her extra risk came from how they moved **together**.

- **The rule put Maya in the eye of the storm.** One stock per group means she always held a stock from the bank group, the real-estate group and the homebuilder group: the heart of the 2008 crash. In the crisis, no two groups were more tightly linked than banks and real-estate trusts. Leo's random picks, by contrast, put 65% of the money in the two biggest mixed groups. So inside a map portfolio, the 12 stocks had an average correlation of 0.40, against 0.26 for random picks.
- **Your savings feel the tide.** The map lives beyond the tide, but your money does not. With the tide in, a stock was linked as strongly to other groups as to its own, so spreading across groups removed little risk.

<p class="pullquote"><span class="pullquote__kicker">The lesson</span>A map of the market is a description, not a shield.</p>

## What we take away
{: #takeaways data-toc="What we take away"}

<ol class="takeaways">
  <li><strong>The hidden map is real, but faint.</strong> Beyond the market, stocks do form packs, and the clearest ones are real industries: real-estate trusts, oil and utilities. But three stocks out of four live in a blurry continent.</li>
  <li><strong>A crisis is a tide, not a glue.</strong> Co-movement doubled in 2008, and almost all of the increase came from the market as a whole. Beyond the market, the links barely changed, and the map bent without breaking.</li>
  <li><strong>Spreading your money across the map would not have protected you.</strong> One stock per group gave a bumpier ride than picking at random, and the same losses at the bottom. Weighting the groups by size, or drawing the map with the tide in, did not beat random picks either.</li>
</ol>

<div class="quiz-reveal" data-quiz-reveal data-answer="random">
  <p class="quiz__kicker">Your bet</p>
  <p data-quiz-verdict>You did not place a bet at the start, so here is the answer straight away.</p>
  <p><strong>Leo, the random picker, had the calmer ride</strong> in 83% of our 1,000 replays. Both lost about 57% at the worst point of the crisis.</p>
</div>

**What could change the picture?** Our 2,510 companies were all still listed at the end of 2010: firms that disappeared during the crisis are excluded, which may bias our estimates. The direction and size of this bias have not been quantified. We also checked the prices themselves ([see how](go-further#quality)): thinly traded stocks, extreme one-day moves and faulty dividend adjustments do not change our answers; only the significance test of the map's change is fragile. And this is a single crisis; the next one may behave differently. The [Go further](go-further) page shows the checks and the figures behind every claim, and the full analysis lives in our [project repository](https://github.com/epfl-ada/ada2026-ada-2026-project-group-87).
