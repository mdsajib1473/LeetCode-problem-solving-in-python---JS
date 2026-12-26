def remove_duplicates(nums):
    unique_values = []
    for value in nums:
        if not unique_values or value != unique_values[-1]:
            unique_values.append(value)
    for index in range(len(unique_values)):
        nums[index] = unique_values[index]
    return len(unique_values)


def run_tests():
    test_cases = [
        ([1, 1, 2], 2, [1, 2]),
        ([0, 0, 1, 1, 1, 2, 2, 3, 3, 4], 5, [0, 1, 2, 3, 4]),
        ([1], 1, [1]),
        ([1, 2, 3], 3, [1, 2, 3]),
        ([1, 1, 1, 1], 1, [1]),
        ([1, 1], 1, [1]),
        ([1, 2], 2, [1, 2]),
        ([-100, -100, 0, 0, 100, 100], 3, [-100, 0, 100]),
        ([-3, -3, -2, -1, -1, 0, 0, 0, 2], 5, [-3, -2, -1, 0, 2]),
        ([5, 5, 5, 6, 7, 7, 8, 8, 8, 8], 4, [5, 6, 7, 8]),
        ([-1, -1, -1, -1, -1], 1, [-1]),
        ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
        ([0, 0, 0, 1, 2, 2, 3, 3, 3, 3, 4, 5, 5], 6, [0, 1, 2, 3, 4, 5]),
    ]

    passed_count = 0
    for nums, expected_k, expected_elements in test_cases:
        nums_copy = list(nums)
        actual_k = remove_duplicates(nums_copy)
        actual_elements = nums_copy[:actual_k]
        passed = actual_k == expected_k and actual_elements == expected_elements
        passed_count += passed
        print(f"Input:             nums = {nums}")
        print(f"Expected k:        {expected_k}")
        print(f"Expected elements: {expected_elements}")
        print(f"Actual k:          {actual_k}")
        print(f"Actual elements:   {actual_elements}")
        print(f"Result:            {'PASS' if passed else 'FAIL'}")
        print()

    print(f"Passed {passed_count} of {len(test_cases)} tests")


if __name__ == "__main__":
    run_tests()
