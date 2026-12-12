const trustScoreProblem = `
<h2>User Trust Score from Transaction Logs</h2>
<p>A two-part log-processing problem: find users active across two days with enough order-type variety, then compute a 'trust score' for a new purchase from a user's historical order types and amount range. Streaming follow-up.</p>
<h3>Part 1</h3>
<p>Given two log files representing two days, each row <code>&lt;date, userId, orderType, amount&gt;</code>. Return the list of userIds that appear on <strong>both days</strong> and have <strong>at least two unique order types</strong> (e.g. phone, web, app).</p>
<h3>Part 2</h3>
<p>For a new purchase <code>(userId, orderType, amount)</code>, compute a trust score = sum of two components:</p>
<ul>
<li><strong>Order-type component:</strong> 50 if this orderType has been seen before for the user, else 0.</li>
<li><strong>Amount component:</strong> 50 if amount is within the user's historical <code>[min, max]</code> amount range; if below the min or above the max, subtract 10 points per 10% of deviation beyond the boundary.</li>
</ul>
<p>Return the total.</p>`;

questionContent[10] = {
  aliases: ['User Trust Score from Transaction Logs', '用户信任分', '交易日志'],
  source: "https://www.interviewdb.io/question/affirm/order-logs",
  description: `
<div class="forum-note"><a href="#10-4">面经与 Part 1 后续讨论 ↗</a>　主版本按面经字段顺序解析。第 2 列是用户 ID，第 3 列是订单类型。</div>
${trustScoreProblem}
<h3>计分示例</h3>
<p>假设某用户两天内分别有 Web 订单 100 和 Store 订单 200。下列新订单均独立计分。</p>
<table><thead><tr><th>新订单</th><th>类型分</th><th>金额分</th><th>总分</th></tr></thead><tbody>
<tr><td>Web · 100</td><td>50</td><td>50</td><td>100</td></tr>
<tr><td>App · 200</td><td>0</td><td>50</td><td>50</td></tr>
<tr><td>Store · 80</td><td>50</td><td>50 − 20</td><td>80</td></tr>
<tr><td>App · 220</td><td>0</td><td>50 − 10</td><td>40</td></tr>
</tbody></table>
<blockquote><strong>先确认规则</strong>　例如 230 比上界 200 高 15%，是扣 10、15 还是 20 分？面经没有指定取整方式、金额分下限、历史边界为零的处理，也没有说明是否只给 Part 1 入选用户计分。</blockquote>
<details class="forum-original"><summary>InterviewDB 变体 · 第 2 列为贷款类型，第 3 列为用户 ID，按每 1% 扣 1 分</summary>
<h2>Part 1</h2>

<p>Affirm is building a new system to help our well-established users avoid loan declinations. In order to facilitate this new system, we would like you to help us determine once a user has reached a threshold where the user has enough existing behavior for that to be a reliable signal.</p>

<p>For the purposes of this interview, we will be passing in two days’ worth of log files where each entry represents a transaction a user has made.</p>

<p>Each log file will be represented by an array of string log lines in the following format: <code>"Datestring,LoanType,UserID,LoanAmount"</code></p>

<p>You are asked to iterate through these and find all users that have made transactions on at least two different days and with at least two different loan types. For this coding problem, these will be the characteristics that define a well-established user.</p>

<p>Your result should be a list of UserID(s) that meet both criteria:</p>

<ol>
<li>They had loans on both days represented in the log files.</li>

<li>They had at least two different loan types in total.</li>

</ol>
<p>For now, we’ll focus on a working solution, and then we can adjust or build on it afterward.</p>

<h3>Example Log File 1</h3>

<pre data-lang="Python"><code>[
    "2025-01-01,Store,uuid1,100",
    "2025-01-01,Store,uuid2,500",
    "2025-01-01,Web,uuid4,100",
    "2025-01-01,Web,uuid1,150"
]</code></pre>

<h3>Example Log File 2</h3>

<pre data-lang="Python"><code>[
    "2025-01-02,Phone,uuid1,250",
    "2025-01-02,Store,uuid2,1100",
    "2025-01-02,Web,uuid3,900",
    "2025-01-02,Phone,uuid3,600",
    "2025-01-02,Store,uuid4,200"
]</code></pre>

<h3>Example Output</h3>

<pre data-lang="Python"><code>["uuid1", "uuid4"]</code></pre>

<p>Why: <code>uuid1</code> appears on both days (Store/Web on day 1, Phone on day 2 → 3 loan types) and <code>uuid4</code> appears on both days (Web on day 1, Store on day 2 → 2 loan types). <code>uuid2</code> is on both days but only ever <code>Store</code> (1 loan type). <code>uuid3</code> is only on day 2.</p>

<h3>Starter Code</h3>

<pre data-lang="Python"><code>import sys
from typing import List, Tuple


def find_established_users(log_a: List[str], log_b: List[str]) -&gt; List[str]:
    result = []
    return result


    # Uncomment here and in main() for manual testing purposes only. Comment
    # out when running automated tests.
    # def manual_test():
    #     log_a = [
    #         "2025-01-01,Store,uuid1,100",
    #         "2025-01-01,Store,uuid2,500",
    #         "2025-01-01,Web,uuid4,100",
    #         "2025-01-01,Web,uuid1,150",
    #     ]
    #     log_b = [
    #         "2025-01-02,Phone,uuid1,250",
    #         "2025-01-02,Store,uuid2,1100",
    #         "2025-01-02,Web,uuid3,900",
    #         "2025-01-02,Phone,uuid3,600",
    #         "2025-01-02,Store,uuid4,200",
    #     ]
    #     established_users = find_established_users(log_a, log_b)
    #     print(established_users)


def process_stdin_lines(stdin_lines: List[str]) -&gt; Tuple[List[str], List[str]]:
    log_a_lines = []
    log_b_lines = []
    processed_log_a = False

    for line in stdin_lines:
        line = line.strip()
        if not line or "#" in line:
            continue
        if "END_LOG_A" in line:
            processed_log_a = True
            continue
        try:
            parts = [p.strip() for p in line.split(",")]
            if len(parts) &lt; 4:
                raise ValueError("Incomplete data")
        except Exception as e:
            print(f"Skipping malformed loan line: \\"{line}\\", Error: {e}", file=sys.stderr)
            continue

        if not processed_log_a:
            log_a_lines.append(line)
        else:
            log_b_lines.append(line)

    return log_a_lines, log_b_lines


def read_stdin() -&gt; Tuple[List[str], List[str]]:
    try:
        all_input = sys.stdin.read()
    except Exception as e:
        print(f"Error reading from stdin: {e}", file=sys.stderr)
        return [], []

    stdin_lines = all_input.splitlines()
    return process_stdin_lines(stdin_lines)


if __name__ == "__main__":
    # manual_test()  # Uncomment for manual testing purposes only.
    #                # Comment out when running automated tests.
    ...</code></pre>

<h2>Part 2</h2>

<p>Now that we have our base logic for established users, we want to add functionality for measuring an incoming transaction’s trust score. The design of this functionality is up to you, based on the requirements below.</p>

<p>An incoming transaction’s trust score will be generated using <code>UserID, LoanType, and RequestedAmount</code> parameters.</p>

<p>This new interface will return a score between 0 and 100 representing how certain we are this transaction is legitimate.</p>

<p>Your solution in Part 1 returns a list of established users. Now for this part, if the user associated with the given transaction is in that list, then calculate the transaction’s trust score. If not, the transaction’s trust score will be 0.</p>

<p>Trust score will be computed in two halves:</p>

<ol>
<li>LoanType matching can get the user 50 total points.</li>

<li>Amount threshold can get the user 50 total points.</li>

</ol>
<p>The resulting trust score will be the two halves added together.</p>

<h3>LoanType matching</h3>

<p>Users that do have enough data will have a score of 50 in the LoanType matching if the LoanType has been seen before, and a score of 0 for this half if not.</p>

<h3>Amount threshold</h3>

<p>The amount threshold score starts at <strong>50</strong> points for an established user.
If the presented amount is <strong>greater than the highest</strong> the user has taken or <strong>less than the lowest</strong> the user has taken, then we will
remove points from the amount threshold score based on the percentage away from the current bound it is: <strong>1 point per percentage</strong>.</p>

<p>For example, remove 10 points if the presented amount is 10% greater than the highest loan amount for the user.</p>

<h3>More detailed examples</h3>

<p>In our example log files <code>uuid4</code> has taken two loan types: <code>Web</code> and <code>Store</code>, for values ranging from <strong>100-200</strong>.</p>

<p>Consider the following input/output pairs for the new Trust Score functionality:</p>

<table><thead><tr><th>Input</th><th>Output</th><th>Reason</th></tr>
</thead><tbody><tr><td><code>('uuid4', 'Web', 100)</code></td><td><code>100</code></td><td>Matching LoanType, amount is within previous bounds.</td></tr>
<tr><td><code>('uuid4', 'Phone', 120)</code></td><td><code>50</code></td><td>New LoanType, amount within previous bounds.</td></tr>
<tr><td><code>('uuid4', 'Store', 80)</code></td><td><code>80</code></td><td>Matching LoanType, amount lower than lowest bound by 20%.</td></tr>
<tr><td><code>('uuid4', 'Phone', 280)</code></td><td><code>10</code></td><td>New LoanType, amount greater than highest bound by 40%.</td></tr>
</tbody></table>

<h3>Clarification</h3>

<p>Because these new transactions represent <strong>pending</strong> information, we should <strong>NOT</strong> use the new information to extend the trusted LoanTypes or Amount bounds.</p>
</details>
`,
  '1point3acres': `
<p><small>一亩三分地 · 用户提供的面经整理 · 未附原帖链接</small></p>
<div class="tags"><span>SWE</span><span>hashmap</span><span>simulation</span><span>payment</span><span>medium</span></div>
<p><strong>Frequency</strong>　Medium　 <strong>Last asked</strong>　2026-10-28<br><strong>Stage</strong>　phone-screen · onsite-coding</p>
${trustScoreProblem}
<h2>Approach</h2>
<p>Straightforward bookkeeping over per-user history (set of order types, min/max amount); the scoring formula is the part to get exactly right.</p>
<p>Part 1 needs nothing more than a map + set.</p>
<p>Part 2 first needs the user's prior history (order types seen, amount range) assembled, then the score computed from it — this is where most of the round's time goes.</p>
<h2>Pitfalls</h2>
<ul>
<li>Clarify the boundary handling and rounding of the 10%-per-10-points penalty before coding.</li>
<li>Part 2 calls directly into Part 1's data — structure Part 1's per-user aggregates as reusable state/functions up front, or you'll pay a mid-round refactor.</li>
<li>The prompt is long relative to its difficulty, and the interviewer may stay quiet the whole round; budget reading time and narrate progress yourself.</li>
<li>Part 2 can consume nearly all remaining time; candidates have finished it right at the buzzer.</li>
</ul>
<h2>Follow-ups</h2>
<ol><li>Handle the input as a stream of logs instead of files.</li>
<li>What would it take to ship this to production?</li>
<li>How would you handle input logs that are extremely large?</li></ol>
<h3>Part 1 补充 · stdin 版本的后续讨论</h3>
<p><small>用户补充题面 · 以下为备考参考，适用于只筛选用户组 A 的版本。</small></p>
<p>首行给出 <code>n m</code>，随后两组记录均为 <code>user loan_type amount</code>，日期由组别决定。两天都有交易且累计使用至少两种贷款类型的用户，按字典序升序输出，空格分隔。无结果也要输出一个换行。</p>
<h3>时间和空间复杂度</h3>
<p>每个用户只需保存两天的出现标记、首次贷款类型和是否见过不同类型。读到第二种类型即可置位，无需保存其余类型或金额。设 U 为用户总数，K 为合格用户数。按哈希操作平均常数时间、字符串比较按常数计，扫描耗时 O(n + m)，排序耗时 O(K log K)，总辅助空间 O(U)。</p>
<h3>边界测试</h3>
<table><thead><tr><th>输入情形</th><th>预期</th></tr></thead><tbody>
<tr><td>两天都为空，或任意一天为空</td><td>输出空行</td></tr>
<tr><td>同一用户只在第一天用过两种类型</td><td>不入选，缺少第二天记录</td></tr>
<tr><td>两天都重复使用 auto，金额不同</td><td>不入选，只有一种类型</td></tr>
<tr><td>第一天使用 auto 和 home，第二天只用 auto，金额均为 0</td><td>入选一次，类型按两天合并统计</td></tr>
<tr><td>zoe 和 alice 均入选，zoe 先出现</td><td>输出 <code>alice zoe</code></td></tr>
<tr><td>两天各 10⁵ 条，集中在同一用户</td><td>验证重复记录不会使该用户的状态随记录数增长</td></tr>
</tbody></table>
<h3>高并发、存储与生产风险</h3>
<ul>
<li><strong>并发更新：</strong>按用户分区，让同一用户的事件由同一消费者处理。多写入方共享状态时，用原子更新或版本检查，避免两个请求互相覆盖当天标记或类型信息。</li>
<li><strong>数据存储：</strong>固定两天可按窗口和用户保存汇总。滚动窗口则按业务日期和用户分开存，每天最多保留两种不同类型，查询时合并两天，避免旧类型过期后仍被计入。</li>
<li><strong>重放与迟到：</strong>重复设置标记不会重复计数。明确业务时区、跨日边界和允许迟到时间，迟到数据到达后重算受影响用户，按窗口和用户覆盖旧结果。</li>
<li><strong>规模与隐私：</strong>监控热门分区和处理延迟。分区输出各自有序后再做多路归并，保证全局字典序。筛选不依赖金额，避免把金额写入汇总表或调试日志。</li>
</ul>
<h2>Preparation</h2>
<ul>
<li>Build per-user aggregates (seen order types, min/max amount) in one pass, then a pure scoring function over them.</li>
<li>Think through the streaming variant: incremental min/max and counts as records arrive.</li>
<li>Sketch the large-input answer ahead of time: process logs incrementally and keep only per-user aggregates in memory rather than raw rows.</li>
</ul>
`,
  discuss: `
<section class="comment"><b>aj1995</b>
<p>exactly as written</p>
<small>0 votes · Dec 2, 2026, 5:28 PM</small></section>
<section class="comment"><b>↳ jman123</b>
<p>for what round? and is this for new grad/early career?</p>
<small>0 votes · Dec 2, 2026, 9:09 PM</small></section>
<section class="comment"><b>Anonymous</b>
<p>Got asked this</p>
<small>0 votes · Mar 8, 2026, 2:28 PM</small></section>
<section class="comment"><b>↳ asdkqqq</b>
<p>onsite or phone?</p>
<small>0 votes · Mar 9, 2026, 6:18 PM</small></section>
<section class="comment"><b>↳ jgcbrightside</b>
<p>i got asked this as well. phone.</p>
<small>0 votes · Mar 18, 2026, 12:51 PM</small></section>
<section class="comment"><b>↳ starboy</b>
<p>is it for SWE 2?</p>
<small>0 votes · Mar 26, 2026, 3:20 AM</small></section>
<section class="comment"><b>↳ jgcbrightside</b>
<p>It was for senior, but I don't think screens are different</p>
<small>1 vote · Mar 26, 2026, 3:27 AM</small></section>
<section class="comment"><b>↳ starboy</b>
<p>Did you get a frontend-focused interview for the second coding round? This is completely new for me, and I can not locate anything on the internet. It is for software engineer 2 role. Any help would be appreciated.</p>
<small>0 votes · Apr 8, 2026, 6:07 PM</small></section>
<section class="comment"><b>↳ Maria</b>
<p>Same, got a FE interview any idea on what kind of questions gets asked</p>
<small>0 votes · Nov 2, 2026, 5:53 PM</small></section>
<section class="comment"><b>↳ anth67717</b>
<p>anything here?</p>
<small>0 votes · Dec 9, 2026, 12:19 AM</small></section>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Early December, 2026</b> · Asked in Phone Screen<div class="tags"><span>Software Engineer II</span><span>Mid Level</span><span>NA (North America)</span><span>General</span></div></section>
<section class="event"><b>Early November, 2026</b> · Asked in Onsite Interview<div class="tags"><span>Software Engineer</span><span>Intern</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Late October, 2026</b> · Asked in Phone Screen<div class="tags"><span>Backend Engineer</span><span>Senior</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Mid October, 2026</b> · Asked in Phone Screen<div class="tags"><span>Software Engineer</span><span>Senior</span><span>NA (North America)</span><span>N/A</span></div></section>
<section class="event"><b>Late September, 2026</b> · Asked in Phone Screen<div class="tags"><span>Backend Engineer</span><span>Senior</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Early September, 2026</b> · Asked in Phone Screen<div class="tags"><span>Backend Engineer</span><span>Senior</span><span>NA (North America)</span><span>Data Lake</span></div></section>
<section class="event"><b>Early August, 2026</b> · Asked in Phone Screen<div class="tags"><span>Software Engineer II</span><span>Mid Level</span><span>NA (North America)</span><span>Money Movement</span></div></section>
<section class="event"><b>Mid July, 2026</b> · Asked in Onsite Interview<div class="tags"><span>Senior Software Engineer</span><span>Senior</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Late March, 2026</b> · Asked in Phone Screen</section>
<section class="event"><b>Mid March, 2026</b> · Asked in Phone Screen</section>
<section class="event"><b>Early March, 2026</b> · Asked in Phone Screen<div class="tags"><span>Senior Software Engineer</span></div></section>
<section class="event"><b>Early March, 2026</b> · Asked in Phone Screen</section>
<section class="event"><b>Early February, 2026</b> · Asked in Phone Screen</section>
<section class="event"><b>Early November, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late October, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late August, 2025</b> · Asked in Onsite Interview</section>
`,
  solution: `
<details class="solution" open>
<summary>Trust Score · 单遍汇总与独立计分 <small>一亩三分地版本 · Python · 补充示例</small></summary>
<p>示例假设金额以正整数分记录，每满 10% 扣 10 分，金额分最低为 0。默认只给两天均活跃且类型达标的用户计分，传入 <code>eligible_only=False</code> 可对所有有历史记录的用户计分。新订单不会改变历史。</p>
<pre data-lang="Python"><code>from dataclasses import dataclass, field
from itertools import chain


@dataclass
class History:
    low: int
    high: int
    days: set = field(default_factory=set)
    types: set = field(default_factory=set)

    def eligible(self):
        return len(self.days) &gt;= 2 and len(self.types) &gt;= 2


def ingest(history, line):
    day, user, kind, raw = map(str.strip, line.split(","))
    value = int(raw)
    if value &lt;= 0:
        raise ValueError("Expected a positive historical amount")
    if user not in history:
        history[user] = History(value, value)
    h = history[user]
    h.days.add(day)
    h.types.add(kind)
    h.low = min(h.low, value)
    h.high = max(h.high, value)


def summarize(day_one, day_two):
    history = {}
    for line in chain(day_one, day_two):
        ingest(history, line)
    users = [user for user, h in history.items() if h.eligible()]
    return users, history


def trust_score(history, user, kind, amount, *, eligible_only=True):
    h = history.get(user)
    if h is None or (eligible_only and not h.eligible()):
        return 0
    type_score = 50 if kind in h.types else 0
    boundary = min(h.high, max(h.low, amount))
    steps = abs(amount - boundary) * 10 // boundary
    return type_score + max(0, 50 - 10 * steps)</code></pre>
<p>流式输入可逐条调用 <code>ingest</code>。如果只需判断是否有两个不同日期，日期集合收集到两个后就可以停止增长。若改成滚动两天的窗口，还需处理旧记录过期。</p>
</details>
<details class="solution">
<summary>InterviewDB 变体 · Java Solution <small>jgcbrightside · 9 months ago · Java / Python</small></summary>
<blockquote>整理注记　InterviewDB 题干按偏离百分比逐点扣分。下方社区原解采用分档规则，且超出 40% 后没有继续扣分。两者的输出可能不同。</blockquote>
<h3>Python · 两种计分规则对照</h3>
<p>默认按题干计算，假设历史金额为正，金额部分最低为 0 分，小数分保留。传入 <code>community=True</code> 可复现下方 Java 解法的分档逻辑。两种模式都只读取历史记录。</p>
<pre data-lang="Python"><code>from collections import defaultdict
from decimal import Decimal
from itertools import chain


class Solution:
    def __init__(self, log_a, log_b):
        self.types = defaultdict(set)
        self.bounds = {}
        days = defaultdict(set)
        for line in chain(log_a, log_b):
            date, kind, user, raw = map(str.strip, line.split(","))
            amount = Decimal(raw)
            days[user].add(date)
            self.types[user].add(kind)
            low, high = self.bounds.get(user, (amount, amount))
            self.bounds[user] = min(low, amount), max(high, amount)
        self.established = {
            u for u in days if len(days[u]) &gt;= 2 and len(self.types[u]) &gt;= 2
        }

    def credit_score(self, user, kind, amount, *, community=False):
        if user not in self.established:
            return 0
        base = 50 if kind in self.types[user] else 0
        low, high = self.bounds[user]
        value = Decimal(str(amount))
        if low &lt;= value &lt;= high:
            return base + 50
        bound = low if value &lt; low else high
        percent = abs(value - bound) * 100 / bound
        if community:
            if percent &lt;= 10:
                return base - 10
            if percent &lt;= 40:
                return base - 20
            return base
        return base + max(0, 50 - percent)


def find_established_users(log_a, log_b):
    return sorted(Solution(log_a, log_b).established)</code></pre>
<p>例如历史金额为 100–200，贷款类型已出现，申请金额为 80。题干得到 80 分，社区版本得到 30 分。</p>
<details class="original-code"><summary>InterviewDB 原文与 Java 代码</summary>
<h1>Affirm: Live Coding Interview 2026-03-10 - Senior Software Engineer Technical Coding Screen [PASSED]</h1>

<p>Two-phase exercise building on top of the same <code>Solution</code> class. Phase 1 is data parsing + filtering. Phase 2 adds scoring logic that depends on Phase 1 state, forcing a refactor.</p>

<hr>
<h2>Phase 1: Find Established Users</h2>

<p>Given two lists of log lines (representing transactions from different sources), identify <strong>established users</strong>. A user is established if they meet <strong>both</strong> conditions:</p>

<ol>
<li>They have used <strong>at least 2 different loan types</strong></li>

<li>They have taken loans on <strong>at least 2 different dates</strong></li>

</ol>
<p>Each log line follows this format:</p>

<pre data-lang="Text"><code>YYYY-MM-DD,loanType,userId,amount</code></pre>

<p>Examples:</p>

<pre data-lang="Text"><code>"2025-09-03,Web,uuid1,100"
"2025-08-07,Mobile,uuid2,50"
"2025-09-02,Store,uuid4,200"</code></pre>

<h3>Solution</h3>

<pre data-lang="Java"><code>class Solution {

    static List&lt;String&gt; findEstablishedUsers(List&lt;String&gt; logA, List&lt;String&gt; logB) {
        Map&lt;String, Set&lt;String&gt;&gt; userLoanTypes = new HashMap&lt;&gt;();
        Map&lt;String, Set&lt;String&gt;&gt; userDates = new HashMap&lt;&gt;();

        List&lt;String&gt; allLogs = new ArrayList&lt;&gt;();
        allLogs.addAll(logA);
        allLogs.addAll(logB);

        for (String line : allLogs) {
            String[] parts = line.split(",");
            String date = parts[0];
            String loanType = parts[1];
            String userId = parts[2];

            userLoanTypes.computeIfAbsent(userId, k -&gt; new HashSet&lt;&gt;()).add(loanType);
            userDates.computeIfAbsent(userId, k -&gt; new HashSet&lt;&gt;()).add(date);
        }

        List&lt;String&gt; result = new ArrayList&lt;&gt;();
        for (String userId : userLoanTypes.keySet()) {
            if (userLoanTypes.get(userId).size() &gt;= 2 &amp;&amp; userDates.get(userId).size() &gt;= 2) {
                result.add(userId);
            }
        }

        return result;
    }
}</code></pre>

<hr>
<h2>Phase 2: Credit Score for New Transactions</h2>

<p>Given an incoming transaction <code>(userId, loanType, amount)</code>, compute its credit score. Only established users get scored; everyone else returns 0.</p>

<h3>Scoring rules</h3>

<table><thead><tr><th>Rule</th><th>Condition</th><th>Points</th></tr>
</thead><tbody><tr><td>1</td><td>User has used the same <code>loanType</code> before</td><td>+50</td></tr>
<tr><td>2</td><td>Amount is within <code>[minAmount, maxAmount]</code> of all user transactions</td><td>+50</td></tr>
<tr><td>3</td><td>Amount is outside rule 2 bounds but within ±10% of those bounds</td><td>−10</td></tr>
<tr><td>4</td><td>Amount is outside rule 3 bounds but within ±40% of those bounds</td><td>−20</td></tr>
</tbody></table>

<p>Rules 2, 3, and 4 are <strong>mutually exclusive tiers</strong>. Example with <code>min=100, max=200</code>:</p>

<pre data-lang="Text"><code>[60 ......... 90 ... 100 ========= 200 ... 220 ......... 280]
     -20        -10         +50          -10         -20</code></pre>

<h3>Solution</h3>

<p>Requires refactoring Phase 1: promote maps to class fields, track min/max amounts during ingestion, and store the established user set.</p>

<pre data-lang="Java"><code>class Solution {

    static Map&lt;String, Set&lt;String&gt;&gt; userLoanTypes = new HashMap&lt;&gt;();
    static Map&lt;String, Set&lt;String&gt;&gt; userDates = new HashMap&lt;&gt;();
    static Map&lt;String, Double&gt; userMinAmount = new HashMap&lt;&gt;();
    static Map&lt;String, Double&gt; userMaxAmount = new HashMap&lt;&gt;();
    static Set&lt;String&gt; establishedUsers = new HashSet&lt;&gt;();

    static List&lt;String&gt; findEstablishedUsers(List&lt;String&gt; logA, List&lt;String&gt; logB) {
        List&lt;String&gt; allLogs = new ArrayList&lt;&gt;();
        allLogs.addAll(logA);
        allLogs.addAll(logB);

        for (String line : allLogs) {
            String[] parts = line.split(",");
            String date = parts[0];
            String loanType = parts[1];
            String userId = parts[2];
            double amount = Double.parseDouble(parts[3]);

            userLoanTypes.computeIfAbsent(userId, k -&gt; new HashSet&lt;&gt;()).add(loanType);
            userDates.computeIfAbsent(userId, k -&gt; new HashSet&lt;&gt;()).add(date);
            userMinAmount.merge(userId, amount, Math::min);
            userMaxAmount.merge(userId, amount, Math::max);
        }

        List&lt;String&gt; result = new ArrayList&lt;&gt;();
        for (String userId : userLoanTypes.keySet()) {
            if (userLoanTypes.get(userId).size() &gt;= 2 &amp;&amp; userDates.get(userId).size() &gt;= 2) {
                result.add(userId);
                establishedUsers.add(userId);
            }
        }
        return result;
    }

    static int creditScore(String userId, String loanType, String amount) {
        if (!establishedUsers.contains(userId)) return 0;

        int score = 0;
        double amt = Double.parseDouble(amount);
        double min = userMinAmount.get(userId);
        double max = userMaxAmount.get(userId);

        // Rule 1: same loan type used before
        if (userLoanTypes.get(userId).contains(loanType)) {
            score += 50;
        }

        // Rules 2, 3, 4: amount range tiers (mutually exclusive)
        if (amt &gt;= min &amp;&amp; amt &lt;= max) {
            score += 50;
        } else {
            double lowerBound10 = min * 0.9;
            double upperBound10 = max * 1.1;
            double lowerBound40 = min * 0.6;
            double upperBound40 = max * 1.4;

            if (amt &gt;= lowerBound10 &amp;&amp; amt &lt;= upperBound10) {
                score -= 10;
            } else if (amt &gt;= lowerBound40 &amp;&amp; amt &lt;= upperBound40) {
                score -= 20;
            }
        }

        return score;
    }
}</code></pre>
<p><a href="https://www.interviewdb.io/question/affirm/order-logs/solutions/41995349-461c-466c-acf5-a33d3005b6af" target="_blank" rel="noreferrer">InterviewDB · Java Solution</a> · 0 comments</p></details></details>
`
};
