const cardGamePrompt = `
<h2>Card Game Simulation</h2>
<p>Simulate a turn-based card game between two players with a 1–52 deck, scoring each round, then extend to N players and M cards. Pure simulation with edge-case handling on uneven deals.</p>
<h3>Requirements</h3>
<ul>
<li>Two players share a deck of cards numbered 1–52. Each player plays one card per round; the higher card wins the round and that player scores <strong>2 points</strong>. Continue until the deck is exhausted.</li>
<li>Output who won and each player's score.</li>
<li><strong>Follow-up — generalize to N players and M cards:</strong>
<ul>
<li>Input is a list of player names; deck size is <code>M</code>.</li>
<li>Deal cards evenly; leftover cards that don't divide evenly are discarded (e.g. 3 players, 56 cards → 18 each, 2 discarded).</li>
<li>Each round every player plays one card; the highest card takes <strong>all</strong> the points for that round. Continue until all cards are played.</li>
<li>Output the winner and every player's score.</li>
</ul></li>
</ul>
<h3>Variants</h3>
<ul>
<li>Variant framing: "model and implement a game of cards" — create classes, shuffle the deck and split it into two decks, highest card wins each round, and <strong>cards of equal rank stay in the pot</strong> (carried forward to a later round's winner); then extend to N players.</li>
<li>Variant framing — "pile count" scoring: shuffle 52 cards and split them between the players; each round compares every player's top card, and the round winner collects their own card plus the losing card(s) into a side pile. When all cards are played, the player with the most collected cards wins. You define the classes and methods yourself; starts with 2 players, follow-up extends to N players.
<ul><li>In the N-player follow-up of this variant, leftover cards are not discarded but dealt round-robin (index mod player count) to the players who are short — clarify before coding.</li></ul></li>
</ul>`;

questionContent[2] = {
  aliases: ['Card Game Simulation', '卡牌模拟'],
  description: `
<div class="forum-note"><a href="#2-4">一亩三分地 · 面经与备考建议 ↗</a>　主版本丢弃余牌，输出赢家和所有玩家的得分。先确认每轮总分和最终同分时的处理。</div>
${cardGamePrompt}
<h3>用 3 人、56 张牌对照发牌规则</h3>
<table><thead><tr><th>规则</th><th>手牌数</th><th>最后一轮</th></tr></thead><tbody>
<tr><td>主版本 · 丢弃余牌</td><td>18 / 18 / 18</td><td>第 18 轮三人出牌，另有 2 张弃牌。</td></tr>
<tr><td>收牌变体 · 轮流发完</td><td>19 / 19 / 18</td><td>若只让有牌者参加，第 19 轮有两人出牌。</td></tr>
</tbody></table>
<blockquote>牌值为互不重复的整数时，单轮不会同点，但最终总分可能相同。若允许同点牌，需确认是本轮不计分还是留入奖池，以及最后一轮无人赢取奖池时如何处理。</blockquote>
<details class="forum-original"><summary>InterviewDB 变体 · 随机分余牌、按收牌数决胜、同分比较最大牌</summary>
<h2>Part 1</h2>
<p>this is a two player card game the game starts with a deck of 52 cards represented as unique integers <code>[1...52]</code> the cards are randomly shuffled and then dealt out to both players evenly</p>
<p>on each turn:</p>
<ul>
<li>both players turn over their top-most card</li>
<li>the player with the higher valued card takes the cards and puts them in their scoring pile (scoring 1 point per card)</li>
</ul>
<p>this continues until all the players have no cards left</p>
<p>the player with the highest score wins</p>
<p>if they have the same number of cards in their win pile, tiebreaker goes to the player with the <strong>highest card in their win pile</strong></p>
<h2>Part 2</h2>
<p>Support the ability to play the game with <code>N</code> players. An input to the game will now be a list of strings (of length <code>N</code>) indicating the player names.</p>
<p>The deck contains <code>M</code> cards of distinct integers. It is not guaranteed <code>M % N == 0</code>. If there are leftover cards they should randomly be handed out to remaining players.</p>
<p>i.e. with 17 cards and 5 people: 2 people get 4 cards and 3 get 3 cards</p>
<p>For example the input:</p>
<pre data-lang="Example"><code>game(["Joe", "Jill", "Bob"], 5)</code></pre>
<p>would be a game between 3 players and 5 cards. you should print the name of the player that won the game.</p>
</details>
`,
  '1point3acres': `
<p><small>一亩三分地 · 用户提供的面经整理 · 未附原帖链接</small></p>
<div class="tags"><span>SWE</span><span>simulation</span><span>medium</span></div>
<p><strong>Frequency</strong>　Medium　 <strong>Last asked</strong>　2026-09-29<br><strong>Stage</strong>　phone-screen · onsite-coding</p>
${cardGamePrompt}
<h2>Notes</h2>
<ul>
<li>A classic, recurring Affirm coding problem; shows up in tech screens and onsite coding rounds.</li>
<li>Difficulty is in clean state handling and edge cases (uneven deals, ties, deck exhaustion), not algorithms.</li>
<li>Some rounds frame it as an object-modeling exercise — class design (deck / player / game) is part of the signal, not just the scoring loop.</li>
<li>Tie handling differs between rounds: some score ties as no points, others carry the tied cards in a pot. Clarify before coding.</li>
<li>Scoring rules also vary: some rounds award fixed points per round won, others count collected cards at the end. Pin down the win condition before writing the loop.</li>
<li>Some interviewers hand you test cases to run against; others leave edge cases for you to raise.</li>
<li>Candidates who prepared only hard problems have been caught out by this one — the bar is clean, bug-free modeling, not algorithmic depth.</li>
</ul>
<h2>Preparation</h2>
<ul>
<li>Implement the two-player version first with a clear per-round scoring loop, then refactor to N players so the generalization is a small change.</li>
<li>Handle the leftover-cards discard and round-winner-takes-all scoring explicitly.</li>
<li>Keep the scoring rule (points per round won vs. collected-card count) and leftover handling (discard vs. round-robin deal) behind small, swappable methods so switching variants is a local change. With a round-robin deal hands are uneven, so decide how the final round works once some players are out of cards.</li>
<li>Sketch the class decomposition (Deck / Player / Game) before writing the loop so the "model it" framing doesn't catch you flat.</li>
</ul>
`,

  discuss: `
<section class="comment"><b>badbunny</b>
<p>Thanks for the info!</p><small>0 votes · Sep 19, 2025, 7:09 PM</small></section>
<section class="comment"><b>badbunny</b>
<p>Got the same question</p><small>0 votes · Sep 19, 2025, 12:33 AM</small></section>
<section class="comment"><b>abhave33</b>
<p>for new grad or SWE 2</p><small>0 votes · Jan 10, 2026, 1:47 PM</small></section>
<section class="comment"><b>aaccioly</b>
<p>There was an additional tie-breaker criteria where if both players each win the exact same number of rounds, the player that had the highest card wins.</p><small>0 votes · Mar 24, 2025, 1:13 AM</small></section>
`,

  timeline: `
<h2>Interview history</h2>
<p>See when this question was last asked and where.</p>
<section class="event"><b>Early December, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Mid September, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early September, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early August, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late July, 2025</b> · Asked in Online Assessment (OA)</section>
<section class="event"><b>Early July, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Mid June, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Late May, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Mid April, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Early April, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late March, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early March, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Early March, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Mid February, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early January, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early January, 2025</b> · Asked in Phone Screen</section>
`,

  solution: `
<details class="solution" open>
<summary>Card Game Simulation · 两人及多人 <small>一亩三分地版本 · Python · 补充示例</small></summary>
<p>假设姓名唯一，牌值互异，每张出牌贡献 1 分，整轮归最高牌。最终同分列出所有并列赢家。若牌数不足一轮，所有人得 0 分，没有赢家。</p>
<pre data-lang="Python"><code>from random import shuffle


def rounds(deck, n, *, discard=True):
    stop = len(deck) - len(deck) % n if discard else len(deck)
    for start in range(0, stop, n):
        yield deck[start:start + n]


def game(names, m=52, *, discard=True, points=None):
    n = len(names)
    if n &lt; 2 or len(set(names)) != n or m &lt; 0:
        raise ValueError("Use distinct players and a nonnegative deck size")
    deck = list(range(1, m + 1))
    shuffle(deck)
    scores = dict.fromkeys(names, 0)
    for played in rounds(deck, n, discard=discard):
        winner = max(range(len(played)), key=played.__getitem__)
        scores[names[winner]] += len(played) if points is None else points

    best = max(scores.values())
    winners = [name for name in names if scores[name] == best] if best else []
    return winners, scores


if __name__ == "__main__":
    print(game(["Joe", "Jill"]))
    print(game(["Joe", "Jill", "Bob"], 56))</code></pre>
<p>每次连续发给每人一张，构成一轮。传入 <code>discard=False</code> 可模拟轮流发完，末轮只有持牌者出牌。传入 <code>points=2</code> 可切换为每轮固定两分。同点留池需要允许重复牌面，未包含在本示例中。</p>
</details>
<details class="solution">
<summary>InterviewDB · Part 1 Solution <small>buckethatbd · 3 months ago · Python</small></summary>
<p>Time complexity: <code>O(n)</code> &nbsp; Space complexity: <code>O(n)</code></p>
<pre data-lang="Python"><code># Write your solution here
from collections import deque
from random import shuffle

cards = list(range(1, 53))
shuffle(cards)

player1_hand = deque()
player2_hand = deque()

for i, card in enumerate(cards):
    if i % 2 == 0:
        player1_hand.append(card)
    else:
        player2_hand.append(card)

player1_pile = []
player2_pile = []

while player1_hand and player2_hand:
    card1 = player1_hand.popleft()
    card2 = player2_hand.popleft()

    if card1 &gt; card2:
        player1_pile.append(card1)
        player1_pile.append(card2)
    else:
        player2_pile.append(card1)
        player2_pile.append(card2)

if len(player1_pile) &gt; len(player2_pile):
    print("Player 1 wins!")
elif len(player1_pile) &lt; len(player2_pile):
    print("Player 2 wins!")
elif max(player1_pile) &gt; max(player2_pile):
    print("Player 1 wins!")
else:
    print("Player 2 wins!")</code></pre>
</details>
<details class="solution">
<summary>InterviewDB · Card Game Part 2 <small>buckethatbd · 3 months ago · Python</small></summary>
<pre data-lang="Python"><code># Write your solution here
from collections import deque
from random import shuffle

def game(names, m):
    cards = list(range(1, m + 1))
    shuffle(cards)

    order = list(names)
    shuffle(order)

    hands = {name : deque() for name in names}
    piles = {name : [] for name in names}

    for i, card in enumerate(cards):
        hands[order[i % len(names)]].append(card)

    while any(hands[name] for name in names):
        table = []
        for name in names:
            if hands[name]:
                table.append((hands[name].popleft(), name))

        _ , winner = max(table, key = lambda played: played[0])
        for card, _ in table:
            piles[winner].append(card)

    winner = names[0]
    for name in names[1:]:
        my_score = len(piles[name])
        best_score = len(piles[winner])

        if my_score &gt; best_score:
            winner = name
        elif my_score == best_score and my_score &gt; 0:
            if max(piles[name]) &gt; max(piles[winner]):
                winner = name

    print(winner + " wins!")
    return winner

names = ["Joe", "Bob", "Sue"]

print(game(names, 5))</code></pre>
</details>
`,
};
