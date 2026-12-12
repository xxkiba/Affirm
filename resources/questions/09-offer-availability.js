questionContent[9] = {
  source: "https://www.interviewdb.io/question/affirm/offer-availability",
  description: `
<p>You are tasked with processing promotional offers provided by Affirm to users.</p>

<p>Each Offer has the following attributes:</p>

<ul>
<li>name: Unique identifier of the offer</li>

<li>start_at: Timestamp when the offer becomes active</li>

<li>end_at: Timestamp when the offer expires</li>

<li>user_max_redemption_count: Maximum number of times a single user can redeem this offer</li>

</ul>
<p>Users interact with offers through OfferEvents (e.g., redemption attempts). The system receives a stream of these events and process them in chronological order.</p>

<p>Event Processing Rules:</p>

<ol>
<li>Each event contains a user, an offer name, and a timestamp.</li>

<li>An event is considered valid only if its timestamp falls within the offer’s active window (start_at ≤ event_time ≤ end_at).</li>

<li>If a user reaches the user_max_redemption_count for an offer, additional events for that offer should be ignored.</li>

</ol>
<p>You need to read the input from a CSV file.</p>

<p>You are also given a PROCESSING_DATE and you need to compute the current set of offers available to each user, such that:</p>

<ul>
<li>The offer is still active on PROCESSING_DATE</li>

<li>The user has not yet reached the maximum redemption count for that offer</li>

</ul>
<p>Return the result as a mapping from user → list of available offers. For example:</p>

<pre data-lang="JSON"><code>{
  "user1": ["Offer_1", "Offer_2"],
  "user2": ["Offer_1"]
}</code></pre>
`,
  discuss: `
<div class="empty"><b>暂无讨论</b><small>InterviewDB · 0 comments</small></div>
`,
  timeline: `
<h2>Interview history</h2><p>See when this question was last asked and where.</p>
<section class="event"><b>Early July, 2026</b> · Asked in Phone Screen<div class="tags"><span>Software Engineer</span><span>Mid Level</span><span>NA (North America)</span><span>ML Serving</span></div></section>
`,
  solution: `
<div class="empty"><b>暂无社区解法</b><small>InterviewDB · 0 solutions</small></div>
`
};

addForumNotes(9, 'Promotion Offer Redemption Tracking',
  ['SWE','hashmap','payment','simulation','csv','medium'], 'Low', '2026-08-22', 'phone-screen · onsite-coding',
  '面经还包含 unredeem 撤销操作。达到上限后忽略额外兑换，仍要处理有效撤销。部分场次以 2015-12-31 为截止日。',
  `
<p>Process a stream of offer-redemption events against promotions that have validity windows and per-user redemption caps, then output each user's still-redeemable offers as of a processing date. Pure map-of-maps bookkeeping read from CSV / stdin.</p>
<h3>Requirements</h3>
<p>Predefined objects:</p>
<ul>
<li>Offer / PromotionOffer: name (or id), start_at, end_at, and user_max_redemption_count (max times each user may redeem it).</li>
<li>OfferEvent / redeem event: timestamp, operation type (<code>redeem</code> / <code>unredeem</code>), the offer id, and the user.</li>
</ul>
<p>Input: a list of redeem events (read from CSV via sys.stdin in some variants).</p>
<p>Process events in order, but an event only takes effect if its timestamp falls within the offer's <code>[start_at, end_at]</code> window.</p>
<p>At a given <code>PROCESSING_DATE</code>, output, for each user, the offers they can still redeem — the offer is still valid at PROCESSING_DATE and the user has not hit user_max_redemption_count.</p>
<p>Canonical date variant: use December 31, 2015 as the processing cutoff.</p>
<p>Output shape:</p>
<pre data-lang="Python"><code>{'user1': ['Offer_1', 'Offer_2'], 'user2': ['Offer_1']}</code></pre>
<h3>Notes</h3>
<ul><li>No algorithm needed—single pass over events maintaining a per-user redemption count in a nested map (handle unredeem by decrementing).</li>
<li>The boilerplate is long and the spec is wordy; the difficulty is parsing the requirement precisely (within validity window AND remaining count AND still valid at the processing date).</li></ul>
<h3>Preparation</h3>
<ul><li>Write a one-pass event reducer that maintains user → offer → redemption_count, applying redeem / unredeem deltas only inside the validity window.</li>
<li>Practice CSV parsing from sys.stdin and date/datetime comparisons against a fixed processing date.</li></ul>`);
