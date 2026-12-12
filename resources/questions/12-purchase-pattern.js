questionContent[12] = {
  source: "https://www.interviewdb.io/question/affirm/purchase-pattern",
  description: `
<p>Affirm partners with a lot of merchants today and many
users will make purchases at more than one merchant.
We'd like to analyze that cross purchasing behavior to
make recommendations to new user about where else they
might like to shop. Imagine we have a list where each
entry is an individual user's history of purchases,
i.e., the list of merchants that the user has made a
purchase at. We want to take that list and find, for any
merchant with at least one purchase, what other
merchant(s) are most frequently seen in users' shopping
behavior.</p>

<pre data-lang="Text"><code>e.g. [['Casper', 'Purple', 'Wayfair'],['Purple', 'Wayfair', 'Tradesy'],['Wayfair', 'Tradesy', 'Peloton']]
[['Casper', 'Purple', 'Wayfair'],['Purple', 'Wayfair', 'Tradesy'],['Wayfair', 'Tradesy', 'Peloton']] =&gt;
{
'Casper': ['Purple', 'Wayfair'],
'Purple': ['Wayfair'],
'Wayfair': ['Purple', 'Tradesy'],
'Tradesy': ['Wayfair'],
'Peloton': ['Wayfair', 'Tradesy']
}</code></pre>
`,
  discuss: `
<div class="empty"><b>暂无讨论</b><small>InterviewDB · 0 comments</small></div>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Mid May, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late April, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Late March, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late February, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Early December, 2024</b> </section>
<section class="event"><b>Early December, 2024</b> </section>
`,
  solution: `
<div class="empty"><b>暂无社区解法</b><small>InterviewDB · 0 solutions</small></div>
`
};
