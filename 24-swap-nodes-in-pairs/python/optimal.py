class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def swap_pairs(head):
    dummy = ListNode(0, head)
    previous = dummy
    while previous.next and previous.next.next:
        first = previous.next
        second = previous.next.next
        first.next = second.next
        second.next = first
        previous.next = second
        previous = first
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
        ([1, 2, 3, 4], [2, 1, 4, 3]),
        ([], []),
        ([1], [1]),
        ([1, 2], [2, 1]),
        ([1, 2, 3], [2, 1, 3]),
        ([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]),
        ([1, 2, 3, 4, 5, 6], [2, 1, 4, 3, 6, 5]),
        ([5, 5, 5, 5], [5, 5, 5, 5]),
        ([0, 100], [100, 0]),
        ([10, 20, 30], [20, 10, 30]),
        ([1, 2, 3, 4, 5, 6, 7], [2, 1, 4, 3, 6, 5, 7]),
        ([7, 8, 9, 10, 11, 12, 13, 14], [8, 7, 10, 9, 12, 11, 14, 13]),
    ]

    passed_count = 0
    for values, expected in test_cases:
        head = build_linked_list(values)
        actual = linked_list_to_list(swap_pairs(head))
        passed = actual == expected
        passed_count += passed
        print(f"Input:    head = {values}")
        print(f"Expected: {expected}")
        print(f"Actual:   {actual}")
        print(f"Result:   {'PASS' if passed else 'FAIL'}")
        print()

    print(f"Passed {passed_count} of {len(test_cases)} tests")


if __name__ == "__main__":
    run_tests()
