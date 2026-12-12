questionContent[7] = {
  description: `
<p>Implement the <code>RandomizedSet</code> class:</p>
<ul>
<li><code>RandomizedSet()</code> Initializes the RandomizedSet object.</li>
<li><code>bool insert(int val)</code> Inserts an item val into the set if not present. Returns true if the item was not present, false otherwise.</li>
<li><code>bool remove(int val)</code> Removes an item val from the set if present. Returns true if the item was present, false otherwise.</li>
<li><code>int getRandom()</code> Returns a random element from the current set of elements (it's guaranteed that at least one element exists when this method is called). Each element must have the same probability of being returned.</li>
</ul>
<p>You must implement the functions of the class such that each function works in average <code>O(1)</code> time complexity. (Leetcode 380)</p>
<h3>Followup</h3><p>allow duplicates (Leetcode 381)</p>`,
  discuss: `<section class="comment"><b>Anonymous</b><p>got this during phone screen</p><small>1 vote · Nov 3, 2025, 3:34</small></section>`,
  timeline: interviewHistory([
    ['Mid July, 2026','Online Assessment (OA)','Software Engineer','Mid Level','NA (North America)','General hire'],
    ['Late November, 2024','Phone Screen']
  ]),
  solution: `
<details class="solution" open>
<summary>O(1) Randomized Set Using List and Hash Map <small>jacob_rushinski · 7 months ago · Python</small></summary>
<p><strong>Intuition</strong></p>
<p>We need to support three operations efficiently: insert, remove, and getRandom. A regular set gives fast insert and remove, but it does not let us access a random element by index in O(1). A list gives fast random index access, but removing from the middle of a list is O(n).</p>
<p>To get the best of both, we can use both a list and a dictionary. The list stores the actual values so we can randomly choose one in O(1). The dictionary maps each value to its index in the list so we can find and remove values in O(1).</p>
<p><strong>Approach</strong></p>
<p>Use two data structures:</p>
<ul><li>values: a list containing all current values.</li><li>index_by_value: a dictionary mapping each value to its index in values.</li></ul>
<p>For <code>insert(val)</code>:</p>
<ol><li>If val already exists in the dictionary, return False.</li><li>Otherwise, append it to the end of the list.</li><li>Store its index in the dictionary.</li><li>Return True.</li></ol>
<p>For <code>remove(val)</code>:</p>
<ol><li>If val does not exist in the dictionary, return False.</li><li>Otherwise, get the index of the value we want to remove.</li><li>Take the last value from the list and move it into the index of the value being removed.</li><li>Update the dictionary so the moved value points to its new index.</li><li>Pop the last element from the list.</li><li>Delete the removed value from the dictionary.</li><li>Return True.</li></ol>
<p>This avoids removing from the middle of the list, which would be O(n). Instead, we only overwrite an index and pop from the end, both of which are O(1).</p>
<p>For <code>getRandom()</code>:</p>
<p>Return a random value from the list using random.choice.</p>
<p><strong>Complexity</strong></p>
<p>Time complexity: O(1) average for insert, remove, and getRandom.</p>
<p>Space complexity: O(n), where n is the number of values currently stored in the set.</p>
<pre data-lang="Python"><code>import random

class RandomizedSet:

    def __init__(self):
        self.values = []
        self.index_by_value = {}

    def insert(self, val: int) -&gt; bool:
        if val in self.index_by_value:
            return False

        self.index_by_value[val] = len(self.values)
        self.values.append(val)

        return True

    def remove(self, val: int) -&gt; bool:
        if val not in self.index_by_value:
            return False

        index_to_remove = self.index_by_value[val]
        last_value = self.values[-1]

        self.values[index_to_remove] = last_value
        self.index_by_value[last_value] = index_to_remove

        self.values.pop()
        del self.index_by_value[val]

        return True

    def getRandom(self) -&gt; int:
        return random.choice(self.values)</code></pre>
</details>
<details class="solution">
<summary>Solution in O(1) time <small>interviewprep999 · 5 months ago · Java → Python</small></summary>
<p><strong>Intuition</strong></p>
<p>To achieve O(1) time complexity for insert, remove, and getRandom, we need to combine two data structures: An array list allows O(1) random access by index for getRandom(), and O(1) appends at the end. A hash map allows O(1) lookups to check if a value exists and retrieve its index. The main challenge is O(1) removal from an array list, as deleting an element from an arbitrary index usually requires O(N) time to shift elements. We can bypass this by swapping the element to be removed with the last element in the array list, updating the hash map with the new index of the swapped element, and then popping the last element in O(1) time.</p>
<p><strong>Approach · Python adaptation</strong></p>
<p>Use a list for the values, a dictionary mapping each value to its index, and a Random instance for generating random indices.</p>
<ol>
<li><code>insert(val)</code> checks for duplicates, records the current list length as the new index, and appends the value.</li>
<li><code>remove(val)</code> returns False if the value is missing. Otherwise remove its index from the dictionary and pop the last value. If the removed element was not last, fill its slot and update the moved value’s index.</li>
<li><code>getRandom()</code> samples a uniform index from 0 through len(values) − 1 using randrange.</li>
</ol>
<p><strong>Complexity</strong> · Average O(1) insertion and removal, expected O(1) random selection, O(N) space for N unique values.</p>
<pre data-lang="Python"><code>from random import Random


class RandomizedSet:
    def __init__(self):
        self.values = []
        self.indices = {}
        self.rand = Random()

    def insert(self, val: int) -&gt; bool:
        if val in self.indices:
            return False
        self.indices[val] = len(self.values)
        self.values.append(val)
        return True

    def remove(self, val: int) -&gt; bool:
        if val not in self.indices:
            return False
        index = self.indices.pop(val)
        last = self.values.pop()
        if index &lt; len(self.values):
            self.values[index] = last
            self.indices[last] = index
        return True

    def getRandom(self) -&gt; int:
        return self.values[self.rand.randrange(len(self.values))]


if __name__ == "__main__":
    rs = RandomizedSet()
    for value in (10, 50, 20, 40):
        print(rs.insert(value))
    print(rs.remove(50))
    print(rs.getRandom())</code></pre>
</details>`
};
