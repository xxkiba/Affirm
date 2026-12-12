questionContent[6] = {
  description: `
<div class="forum-note"><a href="#6-4">一亩三分地 · 变体与 5 个追问 ↗</a><br>常见版本有两部分，部分场次另有 Part 3。下文按面经统一返回类型，保留 InterviewDB 的详细示例。</div>
<h2>Part 1: Debugging</h2>
<p>One of Affirm's competitive edges is our ability to do credit underwriting and detect potential fraud quickly. We've put a great deal of engineering work into optimizing every part of the process, and our merchant partners rely on us to reliably produce a decision in seconds.</p>
<p>We're building out a new event-driven architecture, where we have event consumers listening to a stream of underwriting and fraud events. The DistinctPIIValuesCounter is one such event consumer, and it's responsible for counting the total number of Personally Identifiable Information (PII) values that are present in all events with type underwriting.</p>
<p>We've noticed that DistinctPIIValuesCounter has been misbehaving recently and producing the incorrect results. It's likely that the code has one or more bugs in it. We'd like you to investigate the code and help fix this part of the system!</p>
<p>To simulate the event stream, we will pass in a JSON list of objects (dictionaries), with each dictionary representing a single event in the stream. The handle_event method will be called sequentially for each of these objects. At the end, we will call the get_total_unique_pii_values function and assert that the correct number of unique PII values was counted.</p>
<h3>Example (Test Case 0)</h3>
<pre data-lang="Python"><code>event_stream = [
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "123 Main St",
            "phone": "182-920-4124",
            "email": "johndoe@gmail.com",
            "ssn": "4568698929"
        },
        "loan_amount": 3000
    },
    {
        "event_type": "fraud_flag",
        "customer_details": {
            "address": "123 Main St",
            "phone": "182-920-4124",
            "email": "johndoe@gmail.com",
            "ssn": "4568698929"
        }
    },
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "123 Main St",
            "phone": "947-213-9402",
            "email": "janedoe@yahoo.com",
            "ssn": "4568698929"
        },
        "loan_amount": 3000
    }
]</code></pre>
<h3>Expected result:</h3>
<pre data-lang="Python"><code>assert event_consumer.get_total_unique_pii_values() == 6</code></pre>
<p>Explanation: There are 6 distinct PII values across all underwriting type events: 123 Main St / 182-920-4124 / 947-213-9402 / johndoe@gmail.com / janedoe@yahoo.com / 4568698929</p>
<h3>Example (Test Case 1)</h3>
<pre data-lang="Python"><code>event_stream = [
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "123 Main St",
            "phone": "182-920-4124",
            "email": "johndoe@gmail.com"
        },
        "loan_amount": 3000
    }
]</code></pre>
<h3>Expected result:</h3>
<pre data-lang="Python"><code>assert event_consumer.get_total_unique_pii_values() == 3</code></pre>
<p>Function Description: Complete the function handle_event and get_total_unique_pii_values in the editor.</p>
<p>Returns: int — the total number of unique PII values across all underwriting type events</p>
<p>Constraints: Neither method should exceed a runtime complexity greater than O(log n), where n is the total number of events.</p>
<h3>Event Schema</h3>
<table><thead><tr><th>Required</th><th>Field - Type</th></tr></thead><tbody>
<tr><td>yes</td><td><code>event_type - string</code></td></tr>
</tbody></table>
<h3>underwriting Event Schema:</h3>
<table><thead><tr><th>Required</th><th>Field - Type</th></tr></thead><tbody>
<tr><td>yes</td><td><code>event_type - str: "underwriting"</code></td></tr>
<tr><td>yes</td><td><code>loan_amount - int</code></td></tr>
<tr><td>yes</td><td><code>customer_details - dict</code></td></tr>
<tr><td>yes</td><td><code>customer_details.phone - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.email - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.address - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.ssn - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.credit_score - int</code></td></tr>
</tbody></table>
<h3>fraud_flag Event Schema:</h3>
<table><thead><tr><th>Required</th><th>Field - Type</th></tr></thead><tbody>
<tr><td>yes</td><td><code>event_type - str: "fraud_flag"</code></td></tr>
<tr><td>yes</td><td><code>customer_details - dict</code></td></tr>
<tr><td>no</td><td><code>customer_details.phone - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.email - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.address - string (pii)</code></td></tr>
<tr><td>no</td><td><code>customer_details.ssn - string (pii)</code></td></tr>
</tbody></table>
<h3>Existing code with bugs:</h3>
<pre data-lang="Python"><code>from dataclasses import dataclass
from typing import Dict, Optional

@dataclass
class Event:
    event_type: str
    loan_amount: Optional[int] = None
    customer_details: Optional[Dict[str, str]] = None

class DistinctPIIValuesCounter:
    def __init__(self):
        self.pii_set = set()

    def handle_event(self, event: Event) -&gt; None:
        details = event.customer_details
        if not details:
            return

        self.pii_set.add(details.get("address", ""))
        self.pii_set.add(details.get("phone", ""))
        self.pii_set.add(details.get("email", ""))

    def get_total_unique_pii_values(self) -&gt; int:
        return len(self.pii_set)</code></pre>
<h2>Part 2: Coding</h2>
<p>Return a string for each event. A missing or empty field does not count as a PII value. Ignore <code>credit_score</code>.</p>
<table><thead><tr><th>Event</th><th>Return</th><th>Update after checking</th></tr></thead><tbody>
<tr><td>fraud_flag</td><td><code>""</code></td><td>Record all PII values as suspicious.</td></tr>
<tr><td>underwriting · any match</td><td><code>"1"</code></td><td>Record all PII values from this event, including new ones.</td></tr>
<tr><td>underwriting · no match</td><td><code>"0"</code></td><td>Leave the suspicious set unchanged.</td></tr>
</tbody></table>
<p>We'd like to implement the FraudDetector which will be the backbone to our system.</p>
<p>We'll be using an event stream, and operate on two different types of events: "underwriting" events, and "fraud_flag" events, following the schema below:</p>
<p>"underwriting" events represent a live transaction that's being underwritten, and so the handle_event method needs to return "1" if we believe fraud is suspected, or "0" if we don't detect any fraud.</p>
<p>"fraud_flag" events represent an instance where a manual operator has identified a past transaction as being fraudulent. The handle_event method should return an empty string when it handles a fraud_flag event.</p>
<p>The FraudDetector service will be responsible for identifying subsequent "underwriting" transactions that may be fraudulent, and returning "1" for these suspicious transactions. If an underwriting event includes any customer PII that has been found in at least one suspicious event then we would consider this to also be suspicious.</p>
<h3>Example / Test Case 0</h3>
<pre data-lang="JSON"><code>[
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "123 Main St",
            "phone": "182-920-4124",
            "email": "johndoe@gmail.com",
            "ssn": "4568698929"
        },
        "loan_amount": 3000
    },
    {
        "event_type": "fraud_flag",
        "customer_details": {
            "address": "123 Main St",
            "phone": "182-920-4124",
            "email": "johndoe@gmail.com",
            "ssn": "4568698929"
        }
    },
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "123 Main St",
            "phone": "947-213-9402",
            "email": "janedoe@yahoo.com",
            "ssn": "4568698929"
        },
        "loan_amount": 3000
    },
    {
        "event_type": "underwriting",
        "customer_details": {
            "address": "654 5th Ave",
            "phone": "947-213-9402",
            "email": "jamesdoe@hotmail.com",
            "ssn": "938103583"
        },
        "loan_amount": 9000
    }
]</code></pre>
<h3>Expected results:</h3>
<pre data-lang="Python"><code>0   # no fraud detected
    # not an underwriting event, return blank line
1   # suspicious underwriting event!
1   # suspicious underwriting event!</code></pre>
<h3>Explanation:</h3>
<ol><li>The first underwriting event passes and returns <code>"0"</code>, because we don't have any details that we consider suspicious</li><li>The second event marks the following values as being suspicious, and the service records these values for future reference: "123 Main St", "182-920-4124", "johndoe@gmail.com", "4568698929"</li><li>The third event has address and ssn values that are flagged as suspicious, and so we return "1". The details of these event are also recorded and marked as suspicious for future underwriting events</li><li>The fourth event has a phone number that is suspicious (we flagged it in event 3)</li></ol>
<h3>Starter code:</h3>
<pre data-lang="Python"><code>@dataclass
class Event:
    event_type: str
    loan_amount: Optional[int]
    customer_details: Optional[Dict[str, str]]

class FraudDetector:
    def __init__(self):
        return

    def handleEvent(self, event: Event) -&gt; str:
        return ""</code></pre><blockquote><strong>来源差异</strong>　InterviewDB 的第一条样例解释写作 False，按一亩三分地的约定应返回字符串 <code>"0"</code>。两份材料的正文都用 <code>handle_event</code>，模板用 <code>handleEvent</code>，实际提交时保留测试框架调用的名称。</blockquote>
<h2>Part 3 · Optional</h2>
<p>Record each fraud transaction's info into the Fraud Event and output all frauds.</p>
<p><small>仅部分场次出现。<a href="#6-4">查看面经变体和追问</a></small></p>
`,
  '1point3acres': `
<h2>Fraud Detection: Debug + Event Matching</h2>
<p><small>一亩三分地 · 用户提供的面经整理 · 未附原帖链接</small></p>
<div class="tags"><span>SWE</span><span>hashmap</span><span>payment</span><span>code-reading</span><span>medium</span></div>
<p><strong>Frequency</strong>　High　 <strong>Last asked</strong>　2026-11-13<br><strong>Stage</strong>　phone-screen · onsite-coding</p>
<p>A fraud-detection coding round in two to three parts: fix bugs in a provided DistinctPIIValuesCounter event consumer (count unique PII values across underwriting events), then implement a FraudDetector that flags underwriting events sharing any PII value with previously flagged events — including contagion from suspicious underwriting events themselves. Domain objects (customer PII, underwriting vs fraud_flag events) are predefined.</p>
<div class="forum-note"><strong>可选 Part 3</strong>　记录欺诈交易并输出全部记录。面经没有给出输出结构，建议先问清是否包括人工标记事件，以及返回顺序和字段。</div>
<h3>Variants</h3>
<p>Reworked two-part screen: one screen ran with two interviewers and a modified prompt. The first part, which matched the original, asked for the status of every underwriting event; the second switched to fraud status, with suspicious status propagating across events. Both parts come down to loops plus a map/set of suspicious values, so map the wording back to the canonical contract before coding.</p>
<h3>Follow-ups</h3>
<ul>
<li>Justify the chosen data structure.</li>
<li>Explain what must change before this becomes a production service.</li>
<li>Propose meaningful test cases and explain what they check.</li>
<li>After each part: how would you keep this code maintainable as requirements evolve?</li>
<li>Can the code be made more concise?</li>
</ul>
<h3>Approach</h3>
<p>Part 1 (debug): the canonical version plants three bugs — no filter on event_type == "underwriting", ssn missing from the collected fields, and absent fields inserting "" into the set and inflating the count. The fix: return early on non-underwriting events, iterate ["address", "phone", "email", "ssn"], and skip empty values.</p>
<h3>Pitfalls</h3>
<ul>
<li>Part 1's bug is easy to spot on a careful read; lean on the prompt and sample tests to locate it.</li>
<li>The contagion rule in Part 2 is the key subtlety and is easy to miss: PII from a suspicious underwriting event is recorded as suspicious too, not just PII from fraud_flag events. The later test cases specifically exercise this.</li>
<li>Return values are strings ("1" / "0" / ""), not booleans or ints.</li>
<li>Test cases can be large — at least once too big to display, so the interviewer pasted them in.</li>
<li>Details can still vary between rounds — confirm the suspicious-propagation rule and the exact return format before coding.</li>
<li>Finishing the core task early can lead to extra test cases and ad hoc discussion of data-structure choices and production hardening.</li>
<li>Completing both parts within the hour does not by itself secure a pass: rejection feedback has cited overly monolithic code and insufficient clarifying questions before implementation.</li>
<li>A shadow interviewer may also sit in.</li>
</ul>
<h3>Preparation</h3>
<ul>
<li>Implement the canonical FraudDetector end-to-end once: a suspicious-PII set, per-event membership check, and the contagion update on flagged underwriting events.</li>
<li>Rehearse defensive map access (key-exists checks) and handling event records with optional fields.</li>
</ul>
<details class="forum-original"><summary>Problem &amp; Examples · 展开完整题干、代码和测试样例</summary>
<p>Work with predefined event objects. A record looks like:</p>
<pre data-lang="JSON"><code>{
  "customer_details": {
    "address": "8941 Curry St",
    "credit_score": 505,
    "email": "cash.olson@yahoo.com",
    "phone": "309-144-1261",
    "ssn": "329340719"
  },
  "event_type": "underwriting",
  "loan_amount": 256
}</code></pre>
<p>with a second event type fraud_flag (which omits loan_amount).</p>
<p>Event schemas: underwriting requires event_type, loan_amount, customer_details, and customer_details.phone; email / address / ssn / credit_score are optional. fraud_flag requires only event_type and customer_details, with every PII field optional. The PII fields are address, phone, email, ssn — credit_score is not PII.</p>
<p>Part 1 — Debug DistinctPIIValuesCounter: an event consumer that counts the total number of distinct PII values across all underwriting events. handle_event is called sequentially for each event in a JSON event stream; get_total_unique_pii_values() returns the count at the end. The provided implementation is buggy — investigate and fix it. Canonical buggy starter code:</p>
<pre data-lang="Python"><code>from dataclasses import dataclass
from typing import Dict, Optional

@dataclass
class Event:
    event_type: str
    loan_amount: Optional[int] = None
    customer_details: Optional[Dict[str, str]] = None

class DistinctPIIValuesCounter:
    def __init__(self):
        self.pii_set = set()

    def handle_event(self, event: Event) -&gt; None:
        details = event.customer_details
        if not details:
            return

        self.pii_set.add(details.get("address", ""))
        self.pii_set.add(details.get("phone", ""))
        self.pii_set.add(details.get("email", ""))

    def get_total_unique_pii_values(self) -&gt; int:
        return len(self.pii_set)</code></pre>
<p>Part 2 — Implement FraudDetector: handle_event(event) -&gt; str returns "1" if an underwriting event is suspected fraud, "0" if not, and "" for fraud_flag events. A fraud_flag event marks all of its PII values as suspicious. An underwriting event that contains any already-suspicious PII value returns "1" — and its own PII values are then also recorded as suspicious for future events. Starter code:</p>
<pre data-lang="Python"><code>@dataclass
class Event:
    event_type: str
    loan_amount: Optional[int]
    customer_details: Optional[Dict[str, str]]

class FraudDetector:
    def __init__(self):
        return

    def handleEvent(self, event: Event) -&gt; str:
        return ""</code></pre>
<p>Part 3 (some loops): record each fraud transaction's info into the Fraud Event and output all frauds.</p>
<p>Stated complexity constraint: neither method should exceed O(log n) runtime, where n is the total number of events (in practice, constant-time set operations per event).</p>
<h3>Examples</h3>
<p>Part 1, Test Case 0 — a stream of three events:</p>
<pre data-lang="JSON"><code>[
  {
    "event_type": "underwriting",
    "customer_details": {
      "address": "123 Main St",
      "phone": "182-920-4124",
      "email": "johndoe@gmail.com",
      "ssn": "4568698929"
    },
    "loan_amount": 3000
  },
  {
    "event_type": "fraud_flag",
    "customer_details": {
      "address": "123 Main St",
      "phone": "182-920-4124",
      "email": "johndoe@gmail.com",
      "ssn": "4568698929"
    }
  },
  {
    "event_type": "underwriting",
    "customer_details": {
      "address": "123 Main St",
      "phone": "947-213-9402",
      "email": "janedoe@yahoo.com",
      "ssn": "4568698929"
    },
    "loan_amount": 3000
  }
]</code></pre>
<p>get_total_unique_pii_values() == 6 — six distinct PII values across the two underwriting events (123 Main St, 182-920-4124, 947-213-9402, johndoe@gmail.com, janedoe@yahoo.com, 4568698929); the fraud_flag event is ignored.</p>
<p>Part 1, Test Case 1 — a single underwriting event carrying only address / phone / email → returns 3.</p>
<p>Part 2, Test Case 0 — the same three events followed by a fourth underwriting event {address: "654 5th Ave", phone: "947-213-9402", email: "jamesdoe@hotmail.com", ssn: "938103583", loan_amount: 9000}. Expected outputs, one per event:</p>
<pre data-lang="Python"><code>0   # no fraud detected
    # fraud_flag event: blank line; marks 123 Main St / 182-920-4124 / johndoe@gmail.com / 4568698929 suspicious
1   # address and ssn match suspicious values; this event's own PII is recorded too
1   # phone 947-213-9402 became suspicious via the previous event</code></pre></details>`,
  discuss: `
<section class="comment"><b>rajj751</b>
<p>We get events one at a time. Each event is fraud_flag or underwriting. Customer details may include address, phone, email, and ssn. credit_score is not PII. A missing field is not a value.</p>
<p><code>fraud_flag</code> saves that event's PII values and returns <code>""</code>.</p>
<p><code>underwriting</code> returns "1" if any of its PII values was already saved, then saves that event's values too. Otherwise it returns "0" and saves nothing. Check before you update. Store the values, not the field names.</p>
<p>one record: underwriting, phone "182-920-4124" key: the value "182-920-4124" value stored: the value is in the set, or it is not sample after one call: "0"</p>
<p>The four events return <code>"0", "", "1", "1"</code>. The wrong set stores "phone" and then flags every later event that merely has a phone.</p>
<small>0 votes · Nov 5, 2026, 1:01 PM</small></section>
<section class="comment"><b>badbunny</b>
<p>Bugs: it didn’t filter for <code>event_type != "underwriting"</code>; it missed ssn; and missing fields would add "" to the set, causing overcounting. The fixed version: first return for non-underwriting events, then iterate through <code>["address", "phone", "email", "ssn"]</code> and use <code>and value</code> to filter out empty values.</p>
<p>Note that point 3 in the Part 2 explanation is very important: the PII from suspicious underwriting events also needs to be propagated into the suspicious set, not just the PII from fraud_flag events.</p>
<small>0 votes · Jul 13, 2026, 3:41 AM</small></section>`,
  timeline: interviewHistory([
    ['Late November, 2026','Phone Screen','Software Engineer II','Mid Level','NA (North America)','General hire'],
    ['Early November, 2026','Phone Screen','sde2','Mid Level','Canada','General hire'],
    ['Early November, 2026','Phone Screen','Software Engineering Intern','Intern','NA (North America)','ML, Fullstack'],
    ['Late October, 2026','Phone Screen','Software Engineer','Junior/New Grad','NA (North America)','General hire'],
    ['Mid October, 2026','Phone Screen','Software Engineer','Intern','NA (North America)','General hire'],
    ['Early September, 2026','Phone Screen','Senior Software Engineer','Senior','NA (North America)','Lake Analytics'],
    ['Early August, 2026','Phone Screen','Software engineer','Senior','NA (North America)','Infra'],
    ['Late July, 2026','Phone Screen','Software Engineer','Senior','NA (North America)','Growth'],
    ['Early July, 2026','Phone Screen','Software Engineer','Mid Level','NA (North America)','General hire'],
    ['Early July, 2026','Phone Screen','Senior Software Engineer','Senior','NA (North America)','General hire']
  ])
};

