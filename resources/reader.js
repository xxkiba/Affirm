const $ = selector => document.querySelector(selector);
const tabs = [...document.querySelectorAll('.tabs button')];
const names = tabs.map(button => button.textContent);
const labels = ['题目正文', '讨论内容', '面试时间线', '参考解法'];
const selectors = [null, '.comment', '.event', '.solution'];
let done = new Set(), id = 1, part = 0, sort = 0, dir = 1, shown = [];

try {
  done = new Set(JSON.parse(localStorage.getItem(progressKey) || '[]'));
} catch { /* Storage may be unavailable for file URLs. */ }

function toggle(n) {
  if (done.has(n)) done.delete(n);
  else done.add(n);
  try { localStorage.setItem(progressKey, JSON.stringify([...done])); } catch {}
  drawList();
}

function score(q) {
  if (sort === 0) return q.id;
  if (sort === 2) return q.freq == null ? dir * Infinity : -q.freq;
  if (!q.date) return Infinity;
  if (/^\d{4}-/.test(q.date)) return (Date.now() - Date.parse(q.date)) / 86400000;
  return parseInt(q.date) * (q.date.includes('week') ? 7 : 30);
}

function drawList() {
  const filter = $('#filter').selectedIndex;
  const query = $('#search').value.trim().toLowerCase();
  shown = questions.filter(q => {
    const matches = [true, !done.has(q.id), done.has(q.id), !!questionContent[q.id]?.description];
    const forum = questionContent[q.id]?.['1point3acres'] ? '一亩三分地 1Point3Acres' : '';
    return matches[filter] && [q.name, ...q.tags, forum, ...(questionContent[q.id]?.aliases || [])].join(' ').toLowerCase().includes(query);
  }).sort((a,b) => dir * (score(a) - score(b)));


  $('#list').innerHTML = shown.map(q => `
    <div class="row entry ${q.id === id ? 'active' : ''}" data-id="${q.id}">
      <input type="checkbox" aria-label="Mark #${q.id} done" ${done.has(q.id) ? 'checked' : ''}>
      <div>
        <a href="#${q.id}">${q.name}</a>
        <div class="tags">${q.tags.map(t => '<span>' + t + '</span>').join('')}${questionContent[q.id]?.['1point3acres'] ? '<span class="forum-tag">一亩三分地</span>' : ''}</div>
      </div>
      <span class="date">${q.date || '—'}</span>
      ${q.freq == null ? '<small>1 report</small>' : '<div class="meter"><i style="width:' + q.freq + '%"></i></div>'}
    </div>`).join('') ||
    '<p style="text-align:center">没有匹配的题目</p>';
  const total = questions.length;
  const recorded = questions.filter(q => questionContent[q.id]?.description).length;
  $('#progress').textContent = done.size + ' / ' + total + ' completed';
  $('#fill').style.width = $('#percent').textContent = Math.round(done.size / total * 100) + '%';
  $('#mark').checked = done.has(id);
  $('#count').textContent = '已录入 ' + recorded + ' / ' + total + ' 题';
  const pos = shown.findIndex(q => q.id === id);
  $('#prev').disabled = pos <= 0;
  $('#next').disabled = !shown.length || pos === shown.length - 1;
}

const sectionLinks = [...document.querySelectorAll('.sections a')];
const navToggle = $('#nav-toggle');
const navKey = 'affirm-nav-compact';
function setCompact(compact) {
  $('.workspace').classList.toggle('compact', compact);
  navToggle.title = compact ? '展开导航栏' : '收起导航栏';
  navToggle.setAttribute('aria-label', navToggle.title);
  navToggle.setAttribute('aria-expanded', String(!compact));
}
try { setCompact(localStorage.getItem(navKey) === '1'); } catch {}
navToggle.onclick = () => {
  const compact = !$('.workspace').classList.contains('compact');
  setCompact(compact);
  try { localStorage.setItem(navKey, compact ? '1' : '0'); } catch {}
};
let renderedCodingHash = null;

function render() {
  const hash = location.hash.slice(1);
  const route = hash === 'bq-technical' ? 'bq' : hash;
  if (route === 'bq') showBQ(hash === 'bq-technical');
  const section = sectionLinks.find(link => link.dataset.section === route) || sectionLinks[0];
  for (const link of sectionLinks) {
    const selected = link === section;
    document.getElementById(link.dataset.section).hidden = !selected;
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = 'Affirm Interview Questions · ' + section.textContent.trim();
  if (section !== sectionLinks[0]) return;
  // Keep the current code examples, filters and scroll positions when returning.
  if (renderedCodingHash === hash) return;
  renderedCodingHash = hash;
  const [n, p] = location.hash.slice(1).split('-').map(Number);
  id = questions[n - 1] ? n : 1;
  part = tabs[p] && (p !== 4 || questionContent[id]?.['1point3acres']) ? p : 0;
  sectionLinks[0].href = '#' + id + (part ? '-' + part : '');
  drawList();
  $('#num').textContent = '#' + String(id).padStart(2, '0');
  $('#title').textContent = questions[id - 1].name;

  const content = questionContent[id] || {};
  const source = $('#source');
  source.hidden = !content.source;
  if (content.source) source.href = content.source;
  else source.removeAttribute('href');
  tabs.forEach((button, i) => {
    const section = content[names[i].toLowerCase()];
    if (i === 4) button.hidden = !section;
    button.textContent = names[i];
    if (section && selectors[i]) {
      const template = document.createElement('template');
      template.innerHTML = section;
      button.textContent += ' (' + template.content.querySelectorAll(selectors[i]).length + ')';
    }
    button.setAttribute('aria-pressed', i === part);
  });
  const body = content[names[part].toLowerCase()];
  $('#reader').innerHTML = body ? '<div class="content">' + body + '</div>' : `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="${['M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4','M3 4h18v13H9l-6 4z M7 9h10 M7 13h6','M12 3a9 9 0 1 0 .01 0 M12 7v5l4 2','M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18'][part]}"/></svg><b>${labels[part]}待录入</b>第 ${id} 题 · ${tabs[part].textContent}</div>`;
  $('#reader').scrollTop = 0;
  document.querySelectorAll('#reader pre').forEach(decorateCode);

  const active = $('.active'), box = $('.box');
  if (active) {
    const r = active.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top + 45 || r.bottom > b.bottom) box.scrollTop += r.top - b.top - 50;
  }
}

function step(delta) {
  const q = shown[shown.findIndex(x => x.id === id) + delta];
  if (q) location.hash = q.id;
}

$('#list').onclick = e => {
  const n = Number(e.target.closest('.entry')?.dataset.id);
  if (!n) return;
  if (e.target.matches('input')) toggle(n);
  else location.hash = n;
};
$('#mark').onchange = () => toggle(id);
$('#filter').onchange = $('#search').oninput = drawList;
tabs.forEach((button, i) => button.onclick = () => location.hash = id + '-' + i);
document.querySelectorAll('[data-sort]').forEach(button => {
  button.onclick = () => {
    const v = Number(button.dataset.sort);
    dir = sort === v ? -dir : 1;
    sort = v;
    drawList();
  };
});
$('#next').onclick = () => step(1);
$('#prev').onclick = () => step(-1);

// Classic scripts allow offline loading from file:// without a local server.
function loadQuestion(file) {
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'resources/questions/' + file;
    script.onload = () => resolve(null);
    script.onerror = () => resolve(file);
    document.head.append(script);
  });
}

Promise.all(questionFiles.map(loadQuestion)).then(results => {
  mergeReports();
  window.onhashchange = render;
  render();
  const missing = results.filter(Boolean);
  if (missing.length) {
    const warning = document.createElement('div');
    warning.textContent = '题目文件加载失败：' + missing.join(', ');
    $('aside').prepend(warning);
  }
});
