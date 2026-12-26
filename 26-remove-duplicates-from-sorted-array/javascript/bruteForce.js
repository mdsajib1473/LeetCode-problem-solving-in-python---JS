function removeDuplicates(nums) {
  const uniqueValues = [];
  for (const value of nums) {
    if (uniqueValues.length === 0 || value !== uniqueValues[uniqueValues.length - 1]) {
      uniqueValues.push(value);
    }
  }
  for (let index = 0; index < uniqueValues.length; index++) {
    nums[index] = uniqueValues[index];
  }
  return uniqueValues.length;
}

function runTests() {
  const testCases = [
    [[1, 1, 2], 2, [1, 2]],
    [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4], 5, [0, 1, 2, 3, 4]],
    [[1], 1, [1]],
    [[1, 2, 3], 3, [1, 2, 3]],
    [[1, 1, 1, 1], 1, [1]],
    [[1, 1], 1, [1]],
    [[1, 2], 2, [1, 2]],
    [[-100, -100, 0, 0, 100, 100], 3, [-100, 0, 100]],
    [[-3, -3, -2, -1, -1, 0, 0, 0, 2], 5, [-3, -2, -1, 0, 2]],
    [[5, 5, 5, 6, 7, 7, 8, 8, 8, 8], 4, [5, 6, 7, 8]],
    [[-1, -1, -1, -1, -1], 1, [-1]],
    [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
    [[0, 0, 0, 1, 2, 2, 3, 3, 3, 3, 4, 5, 5], 6, [0, 1, 2, 3, 4, 5]],
  ];

  let passedCount = 0;
  for (const [nums, expectedK, expectedElements] of testCases) {
    const numsCopy = [...nums];
    const actualK = removeDuplicates(numsCopy);
    const actualElements = numsCopy.slice(0, actualK);
    const passed =
      actualK === expectedK && JSON.stringify(actualElements) === JSON.stringify(expectedElements);
    if (passed) passedCount++;
    console.log(`Input:             nums = ${JSON.stringify(nums)}`);
    console.log(`Expected k:        ${expectedK}`);
    console.log(`Expected elements: ${JSON.stringify(expectedElements)}`);
    console.log(`Actual k:          ${actualK}`);
    console.log(`Actual elements:   ${JSON.stringify(actualElements)}`);
    console.log(`Result:            ${passed ? "PASS" : "FAIL"}`);
    console.log();
  }

  console.log(`Passed ${passedCount} of ${testCases.length} tests`);
}

runTests();
