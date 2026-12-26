class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_previous = dummy
    while True:
        kth = group_previous
        for _ in range(k):
            kth = kth.next
            if not kth:
                break
        if not kth:
            break
        group_next = kth.next
        previous = group_next
        current = group_previous.next
        while current is not group_next:
            next_node = current.next
            current.next = previous
            previous = current
            current = next_node
        group_tail = group_previous.next
        group_previous.next = kth
        group_previous = group_tail
    return dummy.next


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
