import heapq


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_k_lists(lists):
    heap = []
    for list_index, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.val, list_index, head))
    dummy = ListNode()
    tail = dummy
    while heap:
        _, list_index, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, list_index, node.next))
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
        ([[1, 4, 5], [1, 3, 4], [2, 6]], [1, 1, 2, 3, 4, 4, 5, 6]),
        ([], []),
        ([[]], []),
        ([[], []], []),
        ([[1]], [1]),
        ([[], [1]], [1]),
        ([[2], [1]], [1, 2]),
        ([[1, 2, 3], [4, 5, 6]], [1, 2, 3, 4, 5, 6]),
        ([[4, 5, 6], [1, 2, 3]], [1, 2, 3, 4, 5, 6]),
        ([[-10, -5, 0], [-7, -3], [5, 10]], [-10, -7, -5, -3, 0, 5, 10]),
        ([[1, 1, 1], [1, 1], [1]], [1, 1, 1, 1, 1, 1]),
        ([[-10000], [10000], [0]], [-10000, 0, 10000]),
        ([[1, 3, 5, 7], [2, 4, 6, 8], [0, 9, 10, 11]], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
        ([[5], [], [3], [], [1]], [1, 3, 5]),
    ]

    passed_count = 0
    for list_values, expected in test_cases:
        lists = [build_linked_list(values) for values in list_values]
        actual = linked_list_to_list(merge_k_lists(lists))
        passed = actual == expected
        passed_count += passed
        print(f"Input:    lists = {list_values}")
        print(f"Expected: {expected}")
        print(f"Actual:   {actual}")
        print(f"Result:   {'PASS' if passed else 'FAIL'}")
        print()

    print(f"Passed {passed_count} of {len(test_cases)} tests")


if __name__ == "__main__":
    run_tests()
