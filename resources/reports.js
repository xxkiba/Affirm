// Stable report numbers use the order of the Dec 12, 2026 snapshot, 20 rows per page.
const reports = `
1200214|261210|affirm mle 电面|10|MLE 电面。两天日志与信任分，追问复杂度、测试、并发、存储和上线风险。stdin 练习属于网站 AI Insights。
1200200|261210|美国支付宝人力店面-老年岗|BQ|Senior HR。自我介绍、公司和岗位动机、离职、下一份工作、AI 使用、跨团队沟通、疑似 mentoring。
1198446|261126|Affirm HM 面|BQ|Online Storage HM。最复杂项目、正负反馈、TiDB 和其他数据源的职责。
1197570|261118|贷款公司VO挂经|16 1 BQ|SWE II。按商家聚合 24 小时交易；AI 轮修徽章逻辑、补课程进度 API；HM 问学习和分歧。
1197258|261116|Affirm 全套|16 SD BQ|Staff。作者在回复中更正小时聚合和 Typeahead 为初筛。后续有项目深挖、HM、利益相关方协作及 skip-level，未列具体 BQ。
1196938|261113|affrim screening|6|双面试官。先处理 underwriting，再做可传播的欺诈状态。追问能否写得更简洁。
1196023|261106|affirm ng面经|FE BQ|前端 NG。HR 问 React、项目和职业目标；TS/JS 全栈任务，作者回忆可能是 React 表格再补后端；HM 深挖实习、挑战、反馈、合作、AI。
1194833|261028|affirm 新鲜店面|10|先汇总用户历史再算信任分，追问生产化和超大日志。
1194728|261027|Affirm 技术电面|6|事件去重调试和可疑值传播，每部分后问可维护性。有一位旁听面试官。
1191346|260930|简单题没过 呵呵|2|作者回复称老码农。自行建模、按收牌数决胜，回忆多人版可能轮流分余牌。
1191290|260929|affirm 面筋|BQ|HM。挑战项目、动机、紧迫时间线、团队合作、如何识别系统改进点。
1190959|260927|【新】啊伐木面经全程|6 10 BQ|初筛 Fraud，VO 信任分。强调澄清、生产化、有意义的测试。作者转述反馈是代码过于集中、提问不足。
1190342|260922|affirm 面筋|8|转引本页第 16 帖，未给出新的匹配条件。
1187374|260825|Affirm HR 面經|BQ|HR。公司与职位动机、Infra 或 Backend、离职、项目、常用技术、带领工程师。
1187117|260822|affirm店面hm挂|9 BQ|兑换与撤销，固定 2015 年末截止日。回复补充 HM 让介绍项目并追问细节。
1186962|260821|Affirm 店面郭靖|8|多级无环商户树，按顶层母公司写贷款，后续为每笔交易分配贷款 ID。
1186750|260819|affirm 店面|8|按顶层公司分组。作者提醒先看懂输入、输出和已有代码。
1185310|260806|阿伐木店面|8|沿父链向上找，注意无子公司的节点和嵌套字典更新。未回忆出具体追问。
1184381|260728|Affirm店面挂经|6 BQ|开场聊项目。欺诈调试与函数实现，作者特意确认该场没有第三问。
1183828|260722|贷款公司店面过经|6|检查事件类型、必填字段、可疑值传播；补测试后追问数据结构和生产服务。
1183258|260716|Affirm Coding|4|Dispute Status 两部分，先修 bug，再基于原代码处理事件。
1183215|260716|Affirm Software Engineer|2|类设计与洗牌，同点牌留在奖池，扩展到 N 人。
1183112|260715|讨债公司HR面|BQ|动机、经理的反馈、辅导经验、近期项目和自我介绍。
1183031|260714|啊伐木店面新题|4|争议事件处理。评论转贴 InterviewDB 题干，含 event_type、缺失键和 O(1) 查询要求。
1182980|260714|affirm 店面|10|两天日志、两种贷款类型。第二问复用第一问历史数据，避免中途重构。
1182735|260711|Affirm虚拟表演|6 SD BQ|欺诈检测和分期还款设计，银行每日开放一小时，支付结果发短信或邮件。两轮 BQ 未列题。
1178092|260526|Affirm店面挂经|6|三问版本。追加记录并输出所有欺诈交易，讨论生产环境。
1176673|260513|Affirm 电面挂经|9|给定对象，处理兑换和撤销，截止日为 2015-12-31。
1172965|260414|啊伐木vo|13 SD BQ|日终余额和最少清算；实验平台配置、流量、指标；项目实现、协作与踩坑；HM 偏 how，PM 聊产品理解。评论指出贪心不足。
1170664|260328|affirm 店面|BQ Coding|多维记录聚合，细节不足以归入具体题。HM 问最自豪的项目及反馈。
1168864|260316|啊伐木 VO|9|CSV stdin、时间窗口、每人上限、查询日可用性。回复强调须调用已有类和函数。
1168829|260316|Gusto三轮挂经|排除|作者明确更正为 Gusto。排班系统和键值题不计入 Affirm。
1168276|260312|Affirm三场挂经|8 SD BQ|Staff。最大影响力项目、个人角色、贷款归集与交易匹配、A/B 测试。面试官提示先利用题设约束。
1166714|260227|affirm VO面筋|10 SD BQ|Coding 指向第 3 页第 14 帖。A/B 测试、过往经历、HM 方法题、PM 行为面。
1166226|260224|Affirm店面|6 BQ|PII 集合和两种事件。作者在评论补充开场问最自豪项目。
1159805|260101|Affirm ng sde 挂经 （所有面试通过但突然不sponsor）|8 2 BQ|NG。HR 问优先级；第一轮引用母公司题，第二轮纸牌。工程领导问项目中的意外。
1159268|251226|Affirm 电面挂经|8|无子公司节点与缺失键。作者补充简单 map 足够，未给出追问细节。
1158301|251217|Affirm 滇缅挂经|15|最短唯一子串。给出四个样例，未确认并列处理规则。
1157822|251212|地里'爆红独角兽'面经|排除|作者确认借用了 Affirm 标签。租金支付公司、LRU 和 Ticketmaster 不纳入。
1157263|251208|付款公司電面|16|按距今小时数归档，举例跨午夜的 23 和 22 小时。讨论单元测试和编码速度。
1154516|251114|Affirm 挂经|8|CC → AA → DD，输出每笔贷款顶层公司。注意空子公司列表。
1153404|251106|Affirm 店面挂经|16|CSV 已解析，必须调用提供的枚举和时间差函数。按商户和小时汇总，追问生产优化。
1150335|251016|affirm 面经|Coding|只确认涉及 enum 和 datetime。作者回复对输入格式记忆不清，不推断具体题号。
1149989|251014|affirm昂塞面筋|2|两人每轮两分。3 人 56 张每人 18 张，丢弃 2 张，输出赢家与每人得分。
1149121|251007|阿伐木全套挂经|BQ|SDE II。技术初筛、BQ、VO Coding 和领导轮，作者未披露具体题目。
1148267|251001|Affirm Phone|18|Hit Counter。作者仅说追问细，未列具体追问。
1144700|250908|Affirm HR|BQ|SDE II。详细工作经历、简历和期望薪资。
1142619|250822|affirm SDE 2 电面|8|先保存顶层商户的贷款，再匹配交易。题干与模板较长。
1138337|250724|affirm最终面|3 BQ|Decision Tree，作者在回复确认生产化追问。HM 问冲突、骄傲的项目、理想环境和经理。
1137375|250717|阿伐木挂经|SD Coding|A/B 测试和 game play。未说明游戏规则，不直接认定为纸牌题。
1136991|250714|Affirm VO 挂经|2 BQ Coding|初筛纸牌，VO 事件过滤题未说明具体业务。评论另有两组日志与评分经历。两次 HM。
1136312|250709|Affirm Phone 大概率挂|Coding|Account loan status，Part 1 通过才解锁 Part 2。未确认是否是争议状态题。
1133756|250619|阿伐木 电面 挂经|6 SD|Staff。事件调试、缺键和解析输入，题型类似 Fraud。Venmo 数据建模，作者与评论对 withdraw 方向有分歧。
1132917|250613|Affirm Senior 店面|10|两天订单与信任分，追问日志流。作者回复确认评分不更新历史金额。
1127958|250508|Affirm面试过了但没坑版|2|初筛引用前三页外的帖子，VO 引用本页第 20 帖图片，未另述新题。
1126117|250426|Affirm 店面过经|Coding|Senior。两问，面试官接受线性删除。题目链接超出本次范围，不能仅凭删除复杂度认定为 RandomizedSet。
1123176|250409|affirm 店面|SD|一小时实验平台设计。分流、实验管理和报表均被细问。
1122248|250404|Affirm 店面|7|明确指向 Insert Delete GetRandom O(1)，未提重复元素追问。
1121263|250331|affirm店面|14|压缩与解压。省略单次计数、多位数、超长分块边界、原文含数字。
1120083|250325|Affirm coding question|2|图片题。按收牌数计分，同分比最大牌，扩展 N 人并随机分配余牌。
`.trim().split('\n').map((line,i)=>{
  const [id,d,title,tags,note]=line.split('|');
  return {id,date:'20'+d.slice(0,2)+'-'+d.slice(2,4)+'-'+d.slice(4),title,tags:tags.split(' '),note,page:Math.floor(i/20)+1,row:i%20+1};
});
function citations(...numbers) {
  return numbers.map(n=>{
    const r=reports[n-1];
    return `<a class="ref" href="https://www.1point3acres.com/interview/thread/${r.id}" target="_blank" rel="noreferrer" title="${r.title} · ${r.date}">P${r.page}·${r.row}</a>`;
  }).join(' ');
}

const codingNotes = {
  1: ['仅用 HackerRank 内置 AI。先修 3 个徽章，再实现进度 GET 接口，让两个前端进度条显示正确。帖子用 Starter、Deep Learner、Broad Learner，名称与题库版本不同。', 'How would you verify that each badge and both progress bars still work after the change?'],
  2: ['至少三种余牌规则。P1·10 回忆轮流发完，P3·4 明确丢弃，P3·20 图片要求随机分配。P2·2 同点牌留池，P3·20 最终同分比最大牌。', 'Extend the game to N players and M cards. What happens to the remainder, equal ranks and the final partial round?'],
  3: ['作者回复确认追问如何达到生产代码标准，未给出具体规模。练习时可从验证输入、树版本和测试切入。', 'What would you change before putting this decision tree into production?'],
  4: ['两帖均为先调试再处理事件。P2·4 的评论转引 InterviewDB，补充检查 event_type 和缺失键，以及常数时间查询。', 'How would you maintain a loan’s current status with O(1) reads as disputes reopen or close?'],
  6: ['P1·6 问简化代码，P1·9 每部分后问可维护性，P1·12 和 P1·20 问数据结构、生产化和有效测试。P2·7 有第三问，P1·19 明确没有。P3·13 仅确认相似事件题，需自己解析输入。', 'Why a set? How would you simplify each phase, test indirect PII propagation and prepare the service for production? What changes if you must output every flagged transaction?'],
  7: ['P3·18 确认平均 O(1) 的插入、删除和随机选择。该帖没有确认允许重复值的扩展。', 'How does moving the last element preserve uniform sampling and constant-time removal?'],
  8: ['P1·16 确认多级无环，P2·17 和 P3·1 提醒空子列表。P2·13 的面试官要求利用题设约束，避免过度泛化。第二问给交易匹配 loan ID。', 'How do you find the billing company for a deeply nested merchant? Which identifiers must survive aggregation for transaction matching?'],
  9: ['P1·15 与 P2·8 含 unredeem 和固定截止日；P2·11 使用 stdin 与给定类，要求同时检查事件有效期、查询日有效期和剩余次数。', 'What happens if a user reaches the cap, reverses a redemption, and queries after the promotion expires?'],
  10: ['P1·1 明确追问复杂度、边界、并发、存储与风险。P1·8 问超大输入和生产化。P2·5 强调复用历史；P3·14 追问流式输入，评分不修改历史金额。P3·11 评论也有相似题。', 'How would you process a log stream larger than memory while keeping pending purchases out of historical bounds?'],
  13: ['先求日终余额，再最少笔结清。作者使用贪心，评论提出反例与 DFS。已清零和仅两人是实际遇到的边界。', 'Can largest-first settlement be suboptimal? How would you guarantee the fewest transfers?'],
  14: ['原帖明确追问多位次数、超长字符串的分块合并和原文含数字。示意中的 c 数量有出入，建议用往返测试核对。', 'Decode a12b13. How do you merge compressed chunks ending in aaaa and starting with aabc? How will you distinguish literal digits from counts?'],
  15: ['样例 cheapoair → po、pelican → li，符合最左优先。帖子没有明说并列和无解规则。', 'What should happen when several shortest substrings qualify or none exists?'],
  16: ['P1·4 给出 9 小时桶 78789 + 5477 = 84266；P2·20 跨午夜并讨论单测。P3·2 强调使用已有枚举、时间差函数和生产优化。', 'How would you test hour boundaries, failed transactions and multiple merchants, and optimize this for production?'],
  18: ['原帖仅确认 Hit Counter，以下为练习方向。', 'How do you handle repeated hits in one second and an event exactly 300 seconds old?']
};
function mergeReports(){
  for(const [key,[note,prompt]] of Object.entries(codingNotes)){
    const q=questionContent[key];
    const ids=reports.flatMap((r,i)=>r.tags.includes(key)?[i+1]:[]);
    q['1point3acres']=`<h2>前三页 · 原帖核对</h2><p>${note}</p>
      <p>${citations(...ids)}</p><blockquote><strong>练习问法 · 根据面经整理</strong><br>${prompt}</blockquote>`+(q['1point3acres']||'');
    if(!q.description.includes('#'+key+'-4'))q.description+=`<div class="forum-note"><a href="#${key}-4">查看一亩三分地原帖和追问 ↗</a></div>`;
  }
}
const designCases = [
  ['Typeahead / Autocomplete Server',[5],
   'Given a prefix typed by a user, return suggested completions. The Staff candidate clarified in a reply that this was a screening round.',
   'Define the suggestion limit, latency target, ranking signals and freshness. Walk through a prefix index with cached top results, then explain how updates reach serving replicas.',
   'How would you handle a very common prefix, stale results and out-of-order responses as the user types?'],
  ['Installment loan repayments and notifications',[26],
   'An existing borrower has an active loan. Accept manual web or app payments and scheduled payments. The synchronous bank debit API is available for only one hour each day. Notify the borrower of success or failure by SMS or email. User and loan APIs can be stubbed.',
   'Persist a payment intent before acknowledging it. Separate scheduling, debit attempts, reconciliation and notification delivery. Size the queue drain against the daily bank window.',
   'A debit times out just before the window closes. How do you avoid a second debit and a premature failure message?'],
  ['A/B testing platform',[29,33,34,50,57],
   'Design an experimentation platform. Reports mention experiment configuration and management, traffic allocation, metrics collection and reporting. One candidate described a one-hour phone screen.',
   'Separate configuration from assignment and analysis. Show how an experiment ID and a stable user key determine a bucket. Log actual exposure and join outcome events to it.',
   'How would you increase traffic without moving existing users between variants? What would you check if observed allocation differs from the configured split?'],
  ['Venmo-style transfer data model',[53],
   'Model tables for three flows. A pays B from wallet balance and B withdraws. A pays from a bank account and B withdraws before clearance, then the bank transfer succeeds or fails. The author described a bank-to-wallet withdrawal; a commenter questioned the direction. Clarify it first.',
   'Draw accounts, transfers, funding attempts and ledger entries. Trace available and pending amounts in all three cases. Show how a reversal references the original transfer.',
   'If B can cash out before the funding clears, which account carries the shortfall when the debit fails?']
];
document.querySelector('#design-list').innerHTML=designCases.map(([name,ids,asked,plan,follow],i)=>
 `<details ${i===0?'open':''}><summary><span>0${i+1}</span>${name}</summary>
 <p>${citations(...ids)}</p><p><strong>Reported prompt</strong> · ${asked}</p>
 <p><strong>Practice outline</strong> · ${plan}</p><p><strong>Practice follow-up</strong> · ${follow}</p></details>`).join('');
const indexDialog=document.querySelector('#report-index');
document.querySelector('#open-index').onclick=()=>indexDialog.showModal();
document.querySelector('#close-index').onclick=()=>indexDialog.close();
function listReports(){
 const search=document.querySelector('#report-query').value.trim().toLowerCase();
 const page=Number(document.querySelector('#report-page').value);
 const filtered=reports.flatMap((r,i)=>{
   if((page && r.page!==page)||![r.title,r.note,r.date,...r.tags].join(' ').toLowerCase().includes(search))return [];
   const tags=r.tags.map(t=>{
     if (/^\d+$/.test(t)) return `<a href="#${t}-4">Coding #${t}</a>`;
     if (t==='SD') return '<a href="#system-design">SD</a>';
     if (t!=='BQ') return t;
     const hr=[2,7,14,23,36,47].includes(i+1);
     const technical=!hr || [7,36].includes(i+1);
     return [hr && '<a href="#bq">HR BQ</a>',technical && '<a href="#bq-technical">Technical BQ</a>'].filter(Boolean).join(' · ');
   });
   return [`<div class="report-row"><div>${citations(i+1)} <b>${r.title}</b> <small>${r.date}</small></div><div>${tags.join(' · ')}</div><p>${r.note}</p></div>`];
 });
 document.querySelector('#report-rows').innerHTML=filtered.join('')||'没有匹配的帖子';
 document.querySelector('#report-total').textContent=filtered.length+' / 60';
 indexDialog.scrollTop=0;
}
document.querySelector('#report-rows').onclick=e=>{if(e.target.closest('a[href^="#"]'))indexDialog.close()};
document.querySelector('#report-query').oninput=listReports;
document.querySelector('#report-page').onchange=listReports;
listReports();
