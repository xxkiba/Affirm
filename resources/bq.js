const recruiterQuestions = [
  {
    question: 'Why Affirm, and why this role?',
    tip: 'Aim for one to two minutes. Name a problem Affirm works on, such as making repayment terms clear at checkout. Explain why it matters to you. Connect one responsibility in the job description to a project you owned, its outcome and a skill you want to develop.',
    followUp: 'Which part of the role would stretch you, and how would you prepare for it?'
  },
  {
    question: 'Why are you considering leaving your current company?',
    tip: 'Start with what you learned in your current role. Describe the responsibility or challenge you want next and how this role offers it. Keep the focus on your goals and speak respectfully about your current team.',
    followUp: 'Have you explored opportunities to do that at your current company?'
  },
  {
    question: 'What are you looking for in your next role?',
    tip: 'Pick two or three priorities, such as technical growth, ownership or collaboration. Explain where you see them in this role and give an example of how you pursued one in the past.',
    followUp: 'How would you know a year from now that you made the right choice?'
  },
  {
    question: 'How do you use AI in your day-to-day engineering work?',
    tip: 'Walk through one task, such as debugging or writing tests. Explain what you kept private, how you reviewed and tested the output, and how you measured the benefit.',
    followUp: 'Can you describe a mistake you caught in an AI-generated suggestion?'
  },
  {
    question: 'Tell me about a time you had to coordinate work across multiple teams.',
    tip: 'Identify the teams and the dependency. Explain how you surfaced conflicting assumptions, agreed on owners, and checked that the plan worked.',
    followUp: 'What did you do when the teams had different priorities?'
  },
  {
    question: 'Can you describe your experience mentoring other engineers?',
    tip: 'Choose one person and one skill. Describe how you adapted your feedback and what they could do independently afterward.',
    followUp: 'How did you know when to step back and let them take ownership?'
  },
  {
    group: 'Background and role fit',
    question: 'Could you tell me a little about yourself?',
    tip: 'Give a one-minute overview of your current work, a project you owned, and how that experience connects to this role.',
    followUp: 'Which project best shows what you would bring to this team?'
  },
];

const originalSources = [[2,7,11,14,23],[2,14],[2,7],[2,7],[2,7,11,29],[2,23],[2,7,11,23]];
const hrExtras = [
  ['Background and role fit', [14,47], 'Walk me through your recent work and the technologies you use most often.', 'Pick two tools and connect each to a real engineering decision.', 'What trade-off led you to choose one of them?'],
  ['Background and role fit', [14], 'Are you more interested in infrastructure or backend product engineering? Why?', 'Describe the problems you want to own and one example of doing that work.', 'Where have you worked across that boundary?'],
  ['Background and role fit', [7], 'What are your longer-term career goals?', 'Name a capability you want to build and the responsibility it would let you take on.', 'How does this position help you get there?'],
  ['Background and role fit', [47], 'What are your compensation expectations?', 'Clarify the level, location and compensation components before giving a range you would accept.', 'How do you weigh base salary and equity?'],
  ['Leadership and judgment', [14], 'Have you led other engineers? What did you own as the lead?', 'Describe how you divided work, clarified decisions and helped others take ownership.', 'When did you step in to unblock someone?'],
  ['Leadership and judgment', [36], 'How do you prioritize competing work?', 'Describe a decision involving impact, urgency and dependencies. Say what you deferred.', 'How do you handle an urgent request halfway through a sprint?'],
  ['Leadership and judgment', [23], 'What feedback did your last manager give you?', 'Choose one strength and one growth area. Explain what you changed after the conversation.', 'What would your manager say about your progress today?']
];
const technicalExtras = [
  ['Project deep dive', [3,7,11,29], 'What was the most technically challenging project you worked on?', 'Draw the critical path. Identify the hardest constraint, your implementation choice and what went wrong.', 'What alternative did you reject and why?'],
  ['Project deep dive', [30,35,49], 'Which project are you most proud of, and why?', 'Explain why the result mattered to you and what you personally contributed.', 'What would a teammate say you added?'],
  ['Project deep dive', [33], 'Which project had the greatest impact? What was your role?', 'Compare the baseline with the outcome. Separate your decisions from the team’s delivery.', 'How did you measure the impact?', {
    answer: `I'd say the training data pipeline I led at Tencent had the greatest impact. When we moved from ad recommendations to 3D generative AI, we knew how to train models, but we had no reliable way to produce the images our new model needed. For every object, we needed a set of images showing it from different angles.

I took ownership of that pipeline and led a small team. I worked with game teams to get access to high-quality 3D assets and built a custom renderer. We also added checks for problems that were easy to miss by eye, like holes in a model's surface or disconnected pieces of geometry.

That changed how the training team could work. They could tell us what data they needed for their next experiment, and we could produce it even on short notice. For example, when they needed a batch by the next morning, I coordinated with the team to pause lower-priority experiments and free up GPUs for rendering.

Our data helped the broader team achieve state-of-the-art results at the time. My contribution was making sure the researchers could get the data they needed to keep testing new ideas.`,
    followUpAnswer: `I looked at two things. First, could we get usable data to the researchers in time for their next training run? The overnight requests were a good test of that. We could shift GPU capacity and deliver a batch by the next day.

Second, did the data help the model improve? One example was when an intern I mentored optimized our rendering algorithm. The training team saw better results with the images we generated after that change. The final model performance was a team effort, so I'd be careful about attributing the entire improvement to the pipeline.`
  }],
  ['Project deep dive', [3], 'Your project used several databases and data sources. What did each one do?', 'Follow one request through the system. Identify who owns each record and which stores are derived.', 'What happens if two sources disagree?'],
  ['Project deep dive', [7,15,19,23,29], 'Can you walk me through the implementation of a recent project?', 'Choose a component you personally built. Be ready to discuss the interface, tests and a failure mode.', 'Which implementation detail was hardest to get right?'],
  ['Project deep dive', [36], 'Tell me about a time something unexpected happened during a project.', 'Identify the assumption that failed, how you noticed and what you changed.', 'How did you communicate the change in plan?'],
  ['Feedback and growth', [3,23,30], 'What was the most positive feedback you received from a manager?', 'Recall a specific behavior your manager valued and how you repeated it.', 'How did that feedback change your work?'],
  ['Feedback and growth', [3,7,23,30], 'What was the most difficult feedback you received?', 'Describe the original behavior, the corrective action and evidence that it helped.', 'What did you initially disagree with?'],
  ['Feedback and growth', [4], 'How do you learn something new when a project requires it?', 'Explain how you set a target, tested your understanding and applied it.', 'How did you know you had learned enough to ship?'],
  ['Leadership and judgment', [4,49], 'Tell me about a disagreement with a colleague. How did you resolve it?', 'Describe both positions fairly, the shared objective and the evidence that moved the decision.', 'What if the team had chosen the other option?'],
  ['Leadership and judgment', [11], 'How do you handle a tight deadline?', 'Explain which scope you can cut, what must stay and when you raise risks.', 'What would make you ask for more time?'],
  ['Leadership and judgment', [11], 'How do you identify where a system needs improvement?', 'Connect a user problem to a signal, a bottleneck and a measurable improvement.', 'How do you decide when to stop optimizing?'],
  ['Team and product fit', [49], 'What kind of working environment helps you do your best work?', 'Describe a team habit and a concrete example of how it helped.', 'How do you adapt when that habit is missing?'],
  ['Team and product fit', [49], 'What do you look for in a manager?', 'Describe your preferred balance of autonomy, feedback and support.', 'How do you communicate those needs?'],
  ['Team and product fit', [29], 'How would you explain the product to a new user?', 'The report mentions product understanding in a PM round. This is a practice prompt based on that topic.', 'Where might a first-time user hesitate?']
];
function expandQuestions(rows) {
  return rows.map(([group,refs,question,tip,followUp,answers])=>({group,refs,question,tip,followUp,answers}));
}
const hrBank = recruiterQuestions.map((q,i)=>({
  group:'Recruiter screen · Six questions from P1·2', ...q, refs:originalSources[i]
})).concat(expandQuestions(hrExtras));
const technicalBank = expandQuestions(technicalExtras);

const dirtyBQ = new Set();
window.addEventListener('beforeunload', event => {
  if (!dirtyBQ.size) return;
  event.preventDefault();
  event.returnValue = true;
});

const bqFields = [
  ['answer', 'My answer', 7],
  ['tip', 'Coaching notes'],
  ['followUp', 'Practice follow-up'],
  ['followUpAnswer', 'My follow-up answer', 5]
];

function setupBQEditor(item, original) {
  const key = 'affirm-bq-v1:' + original.question;
  const fields = Object.keys(original);
  function readRecord() {
    const data = JSON.parse(localStorage.getItem(key));
    if (data === null) return {...original};
    if (data.followUpAnswer === undefined) data.followUpAnswer = '';
    if (!fields.every(name => typeof data[name] === 'string')) throw new Error();
    // Preserve intentional clears after the first save with prefilled answers.
    if (original.answer && !data.defaultsApplied) {
      data.answer ||= original.answer;
      data.followUpAnswer ||= original.followUpAnswer;
    }
    return data;
  }
  let saved;
  try {
    saved = readRecord();
  } catch {
    saved = {...original};
    item.querySelector('.bq-warning').textContent = 'Could not load edits. Check browser storage before saving.';
  }
  function refresh() {
    for (const name of fields) {
      const value = item.querySelector('[data-field="'+name+'"]');
      value.textContent = saved[name];
    }
    item.querySelector('.bq-saved').hidden = !fields.some(name => saved[name] !== original[name]);
  }
  for (const [name, label, rows] of bqFields) {
    const block = document.createElement('div');
    block.className = 'bq-field';
    if (!rows) {
      block.innerHTML = `<strong>${label}</strong><div data-field="${name}"></div>`;
      item.append(block);
      continue;
    }
    block.classList.add('bq-answer');
    block.innerHTML = `<div class="bq-field-head"><strong>${label}</strong>
      <button class="bq-edit" type="button" aria-label="Edit ${label}">Edit</button></div>
      <div data-field="${name}"></div>
      <form hidden aria-label="${label}">
        <textarea name="${name}" aria-label="${label}" rows="${rows}"></textarea>
        <button type="submit" title="Ctrl+S / ⌘S">Save</button>
        <button type="button">Cancel</button>
      </form>
      <div role="status"></div>`;
    item.append(block);
    const form = block.querySelector('form');
    const input = form.querySelector('textarea');
    const view = block.querySelector('[data-field]');
    const edit = block.querySelector('.bq-edit');
    const status = block.querySelector('[role=status]');
    function closeEditor(message) {
      dirtyBQ.delete(form);
      form.hidden = true;
      edit.hidden = false;
      view.hidden = false;
      status.textContent = message;
      edit.focus();
    }
    edit.onclick = () => {
      input.value = saved[name];
      status.textContent = '';
      edit.hidden = true;
      view.hidden = true;
      form.hidden = false;
      input.focus();
    };
    input.oninput = () => {
      if (input.value !== saved[name]) dirtyBQ.add(form);
      else dirtyBQ.delete(form);
      status.textContent = dirtyBQ.has(form) ? 'Unsaved changes' : '';
    };
    form.querySelector('button[type=button]').onclick = () => closeEditor('');
    form.onsubmit = event => {
      event.preventDefault();
      const value = input.value;
      try {
        // Merge only this field with the latest saved record, never with other drafts.
        const next = {...readRecord(), [name]:value};
        if (original.answer) next.defaultsApplied = true;
        localStorage.setItem(key, JSON.stringify(next));
        saved = next;
      } catch {
        status.textContent = 'Save failed. Copy your changes before leaving this page.';
        return;
      }
      item.querySelector('.bq-warning').textContent = '';
      refresh();
      closeEditor('Saved in this browser');
    };
    form.onkeydown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        form.requestSubmit();
      }
    };
  }
  refresh();
}

function buildBQ(id, bank) {
  const bqList = document.getElementById(id);
  document.querySelector('[aria-controls="'+id+'"]').textContent += ' · ' + bank.length;
  bank.forEach(({group, question, tip, followUp, refs, answers}, i) => {
    if (group !== bank[i - 1]?.group) {
      const heading = document.createElement('h2');
      heading.textContent = group;
      bqList.append(heading);
    }
    const item = document.createElement('details');
    item.innerHTML = `<summary><span>${String(i+1).padStart(2,'0')}</span><b data-field="question"></b><strong class="bq-saved" hidden>Saved</strong></summary>
      <p>${citations(...refs)}</p><div class="bq-warning" role="alert"></div>`;
    setupBQEditor(item, {question, tip, followUp, answer:'', followUpAnswer:'', ...answers});
    bqList.append(item);
  });
}
buildBQ('hr-questions', hrBank);
buildBQ('technical-questions', technicalBank);
function showBQ(technical) {
  for (const link of document.querySelectorAll('.bq-switch a')) {
    const panel=document.getElementById(link.getAttribute('aria-controls'));
    panel.hidden = (panel.id === 'technical-questions') !== technical;
    if (panel.hidden) link.removeAttribute('aria-current');
    else link.setAttribute('aria-current','page');
  }
  document.getElementById('bq').scrollTop=0;
}
