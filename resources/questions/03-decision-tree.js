(() => {
  // [label, x, left child, right child]. A leaf has no children.
  function tree(width, levels, root, label) {
    const edges = [], nodes = [];
    function visit([value, x, left, right], y) {
      const split = !!left;
      if (split) {
        for (const child of [left, right]) {
          edges.push(`<path d="M${x} ${y + 16} V${y + 36} H${child[1]} V${y + 56}" />`);
          visit(child, y + 72);
        }
      }
      const w = split ? 86 : 38;
      const color = split ? '#95bbff' : {Y:'#69e0bd',N:'#ffa991',X:'#aab9cd'}[value];
      nodes.push(`<g fill="${color}">
        <rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="${split?8:16}" fill-opacity=".1" stroke="${color}" stroke-opacity=".7"/>
        <text x="${x}" y="${y+5}">${value.replace('<','&lt;')}</text>
      </g>`);
    }
    visit(root, 25);
    return `<svg class="decision-tree" role="img" aria-label="${label}" width="${width}" viewBox="0 0 ${width} ${50+72*(levels-1)}">
      <g fill="none" stroke="#627da4" stroke-width="1.6">${edges.join('')}</g>
      ${nodes.join('')}
    </svg>`;
  }

  const full = ['X1 < 3', 206,
    ['X2 < 1', 85, ['N', 34], ['Y', 136]],
    ['X1 < 6', 327, ['N', 261], ['X3 < 2', 393, ['Y', 347], ['N', 439]]]
  ];
  const second = (a,b) => ['X1 < 3', 150, ['X2 < 1', 87, [a, 35], [b, 139]], ['N', 213]];

  questionContent[3] = {
    description: `
<p>A decision tree is a data structure that can be evaluated on a set of signals and return a decision (e.g. Yes or No ("Y" or "N")). Each interior node of the tree is associated with a particular signal and a constant value against which to compare that signal, and each leaf node has a value which will be returned by the tree.</p>
<p>To evaluate the tree on a set of signals we traverse the tree, starting at the root and comparing the appropriate signal value to the constant associated with each interior node. If the signal value is <strong>less than</strong> the constant we proceed down the <strong>left</strong> subtree and if it is <strong>greater than or equal to</strong> the constant we proceed down the <strong>right</strong> subtree. We continue until we reach a leaf at which point we return the value associated with the leaf.</p>
<p>For example, suppose that we have a set of integer-valued signals <code>{X1, X2, X3}</code>. Consider the following decision tree:</p>
${tree(474,4,full,'X1 below 3 tests X2 below 1 for N or Y. Otherwise X1 below 6 gives N, else test X3 below 2 for Y or N.')}
<p>If we evaluate this tree on signals <code>{X1: 2, X2: 1, X3: 11}</code> the result will be <strong>Y</strong>. Evaluating on signals <code>{X1: 8, X2: 4, X3: 12}</code> we get <strong>N</strong>.</p>
<p>We can use these to implement decisions that need to be made repeatedly on different input values. For instance, a given decision tree might represent a rule to decide whether or not a given transaction looks fraudulent, and the signals could represent different quantities like X1) the age of the account in days, X2) the dollar value of the transaction, and X3) the time in hours since the last transaction attempt.</p>
<p>In real life, we would probably grow a decision tree via some machine learning algorithm. In this exercise, however, we will manually create the tree that we want.</p>
<p>We can grow a decision tree by starting with a single-leaf tree and recursively splitting the leaves of the tree. We do this by associating a split condition to a node, creating two new leaves below it, and associating a return value to each of those leaves. So to grow the tree above we start with a single-leaf tree:</p>
${tree(80,1,['Y',40],'Single leaf Y')}
<p>Then add the split condition <code>X1 &lt; 3</code> and (optionally) assign return values to the new leaves:</p>
${tree(240,2,['X1 < 3',120,['Y',54],['N',186]],'X1 below 3 returns Y, otherwise N')}
<p>Then add a split condition to the left leaf:</p>
${tree(300,3,second('X','X'),'Split the left leaf at X2 below 1. Both new leaves are marked X.')}
<p>Assign return values to the new leaves:</p>
${tree(300,3,second('N','Y'),'Assign N to the left leaf and Y to the right leaf under X2.')}
<p>And so on until we are done. The goal of this question is to implement a decision tree that can be grown incrementally in this fashion and evaluated on a particular set of signals. Concretely you should implement the following pseudocode API in the language of your choice:</p>
<pre data-lang="Pseudocode"><code>class DecisionTree:
    method add_split(leaf, signal_name, constant):
        Add a split condition to the given leaf node.
        Return the newly created leaves for future calls.

    method set_leaf_value(leaf, value):
        Set the return value for a leaf node.

    method evaluate(signals):
        Evaluate the tree on a mapping of signal_name -&gt; signal_value.
        Return the value of the leaf node reached by traversing the tree.</code></pre>
<p>Afterwards, use your solution to grow the example tree above and write some test cases.</p>`,
    discuss: `
<section class="comment"><b>sebastianbobrinsky</b>
<p>Follow-up questions: how to store the decision tree if it's very large.</p></section>`,
    timeline: `
<h2>Interview history</h2>
<p>See when this question was last asked and where.</p>
<section class="event"><b>Mid April, 2025</b> · Asked in Onsite Interview</section>
<section class="event"><b>Early January, 2025</b> · Asked in Phone Screen</section>
<section class="event">Asked on <b>Late December, 2024</b></section>`
  };
})();
