class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseKGroup(head, k) {
  const nodes = [];
  let current = head;
  while (current) {
    nodes.push(current);
    current = current.next;
  }
  if (nodes.length === 0) {
    return null;
  }
  for (let blockStart = 0; blockStart + k <= nodes.length; blockStart += k) {
    let left = blockStart;
    let right = blockStart + k - 1;
    while (left < right) {
      [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
      left++;
      right--;
    }
  }
  for (let index = 0; index < nodes.length - 1; index++) {
    nodes[index].next = nodes[index + 1];
  }
  nodes[nodes.length - 1].next = null;
  return nodes[0];
}

function buildLinkedList(values) {
  const dummy = new ListNode();
  let tail = dummy;
  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }
  return dummy.next;
}

function linkedListToArray(head) {
  const values = [];
  let current = head;
  while (current) {
    values.push(current.val);
    current = current.next;
  }
  return values;
}

function runTests() {
  const testCases = [
    [[1, 2, 3, 4, 5], 2, [2, 1, 4, 3, 5]],
    [[1, 2, 3, 4, 5], 3, [3, 2, 1, 4, 5]],
    [[1], 1, [1]],
    [[1, 2], 1, [1, 2]],
    [[1, 2], 2, [2, 1]],
    [[1, 2, 3], 3, [3, 2, 1]],
    [[1, 2, 3, 4], 1, [1, 2, 3, 4]],
    [[1, 2, 3, 4, 5, 6], 2, [2, 1, 4, 3, 6, 5]],
    [[1, 2, 3, 4, 5, 6], 3, [3, 2, 1, 6, 5, 4]],
    [[1, 2, 3, 4, 5, 6], 6, [6, 5, 4, 3, 2, 1]],
    [[1, 2, 3, 4, 5, 6, 7], 3, [3, 2, 1, 6, 5, 4, 7]],
    [[1, 2, 3, 4, 5, 6, 7], 4, [4, 3, 2, 1, 5, 6, 7]],
    [[1, 2, 3, 4, 5, 6, 7, 8], 3, [3, 2, 1, 6, 5, 4, 7, 8]],
    [[0, 1000], 2, [1000, 0]],
    [[5, 5, 5, 5, 5], 2, [5, 5, 5, 5, 5]],
  ];

  let passedCount = 0;
  for (const [values, k, expected] of testCases) {
    const head = buildLinkedList(values);
    const actual = linkedListToArray(reverseKGroup(head, k));
    const passed = JSON.stringify(actual) === JSON.stringify(expected);
    if (passed) passedCount++;
    console.log(`Input:    head = ${JSON.stringify(values)}, k = ${k}`);
    console.log(`Expected: ${JSON.stringify(expected)}`);
    console.log(`Actual:   ${JSON.stringify(actual)}`);
    console.log(`Result:   ${passed ? "PASS" : "FAIL"}`);
    console.log();
  }

  console.log(`Passed ${passedCount} of ${testCases.length} tests`);
}

runTests();
