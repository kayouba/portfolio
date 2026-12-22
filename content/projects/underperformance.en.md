---
slug: underperformance
locale: en
order: 2
category: data
title: "“If you don't score, you concede”: true or false?"
chapo: "It's one of football's most repeated lines. I tested it on 12,605 matches from Europe's five big leagues: there is no sign that a team wasting its chances concedes clearly more."
heroStats:
  - value: "12,605"
    label: "matches, 2017/18 to 2023/24"
  - value: "× 0.96"
    label: "risk of conceding per wasted xG (0.91 to 1.02)"
  - value: "38 / 22"
    label: "in 100 score / concede next, after dominating an hour at 0-0"
image: ./images/underperformance-v2.en.png
imageAlt: "Out of 100 teams, 14 concede within the next 10 minutes, whether they wasted one goal's worth of chances or none at all"
heroChart: "fb-same-risk"
heroChartTitle: "Chances wasted or not, who concedes within 10 minutes?"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Matplotlib", "pytest", "Jupyter", "Understat", "StatsBomb"]
links:
  github: "https://github.com/kayouba/football-underperformance"
brief:
  - label: "Question"
    text: "Does a team that creates chances without scoring become more vulnerable?"
  - label: "Data"
    text: "Understat: every available match from the Premier League, La Liga, Serie A, Bundesliga and Ligue 1. StatsBomb Open Data as a check, never mixed with the first source."
  - label: "Method"
    text: "The risk of conceding, minute by minute, at comparable score, minute, team strength and dominance. The verdict rule was written before seeing the results."
  - label: "Result"
    text: "No sign of a punishment. For 1 more wasted xG, the risk is multiplied by 0.96 (95% interval: 0.91 to 1.02)."
  - label: "Verdict"
    text: "Inconclusive under the rule set in advance: the main test rules out a 10% increase, but a small effect the other way is still possible."
methodTitle: "How to avoid fooling yourself"
methodSteps:
  - title: "Write the rules first"
    text: "Hypotheses, model, thresholds and verdict rule are set in a protocol before estimating any effect."
  - title: "Split the seasons"
    text: "2014/15 to 2016/17 to choose the method, 2017/18 to 2023/24 for the verdict, used only once."
  - title: "Compare like with like"
    text: "Same score, same minute, same team strength, same dominance in the match: a Poisson regression on 2.3 million rows."
  - title: "Don't inflate certainty"
    text: "Minutes from the same match look alike, so uncertainty is computed per match, not per minute."
  - title: "Test the machine"
    text: "Across 300 simulated worlds with no effect at all, the method never declared the saying true, nor its opposite."
  - title: "Switch sources"
    text: "Same 1,517 matches, different xG model: 0.90 with Understat, 0.91 with StatsBomb."
resultsTitle: "What the data says"
charts:
  - id: "fb-hour"
    title: "Dominating for an hour without scoring ends well more often than badly"
    caption: "Out of 100 teams at 0-0 after an hour that created clearly more than their opponent (a gap of 0.5 xG or more, 790 matches). Nothing unusual: teams of the same strength would be expected to give 37, 22 and 41."
  - id: "fb-matches"
    title: "Three dominant 0-0s, three different endings"
    caption: "Chances created through the match (cumulative xG, penalties excluded), in green for the dominant team. The matches are picked by a rule, not by hand: the largest gap at 0-0 after 60 minutes, for each possible ending. Verona also missed a penalty (3'), not counted here."
  - id: "fb-counter"
    title: "The goal against the run of play is real"
    caption: "Out of 100 goals scored while one team is clearly on top (4,806 goals), 37 go to the other side. That may be why we remember them. But being on top doesn't expose you more: the team under pressure scores 12 times in 100 over 10 minutes, against 14 when the match is even."
  - id: "fb-leagues"
    title: "The saying doesn't show up in any of the five leagues"
    caption: "With a different xG model, the result is almost the same. For tournaments, 314 matches are not enough: we can't tell."
limits:
  - "The verdict is fragile: it comes down to a few thousandths. Counting another way, in 10-minute windows, gives 1.04 (0.98 to 1.10), where an increase close to 10% isn't entirely ruled out. That split is the most favourable to the saying: averaged over every minute, it is 1.02 (0.96 to 1.08)."
  - "A secondary test points the other way: teams concede slightly more after missing a big chance than after scoring it (12.5% vs 11.0%). The gap nearly vanishes once you account for the time lost after a goal: 1.02 (0.95 to 1.09). That correction is approximate and was decided afterwards."
  - "This is an average. It doesn't say that no team, in no match, ever cracks after a run of missed chances."
  - "Red cards are missing from Understat, and the study has had no outside review."
reproduce:
  commands: |
    git clone https://github.com/kayouba/football-underperformance.git
    cd football-underperformance
    python3.12 -m venv .venv-v2
    source .venv-v2/bin/activate
    pip install -r requirements.txt
    python -m pytest tests
    jupyter notebook notebooks/   # run notebooks 01 to 07 in order
  note: "Data is downloaded on the first run: about 10 MB for Understat, and more than 6 GB streamed for the StatsBomb checks. The simulations are already saved. The repository is in French."
---

"If you don't score, you concede." You hear it on the pitch, on TV and in the dressing room, after every missed chance. After a while you believe it without a second thought. I did too.

I had already published an answer here: "myth". Then I reread my own work like a reader looking for the flaw, and I found several. Own goals were ignored. Many seasons only contained the matches of a single club. Every minute counted as an independent observation, which gives a false sense of certainty. **So I redid everything from scratch**, with different data and rules written in advance.

The idea is simple. At every minute, add up the chances a team has created without scoring since the last goal, measured in xG: 1 xG is one expected goal. Then check whether it concedes in that minute, compared with teams in the same situation.

**The result: no sign of a punishment.** The risk of conceding stays almost the same, whether the team has wasted one goal's worth of chances or none at all. But "myth" went too far. My data leaves room for a small effect, and the rule I had set says "inconclusive". I'd rather write that than round it up.

So why do we believe it so much? Probably because the punishment does happen, and it sticks: when one team is clearly on top, more than one goal in three goes to the other side. We forget more easily all the times when nothing happened.
