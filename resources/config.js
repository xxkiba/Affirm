const progressKey = 'affirm-coding-v1';
const questionContent = {};
// Title, last reported, frequency bar (%), optional tags. Keep IDs stable for bookmarks.
const questions = [
['AI Assisted Coding','1 month ago',10,'AI-Assisted|Coding|Debugging|Onsite'],
['Card Game','6 months ago',95,'Coding|OOD|Phone Screen|Onsite'],
['Decision Tree','2 weeks ago',25],
['Dispute Status','2 months ago',85],
['DOM Tree Manipulation','1 month ago',15],
['Fraud','2 weeks ago',70],
['Insert Delete GetRandom','',20],
['Loan Company','1 week ago',40],
['Offer Availability','1 month ago',10],
['Order Logs','1 week ago',100],
['Permanent Stack','6 months ago',15,'Coding|OOD|Phone Screen|Onsite'],
['Purchase Pattern','6 months ago',35],
['Settlement','1 month ago',10],
['String Compression','6 months ago',10],
['String Fingerprint','6 months ago',35],
['Transactions','1 month ago',35],
['Weighted Key Value','6 months ago',5],
['Hit Counter','2025-10-01',null,'Coding|Phone Screen']
].map(([name, date, freq, tags = 'Coding|Phone Screen|Onsite'], index) => ({
  id: index + 1,
  name: name || '待补充题名 ' + (index + 1),
  date, freq, tags: tags.split('|')
}));

// Register a file here once its content is available.
const questionFiles = [
  '01-ai-assisted-coding.js',
  '02-card-game.js',
  '03-decision-tree.js',
  '04-dispute-status.js',
  '05-dom-tree-manipulation.js',
  '06-fraud.js',
  '07-insert-delete-getrandom.js',
  '08-loan-company.js',
  '09-offer-availability.js',
  '10-order-logs.js',
  '11-permanent-stack.js',
  '12-purchase-pattern.js',
  '13-settlement.js',
  '14-string-compression.js',
  '15-string-fingerprint.js',
  '16-transactions.js',
  '17-weighted-key-value.js',
  '18-hit-counter.js',
];

function addForumNotes(id, title, tags, frequency, date, stage, summary, body) {
  const q = questionContent[id];
  q.aliases = [...(q.aliases || []), title, ...tags];
  q.description += `<div class="forum-note"><a href="#${id}-4">一亩三分地 · ${title} ↗</a><br>${summary}</div>`;
  q['1point3acres'] = `
    <h2>${title.replaceAll('&', '&amp;')}</h2>
    <p><small>一亩三分地 · 用户提供的面经整理 · 未附原帖链接</small></p>
    <div class="tags">${tags.map(tag => '<span>' + tag + '</span>').join('')}</div>
    <p><strong>Frequency</strong>　${frequency}　 <strong>Last asked</strong>　${date}<br><strong>Stage</strong>　${stage}</p>
    ${body}`;
}

function interviewHistory(rows) {
  return `<h2>Interview history</h2>
    <p>See when this question was last asked and where.</p>
    ${rows.map(([date, round, ...tags]) => `
      <section class="event"><b>${date}</b> · Asked in ${round}
        ${tags.length ? '<div class="tags">' + tags.map(t => '<span>' + t + '</span>').join('') + '</div>' : ''}
      </section>`).join('')}`;
}
