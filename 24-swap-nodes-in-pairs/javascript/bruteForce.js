class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function swapPairs(head) {
  if (!head || !head.next) {
    return head;
  }
  const first = head;
  const second = head.next;
  first.next = swapPairs(second.next);
  second.next = first;
  return second;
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
    [[1, 2, 3, 4], [2, 1, 4, 3]],
    [[], []],
    [[1], [1]],
    [[1, 2], [2, 1]],
    [[1, 2, 3], [2, 1, 3]],
    [[1, 2, 3, 4, 5], [2, 1, 4, 3, 5]],
    [[1, 2, 3, 4, 5, 6], [2, 1, 4, 3, 6, 5]],
    [[5, 5, 5, 5], [5, 5, 5, 5]],
    [[0, 100], [100, 0]],
    [[10, 20, 30], [20, 10, 30]],
    [[1, 2, 3, 4, 5, 6, 7], [2, 1, 4, 3, 6, 5, 7]],
    [[7, 8, 9, 10, 11, 12, 13, 14], [8, 7, 10, 9, 12, 11, 14, 13]],
  ];

  let passedCount = 0;
  for (const [values, expected] of testCases) {
    const head = buildLinkedList(values);
    const actual = linkedListToArray(swapPairs(head));
    const passed = JSON.stringify(actual) === JSON.stringify(expected);
    if (passed) passedCount++;
    console.log(`Input:    head = ${JSON.stringify(values)}`);
    console.log(`Expected: ${JSON.stringify(expected)}`);
    console.log(`Actual:   ${JSON.stringify(actual)}`);
    console.log(`Result:   ${passed ? "PASS" : "FAIL"}`);
    console.log();
  }

  console.log(`Passed ${passedCount} of ${testCases.length} tests`);
}

runTests();
