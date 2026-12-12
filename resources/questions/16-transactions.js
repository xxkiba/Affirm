questionContent[16] = {
  source: "https://www.interviewdb.io/question/affirm/transactions",
  description: `
<p>You are given a CSV file containing transaction data. Starter code is provided that parses the CSV into a list of dictionaries.</p>

<p>Example:</p>

<pre data-lang="Python"><code>[
  {"user_id": "user_1", "merchant_id": "M_1", "start_time": 2024-07-03T14:30:15, "end_time": 2024-07-03T14:37:15, "status": "Completed", "amount": 78789},
  {"user_id": "user_1", "merchant_id": "M_2", "start_time": 2024-09-03T14:30:15, "end_time": 2024-09-03T14:37:15, "status": "Completed", "amount": 1104},
  {"user_id": "user_2", "merchant_id": "M_1", "start_time": 2024-07-03T09:30:15, "end_time": 2024-07-03T09:37:15, "status": "Completed", "amount": 5501},
  {"user_id": "user_4", "merchant_id": "M_1", "start_time": 2024-07-03T14:30:15, "end_time": 2024-07-03T14:37:15, "status": "Failed",    "amount": 5477},
  {"user_id": "user_3", "merchant_id": "M_1", "start_time": 2024-07-03T14:22:15, "end_time": 2024-07-03T14:26:15, "status": "Completed", "amount": 5477},
]</code></pre>

<p>Implement the following function:</p>

<pre data-lang="Python"><code>def hourly_completed_amounts(merchant_ids):
    pass</code></pre>

<p>Given a list of merchant IDs, calculate the total amount of completed transactions for each merchant, grouped by the number of hours ago the transaction started.</p>

<p>Requirements:</p>

<ol>
<li>Only include transactions with status Completed.</li>

<li>Only consider transactions that started within the last 24 hours.</li>

<li>Group transactions by merchant_id and integer hours ago (0–23).</li>

<li>Calculate hours ago by rounding down the elapsed time between now and start_time.</li>

<li>Return a dictionary mapping each merchant ID to its hourly transaction totals.</li>

</ol>
<p>For example, given <code>now = 2024-07-03T23:30:15</code> and <code>merchant_ids = ["M_1"]</code>, the output is:</p>

<pre data-lang="Python"><code>{
  "M_1": {
    9: 84266,   # 78789 + 5477 (user_1 and user_3, both 9–10 hours ago)
    14: 5501    # user_2
  }
}</code></pre>
`,
  discuss: `
<div class="empty"><b>暂无讨论</b><small>InterviewDB · 0 comments</small></div>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Early November, 2026</b> · Asked in Onsite Interview<div class="tags"><span>SDE</span><span>Mid Level</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Mid April, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Mid April, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Late January, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Late October, 2024</b> · Asked in Phone Screen</section>
<section class="event"><b>Early October, 2024</b> · Asked in Phone Screen</section>
`,
  solution: `
<div class="empty"><b>暂无社区解法</b><small>InterviewDB · 0 solutions</small></div>
`
};

addForumNotes(16, 'Transaction Aggregation by 24-Hour Buckets',
  ['SWE','hashmap','payment','csv','medium'], 'Low', '2025-12-08', 'phone-screen',
  '面经要求使用给定的状态枚举和时间差函数。类型说明用字符串小时键，示例用整数键，面试时应核对返回类型。另有一条关于自备 CSV 测试的评论。',
  `
<p>Read transaction logs (CSV), filter to completed transactions using a given status enum, then aggregate amounts into a nested map bucketed by how many hours ago each transaction occurred (a 'past 24 hours' archival view). A time-diff helper is provided.</p>
<h3>Requirements</h3>
<p>Input: one or more CSV files already parsed into a <code>List&lt;Transaction&gt;</code> (parsing is given). Each transaction has amount, merchantId, status, userId, startTime, and other fields.</p>
<p>Use built-in / provided functions; you must use the given status enum and the given time-diff helper rather than writing your own.</p>
<p>Tasks:</p>
<ol><li>Keep only transactions whose status is completed (filter via the enum).</li>
<li>Aggregate amounts over the past 24 hours, bucketed by the hour difference between each transaction's time and the current time.</li>
<li>Return a nested map <code>Map&lt;String, Map&lt;String, Integer&gt;&gt;</code>: outer key = merchantId, inner key = hour difference, value = summed amount for that bucket.</li></ol>
<p>Follow-up: how would you optimize this for production.</p>
<h3>Examples</h3>
<p>A smaller variant frames the same hour-bucketing on a single log:</p>
<pre data-lang="Text"><code>current time: 12-02 00:00
log:
  12-01 01:00, amount 20
  12-01 02:00, amount 5
output: {23: 20, 22: 5}</code></pre>
<p>(23 hours ago → 20, 22 hours ago → 5.)</p>
<h3>Notes</h3>
<ul><li>The codepad is pre-loaded with ~100+ lines; budget real time to read and infer variable / function semantics before writing.</li>
<li>Getting the hour-difference math and the nested-map construction right is the whole problem; there is no algorithmic trick.</li>
<li>Candidates have been failed for being too slow even with correct, passing solutions—pace matters.</li></ul>
<h3>Preparation</h3>
<ul><li>Practice computing hour-bucket keys from two datetimes and grouping sums into outerKey → innerKey → sum maps.</li>
<li>Be fluent with the language's enum types and datetime arithmetic; unfamiliarity here has directly sunk candidates.</li></ul>
<h3>评论 · 1</h3>
<section class="comment"><b>地里匿名用户6D5IY</b>
<p>Got this today. You are supposed to know the syntax to do the time arithmentic. I was able to look it up in the interview but interviewer was hesitant. And then another problem is to test it. The one in the interview is random csv file. Interviewer want me to add my own. which was complex in its own way. I was able to code it. but not test it. Expecting reject.</p>
<small>红豆大福 · 3 月前 · 加米 1</small></section>`);
