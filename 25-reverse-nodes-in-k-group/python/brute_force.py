class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_k_group(head, k):
    nodes = []
    current = head
    while current:
        nodes.append(current)
        current = current.next
    if not nodes:
        return None
    for block_start in range(0, len(nodes) - k + 1, k):
        left = block_start
        right = block_start + k - 1
        while left < right:
            nodes[left], nodes[right] = nodes[right], nodes[left]
            left += 1
            right -= 1
    for index in range(len(nodes) - 1):
        nodes[index].next = nodes[index + 1]
    nodes[-1].next = None
    return nodes[0]


def build_linked_list(values):
    dummy = ListNode()
    tail = dummy
    for value in values:
        tail.next = ListNode(value)
        tail = tail.next
    return dummy.next


def linked_list_to_list(head):
    values = []
    current = head
    while current:
        values.append(current.val)
        current = current.next
    return values


def run_tests():
    test_cases = [
        ([1, 2, 3, 4, 5], 2, [2, 1, 4, 3, 5]),
        ([1, 2, 3, 4, 5], 3, [3, 2, 1, 4, 5]),
        ([1], 1, [1]),
        ([1, 2], 1, [1, 2]),
        ([1, 2], 2, [2, 1]),
        ([1, 2, 3], 3, [3, 2, 1]),
        ([1, 2, 3, 4], 1, [1, 2, 3, 4]),
        ([1, 2, 3, 4, 5, 6], 2, [2, 1, 4, 3, 6, 5]),
        ([1, 2, 3, 4, 5, 6], 3, [3, 2, 1, 6, 5, 4]),
        ([1, 2, 3, 4, 5, 6], 6, [6, 5, 4, 3, 2, 1]),
        ([1, 2, 3, 4, 5, 6, 7], 3, [3, 2, 1, 6, 5, 4, 7]),
        ([1, 2, 3, 4, 5, 6, 7], 4, [4, 3, 2, 1, 5, 6, 7]),
        ([1, 2, 3, 4, 5, 6, 7, 8], 3, [3, 2, 1, 6, 5, 4, 7, 8]),
        ([0, 1000], 2, [1000, 0]),
        ([5, 5, 5, 5, 5], 2, [5, 5, 5, 5, 5]),
    ]

    passed_count = 0
    for values, k, expected in test_cases:
        head = build_linked_list(values)
        actual = linked_list_to_list(reverse_k_group(head, k))
        passed = actual == expected
        passed_count += passed
        print(f"Input:    head = {values}, k = {k}")
        print(f"Expected: {expected}")
        print(f"Actual:   {actual}")
        print(f"Result:   {'PASS' if passed else 'FAIL'}")
        print()

    print(f"Passed {passed_count} of {len(test_cases)} tests")


if __name__ == "__main__":
    run_tests()
