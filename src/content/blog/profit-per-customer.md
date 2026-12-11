---
title: "Profit per Customer: How It Moves the Line"
description: "Profit per customer is what a new customer leaves behind after paying for their own acquisition, and every number on The Line is built from it."
date: 2026-12-11
line: 0.5
draft: true
---

<!-- QA NOTE: Every "FLAG" comment below must be resolved and deleted before draft is set to false. -->

## The Point

Profit per customer (PPC) is the dollars of contribution the average new customer in a cohort generates in their first X days, after you subtract what it cost to acquire them.

**PPC = cLTV − CAC**, where **cLTV = average order value × orders per customer × contribution margin**.

I call it profit, but it's really contribution, since rent and salaries aren't in it. It tells you whether the customers you're buying pay you back for the cost of getting them, and by how much.

## On the Line

Profit per customer sits at the very start of The Line, between Customer Economics and Contribution Margin, because it's the smallest unit the whole system is built from: a group of customers, what they cost you to get, and what they leave behind once they've bought. Add it up across every customer you acquire and you have your contribution margin dollars. Let that sum repeat month after month and it becomes predictable, profitable revenue, which is ultimately what a buyer is paying for when they put a number on enterprise value and, later, exit value.

So if PPC is wrong, everything to the right of it is wrong too, which is why it's the first thing I build with every client, out of their own data, before we talk about growth at all.

## Moving the Line

The same customers can produce very different PPCs depending on three choices you make before you run the math: which margin you use, how long you wait, and what you count as the cost to acquire. The margin should be contribution margin after product cost, shipping, fulfillment, payment fees and returns (CM2), because a margin that only subtracts product cost makes every customer look better than they are. The window matters even more, because PPC only counts what customers spend in the first X days and they keep buying after that. Take a brand with an $80 average order, a 50% CM2 and a $45 CAC:

| Window | Orders per customer | cLTV | PPC | GEM |
|---|---|---|---|---|
| 120 days | 1.1 | $44 | −$1 | 0.98 |
| 365 days | 1.5 | $60 | +$15 | 1.33 |

<!-- FLAG: illustrative numbers. Decide whether to say so in the text. -->

It's the same cohort, a loser at 120 days and a winner at 365, so the right window is the one that matches how long you can afford to wait for your cash to come back (a whole post on payback in itself).

GEM in that table is PPC's ratio twin, **GEM = cLTV ÷ CAC**. The two always agree on direction, since PPC is positive exactly when GEM is above 1, but PPC tells you how big the return is while GEM tells you how efficient it is. $15 of PPC at a GEM of 1.33 is a healthy business, while $15 at a GEM of 1.05 ($315 back on $300) is closer to a bet, where a 5% miss on cLTV wipes out the whole return.

### Cohorts, and why MER can fool you

Any single customer is mostly noise (one buys once, another buys ten times), so PPC only means something by cohort, everyone acquired in the same month, averaged together. Measured that way, it shows you something the usual dashboards hide. Say the same brand's new customers buy 1.15 times in their first 30 days, returning $46 on a $45 CAC, so PPC is $1 and GEM is 1.02 and new customers are barely paying for themselves. Yet its MER is 3.0 against a breakeven MER of 2.0 (1 ÷ 0.50), and by that measure the business is clearly profitable. Both are true, because MER is a period number, and most of the revenue in any month comes from customers acquired earlier who kept ordering, the back book. New customers cover their own cost while the back book makes the profit, and the danger is reading a healthy MER as proof that acquisition is working and turning up spend.

### How it rolls up into profit

**Operating profit = (PPC × new customers) + back-book contribution − fixed costs**

<!-- FLAG: this holds cleanly in a steady state. When cohort windows cross period boundaries, contribution lands in different periods. Decide whether to add a one-line caveat. -->

Contribution from every cohort pools together, and that pool pays rent and salaries. Fixed costs don't change when you add one more customer, so they don't belong in the decision to acquire one, and over time it works as a loop: profitable cohorts become profitable back books, which carry more of the fixed costs, take risk out of the business and give you slack to reinvest in free shipping, better product or the next cohort. It runs the other way too, because if you buy lower-value customers for quick cash, or customers stop coming back, the back book gets a little less profitable each month and there's less in the pool to fund the next round. That's the link to contribution margin, which moves through how much each new customer adds and how many you add.

### The average hides the edge

I think of it like a bullseye. The inner ring is your best-fit customers, cheap to reach and quick to buy again, and as you push spend into wider rings, conversion dilutes and costs rise, which is a big part of why CAC climbs as you exhaust your market or stray from your ideal customer. Say you acquire 1,000 customers at $1 of PPC each, then spend another $10,000 and get 200 more at −$4 each. Your average PPC is still positive at $0.17, but the last $10,000 lost $800, hidden inside an average propped up by the inner ring, and because new cohorts take time to mature it can be months before anyone notices. Marginal versus average gets its own post.

<!-- GRAPHIC 1: the bullseye. Inner ring labeled "$1 PPC, 1,000 customers", outer ring "−$4 PPC, 200 customers", with "average $0.17" vs "last $10K: −$800" side by side. -->
<!-- GRAPHIC 2 (optional): the loop. Cohorts → contribution pool → fixed costs covered → slack to reinvest → next cohort. -->

## Next Move

This week, build your own PPC by cohort. Pull your last 12 monthly cohorts of new customers, and for each one get the customer count, the acquisition spend, and their orders and revenue over the first 30, 90 and 365 days. Then get your real margin, which means that if your "margin" only subtracts product cost, you also take out shipping, fulfillment, payment fees and returns. From there you can calculate PPC and GEM for each cohort at each window and see when each one crosses zero.

Once you have that, put your MER next to your 30-day GEM, because if MER looks great while GEM sits near 1, your back book is carrying you. Then go back to the last time you raised spend and check whether new customers grew as fast as the budget did, since if CAC went up, the customers you added are worth less than your average suggests.
