(() => {
  const diagram = (title, hidden) => {
    const layout = [
      ['ROOT',224,24], ['X',65,80,0], ['Y',154,80,0], ['Z',355,80,0],
      ['B',65,136,1], ['C',154,136,2], ['D',355,136,3],
      ['F',31,192,4], ['G',99,192,4], ['POPUP',230,192,6],
      ['I',315,192,6], ['J',385,192,6], ['K',455,192,6],
      ['N',161,248,9], ['O',230,248,9], ['P',299,248,9]
    ];
    const links = layout.slice(1).map(([,x,y,i]) => {
      const [,px,py] = layout[i];
      return `<path d="M${px} ${py+16} V${py+28} H${x} V${y-16}"/>`;
    });
    const nodes = layout.map(([name,x,y]) => {
      const off = hidden.includes(name);
      const color = off ? '#ffb18f' : name === 'POPUP' ? '#65eac4' : '#a5c8ff';
      const width = name === 'POPUP' ? 86 : name === 'ROOT' ? 70 : 50;
      return `<g fill="${color}"><rect x="${x-width/2}" y="${y-16}" width="${width}" height="32" rx="9" fill-opacity=".09" stroke="${color}" stroke-opacity=".7"/><text x="${x}" y="${y+5}">${off ? '('+name+')' : name}</text></g>`;
    });
    return `<h3>${title}</h3><svg class="decision-tree" width="490" viewBox="0 0 490 272" role="img" aria-label="${title}. Nodes marked hidden: ${hidden.join(', ')}">
      <g fill="none" stroke="#627da4" stroke-width="1.6">${links.join('')}</g>${nodes.join('')}</svg>`;
  };

  const domNode = `class DomNode(object):
    def __init__(self, id="", hidden=False, children=None):
        self.id = id  # type: str
        self.hidden = hidden  # type: bool
        self.children = children or []  # type: List[DomNode]


def open_popup(root):
    """Implement this"""`;

  const commentTree = String.raw`<pre data-lang="Text"><code>// Initial State:

//              ROOT
//          /     |    \
//         /      |     \
//       B       C        D
//    /   |            /  | \  \
//   /    |           /   |  \  \
// F      G      (POPUP)  I  J  (K)
//              /   |   \   / \
//             /    |    \  Z  Y
//            N     O    (P)


// After openPopup called:

//              ROOT
//          /     |    \
//         /      |     \
//      (B)      (C)      D
//    /   |            /  | \   \
//   /    |           /   |  \   \
// F      G       POPUP  (I)  (J) (K)
//              /   |   \
//             /    |    \
//            N     O     (P)</code></pre>`;

  questionContent[5] = {
    description: `
<p>At Affirm we want to make our core product accessible for all users. A big part of this is making sure people who use a screen reader (a tool that reads web content aloud) to navigate the web are able to use our product.</p>
<p>We can represent the DOM of a webpage as a tree composed of <code>DomNode</code> objects. A <code>DomNode</code> object keeps track of a unique id, a boolean that is true if the node is hidden from screen readers, and an array of children.</p>
<p>Suppose we have a tree representing the main view of Affirm’s core checkout flow. One of the nodes in the tree has the id “POPUP”. Implement a function called <code>open_popup</code> that modifies the tree such that all content is hidden from screen readers except for the popup node and its descendants. The function should accept the root node as a parameter, and return <code>null</code>.</p>
<h2>Rules/Notes</h2>
<ul>
<li>If a node’s hidden property is true, all descendant nodes are hidden from screen readers as well.</li>
<li>All nodes descendant of the popup node should be unchanged. In other words if a node is hidden, it should remain hidden.</li>
<li>All nodes descendant of nodes that are hidden by <code>open_popup</code> should remain unchanged.</li>
<li>Feel free to add any properties to the the DomNode class.</li>
</ul>
<h2>Example and explanation</h2>
<p>Parentheses indicate that a node’s hidden property is set to true</p>
<p>After open_popup is called, nodes C, I, and J had their hidden properties set to true.</p>
<p>Explanation: F and G didn’t need to be changed because they have an ancestor (B) whose hidden property is true (see first rule). ROOT and D are ancestors of POPUP so they must remain unhidden. C, I, and J’s hidden properties were set to true since they are not descendants of POPUP and do not have any ancestors that are hidden.</p>
<blockquote><strong>整理注记</strong>　原文和下方原图有出入。原图中 D 仍隐藏，导致 POPUP 也不可见，Y 和 C 则仍可见。按初始树和题目规则，应取消 Z、D、POPUP 的隐藏，隐藏 X、Y、I、J。C 由 Y 遮蔽，自身属性保持不变。<a href="#5-3">查看 DFS 解法</a></blockquote>
${diagram('Initial State', ['Z','B','D','POPUP','K','P'])}
${diagram('After openPopup called', ['X','B','D','I','J','K','P'])}
<pre data-lang="Python"><code># unhidden parent nodes all the way to root
# hidden all the siblings of ancestors except POPUP

${domNode}
    def find_pop(node, parent):</code></pre>
<p><small>原题代码在 find_pop 的函数签名处结束。</small></p>`,
    discuss: String.raw`
<section class="comment"><b>sdonald</b>
<p>The initial state and after openPopup state in the question looks wrong.</p>
<p>Shouldnt it be like this:</p>
<pre data-lang="Text"><code>// Initial State:

// ROOT // / |\
// / |\
// B C D // / | / | \\
// / | / | \\
// F G (POPUP) I J (K) // / | \ /\
// / | \ Z Y // N O (P)

// After openPopup called:

// ROOT // / |\
// / |\
// (B) (C) D // / | / | \\
// / | / | \\
// F G POPUP (I) (J) (K) // / |\
// / |\
// N O (P)</code></pre>
<small>0 votes · Jul 5, 2026, 2:57 PM</small></section>
<section class="comment"><b>sdonald</b>
${commentTree}
<small>0 votes · Jul 5, 2026, 2:59 PM</small></section>`,
    timeline: `
<h2>Interview history</h2>
<p>See when this question was last asked and where.</p>
<section class="event"><b>Mid April, 2026</b> · Asked in Phone Screen
<div class="tags"><span>software engineer</span><span>Senior</span><span>NA (North America)</span><span>General hire</span></div></section>
<section class="event"><b>Late March, 2024</b> · Asked in Phone Screen</section>`,
    solution: String.raw`
<details class="solution" open>
<summary>DFS <small>jvallejodiaz · 7 months ago · Python</small></summary>
<p><strong>Intuition</strong> · DFS</p>
<p><strong>Approach</strong> · iterate over the tree to find popup and go up tree hiding sibblings</p>
<p>Time complexity: <code>O(n)</code> &nbsp; Space complexity: <code>O(h)</code> recursion</p>
<pre data-lang="Python"><code>${domNode}
    def mark_hidden(node, parent):
        node.hidden = False
        if parent:
            for sibling in parent.children:
                if sibling.id != node.id:
                    sibling.hidden = True

    def find_pop(node, parent):
        if node.id == "POPUP":
            mark_hidden(node, parent)
            return True
        for child in node.children:
            res = find_pop(child, node)
            if res:
                mark_hidden(child, node)
                return True
        return None

    find_pop(root, None)


def build_tree():
    # Leaf nodes
    F = DomNode("F")
    G = DomNode("G")
    N = DomNode("N")
    O = DomNode("O")
    P = DomNode("P", hidden=True)
    I = DomNode("I")
    J = DomNode("J")
    K = DomNode("K", hidden=True)

    # Mid-level nodes
    B = DomNode("B", hidden=True, children=[F, G])
    POPUP = DomNode("POPUP", hidden=True, children=[N, O, P])
    C = DomNode("C")
    D = DomNode("D", hidden=True, children=[POPUP, I, J, K])

    # Top-level nodes
    X = DomNode("X", children=[B])
    Y = DomNode("Y", children=[C])
    Z = DomNode("Z", hidden=True, children=[D])

    ROOT = DomNode("ROOT", children=[X, Y, Z])
    return ROOT


def print_tree(node, prefix="", is_last=True):
    connector = "└── " if is_last else "├── "
    label = f"({node.id})" if node.hidden else node.id
    print(prefix + connector + label)
    child_prefix = prefix + ("    " if is_last else "│   ")
    for i, child in enumerate(node.children):
        print_tree(child, child_prefix, i == len(node.children) - 1)


def print_root(root):
    label = f"({root.id})" if root.hidden else root.id
    print(label)
    for i, child in enumerate(root.children):
        print_tree(child, "", i == len(root.children) - 1)


def main():
    root = build_tree()

    print("=== Before open_popup ===")
    print_root(root)

    open_popup(root)

    print("\n=== After open_popup ===")
    print_root(root)


if __name__ == "__main__":
    main()</code></pre>
</details>
<h3>示例运行结果</h3>
${diagram('After open_popup · DFS', ['X','Y','B','I','J','K','P'])}`
  };
})();
