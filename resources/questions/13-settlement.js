questionContent[13] = {
  source: "https://www.interviewdb.io/question/affirm/settlement",
  description: `
<p>Background: Affirm provides customers a way to buy something now and pay for it later by issuing them loans. However, the correct parties need to be paid the correct amounts - merchants need to be paid the full amount upfront, even though customers are paying that amount over time. This means that money cannot be dispensed directly from the customers to the merchants. Therefore, in order for the logistics of buy now pay later to happen, money needs to be moved between multiple parties - customers, Affirm, merchants, and third party entities that Affirm works with.</p>
<h2>Part 1</h2>
<p>Given a list of pending transactions and current bank account balances, return how much money each party would have in their bank account after the transactions are actually enacted. return the end of the day balance</p>
<pre data-lang="Python"><code>transaction_list = [[0, 1, 100], [2, 3, 200], [3, 1, 50]] # [sender_id, receiver_id, amount]
start_dict = { 0:0, 1:0, 2:0, 3:0 }</code></pre>
<h2>Part 2</h2>
<p>After some money movements have occurred, the balances between the parties are out of sync, meaning some parties still owe others money. Using the least number of transactions, how can we settle these balances back out to 0 so that nobody owes anybody money?</p>
<pre data-lang="Python"><code># Settled ending balance
# { 0: 0, 1: 0, 2: 0, 3: 0 }
# Unsettled ending balance
# { 0: 100, 1: -50, 2: 0, 3: -20 }
# return transfers and the balance after the settlement</code></pre>
<h3>Example</h3>
<pre data-lang="Python"><code>input1 = { 0: -100, 1: 150, 2: -200, 3: 150 }
input2 = { 0: -800, 1: -500, 2: -100, 3: -100, 4: 100, 5: 100, 6: 1300 }
output1 = (
  [
    [3, 2, 150],
    [1, 2, 50],
    [1, 0, 100]
  ],
  { 0: 0, 1: 0, 2: 0, 3: 0 } # balance after the settlement
)
output2 = (
  [
    [6, 0, 800],
    [6, 1, 500],
    [4, 2, 100],
    [5, 3, 100],
  ],
  { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 } # balance after the settlement
)</code></pre>
`,
  discuss: `
<section class="comment"><b>bruhman</b>
<p>part 2 is leetcode 465</p>
<small>0 votes · Jul 1, 2026, 10:02 PM</small></section>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Late August, 2025</b> · Asked in Phone Screen</section>
`,
  solution: `
<div class="empty"><b>暂无社区解法</b><small>InterviewDB · 0 solutions</small></div>
`
};

addForumNotes(13, 'Transaction Balance & Minimum Settlement',
  ['SWE','greedy','heap','payment','medium'], 'Single report', '2026-04-14', 'onsite-coding',
  '面经版按用户累加带符号的金额，正余额代表债权人。上方 InterviewDB 使用转出方、转入方和金额，且示例的结算方向不同。双堆贪心可结清，但不保证笔数最少。',
  `
<p>Two parts: compute end-of-day balances from a day's transactions, then settle a set of positive/negative balances to zero using the minimum number of transactions (debt-settlement / minimum cash-flow).</p>
<h3>Requirements</h3>
<ul>
<li><strong>Part 1:</strong> given a day's transactions, each <code>(time, userId, amount)</code>, compute each user's <strong>end-of-day balance</strong> by summing amounts. A straight traversal-and-accumulate.</li>
<li><strong>Part 2:</strong> given users' balances (positive = creditors, negative = debtors), settle everyone to zero using the <strong>minimum number of transactions</strong>.</li>
<li>Greedy approach: pair the largest creditor with the largest debtor each step; fully cancel when possible, otherwise partially settle and continue.</li>
</ul>
<h3>Notes</h3>
<ul><li>Part 1 is trivial; Part 2 is the well-known debt-settlement / minimum cash-flow problem.</li>
<li>Watch edge cases: only two parties, or balances that are already zero.</li></ul>
<h3>Preparation</h3>
<ul><li>Implement greedy settlement with two heaps (max-creditor, max-debtor) or sorted lists.</li>
<li>Be aware the fully-minimal version is a subset-partition problem; the greedy pairing is what's expected in the time given.</li></ul>
<blockquote><strong>整理补充 · 贪心反例</strong>　余额为 <code>+12, +8, −8, −7, −5</code> 时，最大对最大依次转 8、7、4、1，共 4 笔。先用债务 8 抵消债权 8，再用 7 和 5 结清 12，只需 3 笔。若要求严格最少，先确认余额和为零，再考虑回溯或子集划分。</blockquote>`);
