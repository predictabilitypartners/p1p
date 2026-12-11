---
title: "Profit per Customer: How It Moves the Line"
description: "Profit per customer is what a new customer leaves behind after paying for their own acquisition. Every number on The Line is built from it."
date: 2026-12-11
line: 0.5
draft: true
---

<!-- QA NOTE: Every "FLAG" comment below must be resolved and deleted before draft is set to false. -->

## The Point

Profit per customer (PPC) is the dollars of contribution the average new customer in a cohort generates in their first X days, minus what it cost to acquire them.

**PPC = cLTV − CAC**

cLTV is average order value × orders per customer × contribution margin. "Profit" is shorthand. Rent and salaries are not in it. PPC answers one question: when I buy a customer, do I get my money back, and how much more?

## On the Line

Profit per customer sits at the start of The Line, between Customer Economics and Contribution Margin. It is the smallest unit of the system: one cohort of customers, what they cost to get, and what they leave behind.

Everything to the right is built from it. Contribution margin dollars are PPC added up across every customer you acquire. Predictable, profitable revenue is that sum repeating month after month. Enterprise value and exit value are a buyer paying for how reliably it repeats.

If PPC is wrong, every number to the right of it is wrong too. That is why I start every client here, with their own data, before we talk about growth.

## Moving the Line

### Three choices set the number

The same customers can show three different PPCs depending on three choices.

**Margin.** Use contribution margin after product cost, shipping, fulfillment, payment fees and returns. That is CM2. A margin that only subtracts product cost makes every customer look better than they are.

**Time window.** PPC is always "in the first X days." Take a brand with an $80 average order, 50% CM2 and a $45 CAC:

| Window | Orders per customer | cLTV | PPC | GEM |
|---|---|---|---|---|
| 120 days | 1.1 | $44 | −$1 | 0.98 |
| 365 days | 1.5 | $60 | +$15 | 1.33 |

<!-- FLAG: illustrative numbers, not a client. Say so in the post or swap in real (anonymized) cohort data. -->

Same cohort. A loser at 120 days, a winner at 365. The right window is the one that matches how long you can afford to wait for your cash back. That is its own post on payback.

**Acquisition cost.** CAC is total acquisition spend divided by new customers. It is the input you change every day.

### PPC and GEM

GEM is the ratio twin: **GEM = cLTV ÷ CAC**. They always agree on sign. PPC is positive exactly when GEM is above 1. PPC shows size. GEM shows efficiency.

You need both. $15 of PPC at a GEM of 1.33 ($60 back on $45) is a healthy business. $15 of PPC at a GEM of 1.05 ($315 back on $300) is a coin flip. A 5% miss on cLTV wipes it out.

### Cohorts, not customers

One customer buys once. Another buys ten times. A single customer is noise. So measure by cohort: everyone acquired in the same month, averaged.

### Cohort view vs period view

One client had a 30-day PPC of about $1, a GEM of 1.03. New customers were barely paying for themselves. Yet their MER was 3.22 against a breakeven MER of 1.43. The business was clearly profitable.

<!-- FLAG: client numbers. Confirm the figures and that the client is OK being described this way, even anonymized. Breakeven MER of 1.43 implies a ~70% margin (1 ÷ 0.70); confirm which margin that is (CM1 or CM2). -->

Both numbers are true. They measure different things. MER is a period number: all revenue this month divided by all spend this month. Most of that revenue came from customers acquired in earlier months who kept ordering. That is the back book. New customers covered their own cost. The back book made the profit.

The mistake is reading a healthy MER, concluding that acquisition is profitable, and turning up spend. The cohort view shows what the next dollar actually buys.

### How it rolls up to profit

**Operating profit = (PPC × new customers) + back-book contribution − fixed costs**

<!-- FLAG: this holds cleanly in a steady state. When cohort windows cross period boundaries, contribution lands in different periods. Decide whether to add a one-line caveat. -->

Contribution from every cohort pools together. That pool pays rent and salaries. Fixed costs do not change when you add one more customer, so they do not belong in the decision to acquire one. The only question is: does this customer leave behind more contribution than they cost?

This is the link to the next point on The Line. Contribution margin dollars move two ways: how much each new customer adds, and how many you add.

### The average hides the edge

Picture a bullseye. The inner ring is your best-fit customers: cheap to reach, quick to buy again. Each outer ring costs more to reach and is worth less once you have them.

Say you acquire 1,000 customers at $1 of PPC each. That is $1,000. You spend another $10,000 and get 200 more at −$4 each. That is −$800. Your average PPC is now $0.17. Still positive. Looks fine.

But the last $10,000 lost $800. The average said keep going. The margin said stop. The losses in the outer rings hide in an average propped up by the inner ring. Marginal vs average gets its own post.

<!-- GRAPHIC 1: the bullseye. Inner ring labeled "$1 PPC, 1,000 customers", outer ring "−$4 PPC, 200 customers", with "average $0.17" vs "last $10K: −$800" side by side. Replaces the three paragraphs above. -->
<!-- GRAPHIC 2 (optional): roll-up flow. Monthly cohorts → contribution pool → minus fixed costs → operating profit. Replaces most of "How it rolls up to profit". -->

## Next Move

This week, build your own PPC by cohort.

1. **Pull 12 monthly cohorts.** For each: new customers, acquisition spend, and their orders and revenue in the first 30, 90 and 365 days.
2. **Get your real margin.** If your "margin" only subtracts product cost, also subtract shipping, fulfillment, payment fees and returns.
3. **Calculate PPC and GEM for each cohort at each window.** Note when each cohort crosses zero.
4. **Put your MER next to your 30-day GEM.** If MER looks great and GEM is near 1, your back book is carrying you.
5. **Check your last spend increase.** Did new customers grow as fast as spend? If CAC went up, the customers you added are worth less than your average says.

One number per cohort. That is your scoreboard.
