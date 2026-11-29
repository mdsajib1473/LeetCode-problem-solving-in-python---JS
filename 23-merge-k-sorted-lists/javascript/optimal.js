class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MinHeap {
  constructor() {
    this.nodes = [];
  }

  size() {
    return this.nodes.length;
  }

  push(node) {
    this.nodes.push(node);
    let childIndex = this.nodes.length - 1;
    while (childIndex > 0) {
      const parentIndex = Math.floor((childIndex - 1) / 2);
      if (this.nodes[parentIndex].val <= this.nodes[childIndex].val) {
        break;
      }
      this.swap(parentIndex, childIndex);
      childIndex = parentIndex;
    }
  }

  pop() {
    const smallest = this.nodes[0];
    const last = this.nodes.pop();
    if (this.nodes.length > 0) {
      this.nodes[0] = last;
      let parentIndex = 0;
      while (true) {
        const leftIndex = 2 * parentIndex + 1;
        const rightIndex = 2 * parentIndex + 2;
        let smallestIndex = parentIndex;
        if (leftIndex < this.nodes.length && this.nodes[leftIndex].val < this.nodes[smallestIndex].val) {
          smallestIndex = leftIndex;
        }
        if (rightIndex < this.nodes.length && this.nodes[rightIndex].val < this.nodes[smallestIndex].val) {
          smallestIndex = rightIndex;
        }
        if (smallestIndex === parentIndex) {
          break;
        }
        this.swap(parentIndex, smallestIndex);
        parentIndex = smallestIndex;
      }
    }
    return smallest;
  }

  swap(firstIndex, secondIndex) {
    [this.nodes[firstIndex], this.nodes[secondIndex]] = [this.nodes[secondIndex], this.nodes[firstIndex]];
  }
}

function mergeKLists(lists) {
  const heap = new MinHeap();
  for (const head of lists) {
    if (head) {
      heap.push(head);
    }
  }
  const dummy = new ListNode();
  let tail = dummy;
  while (heap.size() > 0) {
    const node = heap.pop();
    tail.next = node;
    tail = tail.next;
    if (node.next) {
      heap.push(node.next);
    }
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
