---
slug: underperformance
locale: en
order: 2
category: data
title: "“If you don't score, you concede”: true or false?"
chapo: "It's one of football's most repeated lines. I tested it on 12,605 matches from Europe's five big leagues: there is no sign that a team wasting its chances gets punished."
heroStats:
  - value: "14 and 14"
    label: "teams in 100 concede within 10 minutes, without and with wasted chances"
  - value: "38 / 22"
    label: "in 100 score / concede next, after dominating an hour at 0-0"
  - value: "12,605"
    label: "matches, 2017/18 to 2023/24"
image: ./images/underperformance-v2.en.png
imageAlt: "Out of 100 teams, 14 concede within the next 10 minutes, whether they wasted one goal's worth of chances or none at all"
heroChart: "fb-same-risk"
heroChartTitle: "Chances wasted or not, who concedes within 10 minutes?"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Matplotlib", "pytest", "Jupyter", "Understat", "StatsBomb"]
links:
  github: "https://github.com/kayouba/football-underperformance"
  article: "https://tewkid.substack.com/p/jai-cherche-la-punition-sur-12-605"
briefTitle: "In 30 seconds"
brief:
  - label: "The question"
    text: "Does a team that creates chances without scoring become more vulnerable?"
  - label: "The answer"
    text: "There is no sign of it. The risk of conceding is almost the same, whether it has wasted one goal's worth of chances or none at all."
  - label: "At worst"
    text: "At the top of the margin of error, one or two more teams in 100 concede within 10 minutes."
  - label: "Why we believe it"
    text: "Because the punishment does happen, and it sticks: while one team is clearly on top, 37 goals in 100 go to the other side."
storyTitle: "The match that makes you believe it"
practice:
  title: "On the bench"
  points:
    - title: "0-0 after an hour, and you're on top: don't panic"
      text: "The team that has created clearly more scores the next goal far more often than it concedes it. That is what you'd expect from teams of that strength, no more, no less."
    - title: "“Finish your attacks” holds up"
      text: "Losing the ball without shooting exposes you about twice as much, within 30 seconds, as a shot that doesn't score. A likely reason: a shot often stops play, which gives the team time to get back. It is still rare: 3 times in 1,000."
    - title: "What the study doesn't say"
      text: "Whether you should attack more, or how many players to keep back. Player positions are not in my data."
methodTitle: "Under the hood"
methodSteps:
  - title: "Measure the chances"
    text: "xG gives each shot its chance of being scored: 0.5 xG is a chance you score every other time. I add up those created without scoring since the last goal."
  - title: "Write the rules first"
    text: "Hypotheses, model, thresholds and verdict rule are set in a protocol before estimating any effect."
  - title: "Split the seasons"
    text: "2014/15 to 2016/17 to choose the method, 2017/18 to 2023/24 for the verdict."
  - title: "Compare like with like"
    text: "Same score, same minute, same team strength, same dominance in the match: a Poisson regression on 2.3 million rows."
  - title: "Don't inflate certainty"
    text: "Minutes from the same match look alike, so uncertainty is computed per match, not per minute."
  - title: "Test the machine"
    text: "Across 300 simulated worlds with no effect at all, the method never declared the saying true, nor its opposite."
resultsTitle: "The results in detail"
charts:
  - id: "fb-opening"
    section: "story"
    title: "Germany v South Korea 2018: dominate, miss, concede"
    caption: "Chances created through the match (cumulative xG). Before the first goal, Germany had taken 23 shots worth 2.2 expected goals, against 0.4 for South Korea. This match illustrates the saying, it doesn't prove it."
  - id: "fb-hour"
    section: "practice"
    title: "Dominating for an hour without scoring ends well more often than badly"
    caption: "Out of 100 teams at 0-0 after an hour that created clearly more than their opponent (a gap of at least 0.5 xG, 790 matches). Nothing unusual: teams of the same strength would be expected to give 37, 22 and 41."
  - id: "fb-matches"
    section: "practice"
    title: "Three dominant 0-0s, three different endings"
    caption: "Chances created through the match (cumulative xG, penalties excluded), in green for the dominant team. The matches are picked by a rule: the largest gap at 0-0 after 60 minutes, for each possible ending. Verona also missed a penalty (3'), not counted here."
  - id: "fb-beliefs"
    section: "practice"
    title: "Six football sayings against the data"
    caption: "Exploratory analyses, run after the main test. Understat for four sayings; StatsBomb (2015/16) for “finish your attacks” and counter-attacks. “Not visible” doesn't mean “impossible”."
  - id: "fb-unseen"
    title: "Nearly two dangerous attacks in three are invisible to xG"
    caption: "xG only counts shots. Out of 100 attacks that enter the box or attempt a pass into it (1,517 matches, 2015/16), 64 end without a shot. Adding them to the model doesn't bring the saying back: risk multiplied by 0.94 (0.80 to 1.11) for 10 more attacks without a shot. One season only, so handle with care."
  - id: "fb-leagues"
    title: "The saying doesn't show up in any of the five leagues"
    caption: "For 1 more wasted xG, the risk of conceding is multiplied by 0.96 (95% interval: 0.91 to 1.02). With a different xG model, the result is almost the same. For tournaments, 314 matches are not enough."
limits:
  - "The official category is “inconclusive”. My rule required ruling out a 10% effect in both directions. The main test rules out a 10% increase, but not quite a decrease: the interval goes down to 0.906, and 0.909 was needed."
  - "A small delayed effect is still possible. In 10-minute windows I find 1.04 (0.98 to 1.10). That split is the most favourable to the saying: averaged over every minute, it is 1.02 (0.96 to 1.08)."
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
    jupyter nbconvert --to notebook --execute --inplace notebooks/*.ipynb
  note: "Data is downloaded on the first run: about 10 MB for Understat, and nearly 7 GB streamed for the StatsBomb checks. The simulations are already saved. The repository is in French."
---

27 June 2018. Germany, the reigning world champions, are playing for their place in the last 16 against South Korea. They shoot, they dominate, they don't score. Then they concede at 90+3, and again at 90+6. Out.

"If you don't score, you concede." You hear it on the pitch, on TV and in the dressing room. After a while you believe it without a second thought. I did too.

But is it the rule, or just a match we remember? To find out, you also have to count all the matches where nothing happened. **I did that on 12,605 matches, and the punishment doesn't show.**

I found no study that tests this saying directly with a margin of error. The closest ones point the same way. In Serie A, [L'Ultimo Uomo](https://ultimouomo.com/possesso-palla-luoghi-comuni-statistiche) finds that teams concede less than usual, if anything, right after missing a big chance. And [two economists](https://ideas.repec.org/a/eee/jeborg/v149y2018icp137-168.html) found no evidence that a goal just before half-time changes the rest of the match.

I had already published a first answer here: "myth". Rereading my work, I found several mistakes: own goals ignored, seasons built around a single club, uncertainty underestimated. So I redid everything from scratch. "Myth" went too far; "no visible punishment" is what I can defend.
