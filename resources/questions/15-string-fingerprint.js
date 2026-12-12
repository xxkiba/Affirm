questionContent[15] = {
  source: "https://www.interviewdb.io/question/affirm/string-fingerprint",
  description: `
<p>Given an input list of names, for each name, find the shortest substring that only appears in that name.</p>

<p>Example:</p>

<pre data-lang="Text"><code>Input: ["cheapair", "cheapoair", "peloton", "pelican"]
Output:
"cheapair": "pa"  // every other 1-2 length substring overlaps with cheapoair
"cheapoair": "po" // "oa" would also be acceptable
"pelican": "ca"   // "li", "ic", or "an" would also be acceptable
"peloton": "t"    // this single letter doesn't occur in any other string</code></pre>
`,
  discuss: `
<section class="comment"><b>apoorvashete</b>
<p>The extension was that:</p>

<p>If there is no shortest unique substring for a given string in the input:</p>

<p>return the shortest substring that appears the least number of times in the other substrings</p>

<p>eg. input = ["cheapair", "cheapoair", "peloton", "pelican", "air"]</p>

<p>output: {"cheapair" : 'pa', "cheapoair": 'po', "peloton": "t", "pelican": "ca", "air": 'r'}</p>
<small>3 votes · Jun 24, 2025, 12:00 AM</small></section>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Early July, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Early July, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Late June, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Late May, 2025</b> · Asked in Phone Screen</section>
<section class="event"><b>Early December, 2024</b> </section>
`,
  solution: `
<div class="empty"><b>暂无社区解法</b><small>InterviewDB · 0 solutions</small></div>
`
};

addForumNotes(15, 'Shortest Unique Substring',
  ['SWE','string','trie','medium'], 'Single report', '2025-12-17', 'phone-screen',
  '面经样例取最靠左的最短唯一子串，pelican 对应 li。InterviewDB 接受多个等长答案。若无解，先确认返回空串还是采用 Discuss 中的低频子串变体。',
  `
<p>Given a list of words, return for each word its shortest substring that is unique among all the words (a LeetCode shortest-unique-substring–style variant).</p>
<h3>Requirements</h3>
<ul><li>Input: a list of words, e.g. <code>['cheapair', 'cheapoair', 'peloton', 'pelican']</code>.</li>
<li>For each word, output the <strong>shortest substring that uniquely identifies it</strong> — no other word in the list contains that substring.</li></ul>
<h3>Examples</h3>
<pre data-lang="Python"><code>input:  ['cheapair', 'cheapoair', 'peloton', 'pelican']
output: {
  'cheapair':  'pa',
  'cheapoair': 'po',
  'peloton':   't',
  'pelican':   'li'
}</code></pre>
<h3>Notes</h3>
<ul><li>A candidate confirmed this as a variant of a known LeetCode shortest-unique-substring problem.</li>
<li>The interviewer was fine; tripping points were explaining the approach clearly while coding under time.</li>
<li>The canonical public version of this problem breaks ties between equally short unique substrings lexicographically and returns an empty string when a word has no unique substring. The example above instead keeps the first-found (leftmost) shortest substring (<code>cheapoair</code> → <code>po</code>, not <code>oa</code>; <code>pelican</code> → <code>li</code>, not <code>an</code>), so confirm the tie-break rule and the no-answer case before coding.</li></ul>
<h3>Preparation</h3>
<ul><li>For each word, scan candidate substrings shortest-first and test uniqueness against the substrings of all other words.</li>
<li>Precomputing each word's substring set keeps the uniqueness check simple.</li>
<li>Make the tie-break a single swappable line (keep the first hit vs. take the lexicographic minimum) and test it on <code>cheapoair</code> / <code>pelican</code>, where the two rules disagree.</li></ul>`);
