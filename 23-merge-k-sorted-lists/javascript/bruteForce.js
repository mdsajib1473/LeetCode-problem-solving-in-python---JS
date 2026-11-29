class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function mergeKLists(lists) {
  const values = [];
  for (const head of lists) {
    let current = head;
    while (current) {
      values.push(current.val);
      current = current.next;
    }
  }
  values.sort((a, b) => a - b);
  return buildLinkedList(values);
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
    [[[1, 4, 5], [1, 3, 4], [2, 6]], [1, 1, 2, 3, 4, 4, 5, 6]],
    [[], []],
    [[[]], []],
    [[[], []], []],
    [[[1]], [1]],
    [[[], [1]], [1]],
    [[[2], [1]], [1, 2]],
    [[[1, 2, 3], [4, 5, 6]], [1, 2, 3, 4, 5, 6]],
    [[[4, 5, 6], [1, 2, 3]], [1, 2, 3, 4, 5, 6]],
    [[[-10, -5, 0], [-7, -3], [5, 10]], [-10, -7, -5, -3, 0, 5, 10]],
    [[[1, 1, 1], [1, 1], [1]], [1, 1, 1, 1, 1, 1]],
    [[[-10000], [10000], [0]], [-10000, 0, 10000]],
    [[[1, 3, 5, 7], [2, 4, 6, 8], [0, 9, 10, 11]], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]],
    [[[5], [], [3], [], [1]], [1, 3, 5]],
  ];

  let passedCount = 0;
  for (const [listValues, expected] of testCases) {
    const lists = listValues.map((values) => buildLinkedList(values));
    const actual = linkedListToArray(mergeKLists(lists));
    const passed = JSON.stringify(actual) === JSON.stringify(expected);
    if (passed) passedCount++;
    console.log(`Input:    lists = ${JSON.stringify(listValues)}`);
    console.log(`Expected: ${JSON.stringify(expected)}`);
    console.log(`Actual:   ${JSON.stringify(actual)}`);
    console.log(`Result:   ${passed ? "PASS" : "FAIL"}`);
    console.log();
  }

  console.log(`Passed ${passedCount} of ${testCases.length} tests`);
}

runTests();
