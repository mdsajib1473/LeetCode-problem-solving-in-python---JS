class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseKGroup(head, k) {
  const dummy = new ListNode(0, head);
  let groupPrevious = dummy;
  while (true) {
    let kth = groupPrevious;
    for (let step = 0; step < k && kth; step++) {
      kth = kth.next;
    }
    if (!kth) {
      break;
    }
    const groupNext = kth.next;
    let previous = groupNext;
    let current = groupPrevious.next;
    while (current !== groupNext) {
      const nextNode = current.next;
      current.next = previous;
      previous = current;
      current = nextNode;
    }
    const groupTail = groupPrevious.next;
    groupPrevious.next = kth;
    groupPrevious = groupTail;
  }
  return dummy.next;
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
