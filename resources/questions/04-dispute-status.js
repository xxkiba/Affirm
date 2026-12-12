(() => {
  const schema = `
<table><thead><tr><th>Field</th><th>Type</th></tr></thead><tbody>
<tr><td><code>created_at</code></td><td>unix timestamp</td></tr>
<tr><td><code>dispute_id</code></td><td>int (unique)</td></tr>
<tr><td><code>loan_id</code></td><td>int (unique)</td></tr>
<tr><td><code>event_type</code></td><td>string, enum: <code>"opened"</code>, <code>"closed_fraud"</code>, <code>"closed_not_fraud"</code></td></tr>
</tbody></table>`;

  const communityCode = `<pre data-lang="Python"><code>class StatusManager:
    def __init__(self):
        self.loans: dict[int, dict[str, int]] = defaultdict(lambda : defaultdict(int))
        self.dispute_events_timestamps: dict[int, int] = defaultdict(int)
        self.dispute_statuses: dict[int, DisputeEventType] = {}

    def add_event(self, event: DisputeEvent) -&gt; None:
        dispute_id = event.dispute_id
        loan_id = event.loan_id
        current_status = event.event_type
        created_at = event.created_at

        if created_at &lt;= self.dispute_events_timestamps[dispute_id]:
            return

        if dispute_id in self.dispute_statuses.keys():
            old_status = self.dispute_statuses[dispute_id]
            self.loans[loan_id][old_status] -= 1

        self.loans[loan_id][current_status] += 1

        self.dispute_statuses[dispute_id] = current_status
        self.dispute_events_timestamps[dispute_id] = created_at

    def get_loan_status(self, loan_id: int) -&gt; LoanStatus | None:
        if self.loans[loan_id][DisputeEventType.closed_fraud] &gt; 0:
            return LoanStatus.fraudulent
        if self.loans[loan_id][DisputeEventType.opened] &gt; 0:
            return LoanStatus.under_investigation
        return LoanStatus.not_fraudulent</code></pre>`;

  const history = [
    ['Late August, 2026', 'Onsite Interview', 'Backend Engineer', 'Mid Level', 'EU (Europe)', 'General hire'],
    ['Late August, 2026', 'Onsite Interview', 'Software Engineer', 'Senior', 'NA (North America)', 'General hire'],
    ['Mid August, 2026', 'Phone Screen', 'Senior Software Engineer', 'Senior', 'NA (North America)', 'Infrastructure'],
    ['Mid June, 2026', 'Onsite Interview', 'Senior Software Engineer', 'Senior', 'EU (Europe)', 'General hire'],
    ['Early May, 2026', 'Phone Screen', 'Senior Software Engineer', 'Senior', 'NA (North America)', 'General hire'],
    ['Late January, 2026', 'Phone Screen'],
    ['Mid December, 2025', 'Onsite Interview'],
    ['Mid November, 2025', 'Phone Screen'],
    ['Late September, 2025', 'Phone Screen'],
    ['Late August, 2025', 'Onsite Interview']
  ];

  questionContent[4] = {
    description: `
<p>This is a question with 2 parts. In the first part, you have to read and debug some code. The bug is not hard to find. Just note the following:</p>
<ul><li>use <code>event_type</code> for filtering</li><li>check if the map key exists</li></ul>
<p>See below for the original prompt:</p>
<h2>Part 1 (Debug)</h2>
<p>At Affirm, we take seriously every dispute for a loan and want to accurately communicate the status of the loan based on its disputes.</p>
<p>A dispute goes through a series of events, always starting with an <code>opened</code> event. A dispute can be closed with a <code>closed_fraud</code> or <code>closed_not_fraud</code> event, but can be later reopened by the customer. The dispute’s state is based on the <strong>most recent event</strong> that occurred for that dispute.</p>
<p>A loan can have multiple disputes, due to concurrent fraud investigations.</p>
<ol>
<li>If a loan has a dispute closed with fraud, no matter what the other disputes for that loan say, that loan is considered <code>fraudulent</code>.</li>
<li>Otherwise, if a loan has any open disputes, then the loan is considered <code>under_investigation</code>.</li>
<li>Finally, otherwise, the loan is considered <code>not_fraudulent</code>.</li>
</ol>
<p><strong>Your task:</strong> We wrote some code to compute the statuses of each loan, but we weren’t able to complete it. There’s also a bug in our code, but we couldn’t find it, so we need your help!</p>
<p>Our database of loans and disputes is represented by the JSON list of objects (dictionaries) that we pass in as input. The database schema is as follows:</p>
${schema}
<h3>Code (some parts are omitted/missing)</h3>
<pre data-lang="Python"><code>class StatusCalculator:
    # (some code omitted...)

    def _get_dispute_status(self, dispute_id: int) -&gt; DisputeEventType:
        events = self._get_all_events_for_dispute(dispute_id)
        # lambda
        events = sorted(events, key=lambda x: x.created_at)
        return events[-1].event_type

    def _get_loan_status(self, loan_id: int) -&gt; LoanStatus:
        all_dispute_statuses = self._get_all_dispute_statuses_for_loan(loan_id)
        if DisputeEventType.closed_fraud in all_dispute_statuses:
            return LoanStatus.fraudulent
        if DisputeEventType.opened in all_dispute_statuses:
            return LoanStatus.under_investigation
        return LoanStatus.not_fraudulent


    """
    !!! DO NOT modify the code below !!!
    """

    def get_status_per_loan(self) -&gt; dict[int, LoanStatus]:
        all_loan_ids = [entry.loan_id for entry in self.db]

        return {
            loan_id: self._get_loan_status(loan_id)
            for loan_id in all_loan_ids
        }


if __name__ == "__main__":
    db: list[DisputeEvent] = [DisputeEvent.from_dict(x) for x in json.loads(sys.stdin.read())]
    status_calculator = StatusCalculator(db)

    loans_with_status = dict(sorted(status_calculator.get_status_per_loan().items()))

    for (loan_id, status) in loans_with_status.items():
        print(f"{loan_id} {status.value}")</code></pre>
<h2>Part 2 (Coding)</h2>
<p>Our current solution is inefficient as it requires us to reprocess all events for a loan’s dispute every time we need to evaluate its status. Using a DB provides a single source of truth for all dispute events, but event consumers allow us to process events on the fly and give a read-optimized view of this data.</p>
<p><strong>Your task:</strong> Design an event consumer <code>StatusManager</code> which processes a stream of <code>DisputeEvent</code> events and supports a function for retrieving the status of a loan with time complexity <code>O(1)</code>.</p>
<p>The events are prepopulated by a JSON list of objects (dictionaries) that we pass in as input. To refresh your memory, this is the structure for the dispute events:</p>
${schema}
<h3>Code snippet:</h3>
<pre data-lang="Python"><code>class DisputeEvent:
    @classmethod
    def from_dict(cls, data: dict) -&gt; "DisputeEvent":
        return cls(
            created_at=data["created_at"],
            dispute_id=data["dispute_id"],
            loan_id=data["loan_id"],
            event_type=DisputeEventType(data["event_type"]),
        )


class LoanStatus(StrEnum):
    under_investigation = "under_investigation"
    fraudulent = "fraudulent"
    not_fraudulent = "not_fraudulent"


class StatusManager:
    def add_event(self, event: DisputeEvent) -&gt; None:
        # TODO: fill this out
        pass

    def get_loan_status(self, loan_id: int) -&gt; LoanStatus | None:
        # TODO: fill this out
        pass


if __name__ == "__main__":
    events: list[DisputeEvent] = [DisputeEvent.from_dict(x) for x in json.loads(sys.stdin.read())]

    status_manager = StatusManager()

    for event in events:
        status_manager.add_event(event)

    loan_ids = sorted({e.loan_id for e in events})

    for loan_id in loan_ids:
        print(f"{loan_id} {status_manager.get_loan_status(loan_id).value}")</code></pre>`,
    discuss: `
<section class="comment"><b>starboy</b>
<p>Hey Did anyone get a frontend-focused interview? This is completely new for me, and I can not locate anything on the internet. It is for software engineer 2 role. Any help would be appreciated.</p>
<small>2 votes · Apr 8, 2026, 6:06 PM</small></section>
<section class="comment"><b>anth67717</b>
<p>Hey @starboy I have this coming up how did it go for you?</p>
<small>0 votes · Dec 5, 2026, 2:32 PM</small></section>
<section class="comment"><b>bruhman</b>
<p>i dont see any bug in part 1</p>
<small>1 vote · Jun 30, 2026, 11:24 PM</small></section>
<section class="comment"><b>starboy</b>
<p>is this question got asked in the first technical or final virtual ?</p>
<small>0 votes · Apr 7, 2026, 4:39 PM</small></section>
<section class="comment"><b>lucamiano</b>
<p>This is the solution i've used</p>
${communityCode}
<small>0 votes · Jan 16, 2026, 12:54 PM</small></section>
<section class="comment"><b>vibecoder</b>
<p>I cannot find the bug in part 1. Any clue?</p>
<small>0 votes · Nov 15, 2025, 9:54 PM</small></section>
<section class="comment"><b>vibecoder</b>
<p>Also, the code in part 1 doesn't have any missing pieces, or am I missing something?</p>
<small>0 votes · Nov 16, 2025, 9:25 AM</small></section>`,
    timeline: `
<h2>Interview history</h2>
<p>See when this question was last asked and where.</p>
${history.map(([date,round,...tags]) => `
<section class="event"><b>${date}</b> · Asked in ${round}
${tags.length ? '<div class="tags">' + tags.map(tag => '<span>' + tag + '</span>').join('') + '</div>' : ''}
</section>`).join('')}`,
    solution: `
<details class="solution" open>
<summary>Part 2 · StatusManager <small>lucamiano · Discuss · Jan 16, 2026, 12:54 PM · Python</small></summary>
${communityCode}
</details>`
  };
})();
