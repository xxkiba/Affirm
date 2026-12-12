const hitCounterPrompt = `
<p>Implement a hit counter that records timestamped hits and returns the number of hits in the last 5 minutes (LeetCode 'Design Hit Counter'–style), with the interviewer probing details closely.</p>
<h3>Requirements</h3>
<ul><li>Implement a hit counter supporting <code>hit(timestamp)</code> and a query returning the number of hits in the past 5 minutes (300 seconds).</li>
<li>Per the candidate, this is essentially the standard LeetCode "Design Hit Counter" problem.</li></ul>`;

questionContent[18] = {
  aliases: ['Design Hit Counter', '点击计数器', '滑动窗口'],
  description: hitCounterPrompt + `
<h3>补充示例 · 300 秒窗口</h3>
<p>以下示例假设读写时间戳均以整秒计且不递减，统计区间为 <code>(t − 300, t]</code>。同一秒的多次请求分别计数。面试时先确认边界和乱序要求。</p>
<pre data-lang="Python"><code>counter = HitCounter()
counter.hit(1)
counter.hit(1)
counter.hit(300)
assert counter.getHits(300) == 3
assert counter.getHits(301) == 1
assert counter.getHits(600) == 0</code></pre>`,
  discuss: '<div class="empty"><b>本次面经未附评论</b></div>',
  timeline: interviewHistory([['2025-10-01','Phone Screen','一亩三分地 · Last asked']]),
  solution: `
<details class="solution" open>
<summary>按秒合并的队列 <small>Python · 补充示例</small></summary>
<p>每个活跃秒保存一个计数。读写前移除所有不在窗口内的秒，同时从总数中扣除对应请求。</p>
<pre data-lang="Python"><code>from collections import deque


class HitCounter:
    def __init__(self):
        self.buckets = deque()
        self.total = 0

    def _expire(self, timestamp):
        while self.buckets and self.buckets[0][0] &lt;= timestamp - 300:
            _, count = self.buckets.popleft()
            self.total -= count

    def hit(self, timestamp):
        self._expire(timestamp)
        if self.buckets and self.buckets[-1][0] == timestamp:
            self.buckets[-1][1] += 1
        else:
            self.buckets.append([timestamp, 1])
        self.total += 1

    def getHits(self, timestamp):
        self._expire(timestamp)
        return self.total</code></pre>
<p>每个桶至多入队和出队各一次，均摊时间 O(1)，最多保留 300 个桶。一次跨越长时间间隔的查询最多移除 300 个桶。此实现假定单线程、无乱序。</p>
<p>高吞吐场景可用 300 个循环槽，按时间戳取模定位，并用槽内的绝对时间判断是否过期。并发读写需要同步淘汰、更新和读取。若窗口很长且请求稀疏，队列只占用有请求的秒对应的空间。</p>
</details>`
};

addForumNotes(18, 'Hit Counter', ['SWE','queue','metrics','data-structure','easy'],
  'Single report', '2025-10-01', 'phone-screen',
  '来源为一亩三分地。窗口示例与 Python 实现为额外练习，原面经只给出需求和备考方向。',
  hitCounterPrompt + `
<h3>Notes</h3>
<p>A single round on one problem, but the interviewer asks for fine-grained details and follow-ups.</p>
<h3>Preparation</h3>
<ul><li>Implement with a queue of timestamps (evict entries older than 300s on each query).</li>
<li>Be ready to discuss the bucketed-array optimization for high throughput and the concurrency / large-time-range follow-ups.</li></ul>`);
