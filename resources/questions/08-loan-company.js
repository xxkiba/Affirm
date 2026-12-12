const loanRequirements = `
<h2>Requirements</h2>
<ul>
<li>You are given a mapping of parent company → list of child companies, e.g. <code>AA: [BB, CC]</code>, <code>DD: [AA]</code>. A company can itself be the child of another parent, so hierarchies chain (<code>CC → AA → DD</code>).</li>
<li><strong>Part 1 — Loan aggregation:</strong> for each customer's loan, resolve the company on the loan to its <strong>topmost parent</strong> (follow the parent chain until a company has no parent) and record/aggregate the loan under that top-level company. Print each loan's resulting info.</li>
<li><strong>Part 2 — Transaction matching:</strong> given a stream of transaction requests (each carrying a company / identifier), find which Part-1 loan each transaction matches.</li>
<li>Follow-up: how would you productionize this, or handle it as a continuous stream of requests.</li>
<li>The parent-company mapping may be nested through many levels, but the hierarchy is acyclic.</li>
</ul>
<h3>Edge cases</h3>
<ul>
<li>A parent company may have <strong>no child companies</strong> — guard map lookups before updating. This is the single most common bug.</li>
<li>Be careful updating the nested map; missing keys are where candidates stall.</li>
</ul>`;

questionContent[8] = {
  aliases: ['Loan Aggregation & Transaction Matching', 'Parent-Company Resolution', '贷款聚合', '交易匹配'],
  description: `
<div class="forum-note"><a href="#8-4">一亩三分地 · 面经与备考建议 ↗</a><br>按面经版本，使用给定的类和辅助函数。父子关系无环，可以逐级向上查找。先通过 Part 1，再按实际给出的条件完成匹配。</div>
<h2>Loan Aggregation &amp; Transaction Matching (Parent-Company Resolution)</h2>
${loanRequirements}
<blockquote><strong>面试时先确认</strong>　这份面经没有说明按原门店还是顶层公司匹配，也没有规定金额上限或多笔贷款同时匹配时的优先级。下方 InterviewDB 版本另有这些细则，并要求创建贷款时常数时间查找。</blockquote>
<details class="forum-original"><summary>InterviewDB 变体 · O(1) 查找、代码框架与交易匹配细则</summary>
<h2>Part 1</h2>
<p>We need to implement a method that records loans created by users and saves them to a datastore:</p>
<pre data-lang="Python"><code>def create_loan(loan_id, user_id, store, amount):
    # TODO: Save the loan to datastore</code></pre>
<p><strong>Requirements:</strong> One of the inputs to this method is "store", which is the particular store a user shopped at, but in the Loan datastore, we need to save the topmost parent company for billing purposes.</p>
<p>To figure out the parent company, we will be provided with a list of mappings of parent companies to their child store or stores. Each child store can only have one parent company. The topmost parent company may be multiple layers away. ex: Alphabet: Google, Gemini, Pixel</p>
<p>You should assume that <code>merchant_mapping_db</code> and <code>loan_creation_requests</code> may change and you cannot modify those structures. So anytime create_loan is called with "Google", the Loan object saved should have "Alphabet" as merchant.</p>
<p><strong>Important:</strong> Because create_loan will be called frequently and in a latency-sensitive user path, we need it to be extremely quick, and run in constant time.</p>
<h3>Starter code</h3>
<pre data-lang="Python"><code>merchant_mapping_db = {
    "RetailPark": ["DonutLife", "WatchWater"],
    "MegaMart": ["QuickShop", "DiscountDepot"],
    "ValueStore": ["OkayBuy"]
}

@dataclass
class Loan:
    loan_id: int
    user_id: str
    merchant: str
    amount: int

    def __str__(self) -&gt; str:
        return f"{self.loan_id} - {self.merchant} - {self.user_id} - {self.amount}"


class AffirmCardLoanDB:
    def __init__(self) -&gt; None:
        self.loans = []

    def create_loan(self, loan_id, user_id, store, amount):
        loan = Loan(0, 'user','merchant', 12345)
        self.loans.append(Loan)
        print(loan)</code></pre>
<h2>Part 2</h2>
<p>Match incoming transactions to loans based on following rules:</p>
<ul>
<li>Total matched transactions cannot exceed loan amount</li>
<li>Transaction userId must match loan User Id</li>
<li>If multiple loans match, use the one with lowest id</li>
<li>Transaction store must match loan store ( using merchant hierarchy)</li>
</ul>
<h3>Merchant hierarchy example</h3>
<pre data-lang="Text"><code>Alphabet: Google, Gemini
Google: Pixel, Nest</code></pre>
<p>A "Pixel" transaction matches only "Pixel" loans, not "Nest" loans</p>
<h3>Input format</h3>
<pre data-lang="Text"><code>txn-id, store-name, txn-amount, user-id
Example: 0,ShopWorld,100,user-1</code></pre>
<h3>Output format</h3>
<pre data-lang="Text"><code>transaction {txn-id}, loan {loan-id}
Example: transaction 0, loan 0</code></pre>
<blockquote><strong>整理注记</strong>　Part 1 保存的母公司用于结算。Part 2 还要区分 Pixel 和 Nest，因此需要另存原始门店，例如建立 loan_id 到 store 的映射。</blockquote></details>`,
  '1point3acres': `
<h2>Loan Aggregation &amp; Transaction Matching (Parent-Company Resolution)</h2>
<p><small>一亩三分地 · 用户提供的面经整理 · 未附原帖链接</small></p>
<div class="tags"><span>SWE</span><span>hashmap</span><span>payment</span><span>code-reading</span><span>medium</span></div>
<p><strong>Frequency</strong>　High　 <strong>Last asked</strong>　2026-09-22<br><strong>Stage</strong>　phone-screen · onsite-coding</p>
<p>A multi-part live-coding problem: resolve each company to its topmost parent in a parent/child hierarchy, aggregate loans onto that top-level company, then match incoming transactions to the right loan. The challenge is reading comprehension and clean map manipulation over long boilerplate, not algorithms.</p>
${loanRequirements}
<h2>Notes</h2>
<ul>
<li>Despite suggestions of topological sort or union-find, <strong>no real algorithm is required</strong> — walking up the parent chain with a plain map suffices. Candidates who write a generic solution have been told to stop and just use the conditions given.</li>
<li>The prompt and skeleton code are long; budget several minutes just to read. You must use the provided classes and helper functions rather than writing your own.</li>
<li>Appears both as a phone screen (店面 / 电面) and as an onsite coding round; in multi-part variants Part 1 must pass before Part 2 unlocks.</li>
<li>Interviewers often stay silent and give few hints even when you stall.</li>
<li>Confirm the hierarchy contract before coding; the current variant permits arbitrarily deep nesting but excludes cycles.</li>
</ul>
<h2>Preparation</h2>
<ul>
<li>Practice walking a parent-pointer chain to its root with a <code>while</code> loop, handling roots (no parent) and guarding against cycles.</li>
<li>Drill building and safely updating nested <code>Map&lt;String, Map&lt;...&gt;&gt;</code> structures (check-or-create keys).</li>
<li>Rehearse reading a long statement and restating the exact requirements before coding—use only the conditions given, no generic over-engineering.</li>
</ul>`,
  discuss: `
<section class="comment"><b>bs19939</b><p>I got this - first coding round. SWE II</p><small>0 votes · Dec 1, 2026, 2:12 PM</small></section>
<section class="comment"><b>hopper</b><p>phone screen first round</p><small>0 votes · Oct 9, 2026, 10:57 AM</small></section>
<section class="comment"><b>bs19939</b><p>What level of role? SWE II?</p><small>0 votes · Nov 24, 2026, 6:10 PM</small></section>
<section class="comment"><b>abhave33</b><p>What this in a Onsite round or Technical Round</p><small>0 votes · Jan 10, 2026, 1:25 PM</small></section>
<section class="comment"><b>neel1298</b><p>Can we not just create a dictonary with values as a set() of children companies and have O(1) lookup time?</p><small>0 votes · Nov 5, 2025, 8:44 PM</small></section>
<section class="comment"><b>bobdylan1234</b><p>No, this doesn't help for the case of a store having a chain of parent companies. You need to precompute the mappings of store -&gt; root parent company before calling createLoan() so it runs O(1)</p><small>0 votes · Nov 14, 2025, 6:03 PM</small></section>`,
  timeline: interviewHistory([
    ['Early December, 2026','Phone Screen','Software Engineer II','Mid Level','NA (North America)','Not sure'],
    ['Early November, 2026','Phone Screen','Software Engineeer II','Junior/New Grad','NA (North America)','General hire'],
    ['Late August, 2026','Onsite Interview','Software Engineer II, Back-end','Mid Level','NA (North America)','Card Mgmt &amp; Transaction Processing'],
    ['Early August, 2026','Phone Screen','Senior Software Engineer','Senior','NA (North America)','Underwriting'],
    ['Mid July, 2026','Phone Screen','Senior Software Engineer','Senior','EU (Europe)','General hire'],
    ['Mid February, 2026','Onsite Interview'],
    ['Early December, 2025','Phone Screen']
  ]),
  solution: `
<details class="solution" open>
<summary>Part 1 · Parent lookup <small>一亩三分地版本 · Python · 补充示例</small></summary>
<p>以下片段沿用 InterviewDB 的类名和变量名。假设每家公司最多有一个母公司，且层级无环。</p>
<pre data-lang="Python"><code># Build once from the supplied mapping.
parent = {
    child: company
    for company, children in merchant_mapping_db.items()
    for child in children
}

# Inside create_loan, resolve the billing company in O(height).
merchant = store
while merchant in parent:
    merchant = parent[merchant]

loan = Loan(loan_id, user_id, merchant, amount)
self.loans.append(loan)
print(loan)</code></pre>
<p>如需按客户和母公司分组，先初始化分组字典，再用 <code>groups.setdefault(user_id, {}).setdefault(merchant, []).append(loan)</code> 保存明细。若要求 O(1) 查询，可提前计算每个门店的顶层公司。</p>
</details>
<details class="solution">
<summary>InterviewDB 变体 · Part 1 · Merchant lookup using DSU <small>testaccount · 8 months ago · Java → Python · 修正版</small></summary>
<p><strong>Original intuition</strong> · Used DSU for efficient lookups as there can be multiple hierachies</p>
<p><strong>Original approach</strong> · Typical DSU union and find method implementations. And then calling dsu.find(store) to find the parent store which is what we pass when storing loan records</p>
<blockquote><strong>转换说明</strong>　原版按秩合并，若先合并 Google 和 Pixel 再加入 Alphabet，代表节点可能仍是 Google。下面用并查集划分集团，再找出每组中从未作为子公司的节点，预先把每家门店映射到它。假定输入是合法森林，未列出的门店按独立商户处理。映射变更后调用 refresh_merchants 更新后续贷款的查找表。</blockquote>
<p><strong>Complexity</strong> · For N merchants, preprocessing takes O(N α(N)) amortized time and O(N) extra space. Merchant lookup takes average O(1) time. Appending a loan takes amortized O(1) time.</p>
<pre data-lang="Python"><code>from dataclasses import dataclass


@dataclass
class Loan:
    loan_id: int
    user_id: str
    merchant: str
    amount: int

    def __str__(self):
        return f"{self.loan_id} - {self.merchant} - {self.user_id} - {self.amount}"


class DisjointUnion:
    def __init__(self, stores):
        self.parent = {s: s for s in stores}
        self.rank = {s: 0 for s in stores}

    def find(self, store):
        while self.parent[store] != store:
            self.parent[store] = self.parent[self.parent[store]]
            store = self.parent[store]
        return store

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return
        if self.rank[a] &lt; self.rank[b]:
            a, b = b, a
        self.parent[b] = a
        if self.rank[a] == self.rank[b]:
            self.rank[a] += 1


class AffirmCardLoanDB:
    def __init__(self, mapping):
        self.loans = []
        self.refresh_merchants(mapping)

    def refresh_merchants(self, mapping):
        children = {s for group in mapping.values() for s in group}
        stores = set(mapping) | children
        dsu = DisjointUnion(stores)
        for parent, group in mapping.items():
            for child in group:
                dsu.union(parent, child)

        # A group's representative may differ from its billing company.
        roots = {dsu.find(s): s for s in stores - children}
        self.billing = {s: roots[dsu.find(s)] for s in stores}

    def create_loan(self, loan_id, user_id, store, amount):
        merchant = self.billing.get(store, store)
        loan = Loan(loan_id, user_id, merchant, amount)
        self.loans.append(loan)
        print(loan)


if __name__ == "__main__":
    merchant_mapping_db = {
        "RetailPark": ["DonutLife", "WatchWater"],
        "MegaMart": ["QuickShop", "DiscountDepot"],
        "ValueStore": ["OkayBuy"],
    }
    db = AffirmCardLoanDB(merchant_mapping_db)
    db.create_loan(1, "0", "DonutLife", 100)
    db.create_loan(2, "1", "WatchWater", 100)
    db.create_loan(3, "2", "RetailPark", 100)
    db.create_loan(4, "0", "MegaMart", 100)
    db.create_loan(5, "1", "QuickShop", 100)
    db.create_loan(6, "2", "DiscountDepot", 100)
    db.create_loan(7, "0", "ValueStore", 100)
    db.create_loan(8, "1", "OkayBuy", 100)</code></pre>
</details>`
};
