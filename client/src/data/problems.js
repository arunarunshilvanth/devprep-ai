const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.",
    examples: "Input: nums = [2,7,11,15], target = 9 → Output: [0,1]",
    starterCode: `function twoSum(nums, target) {\n  // Write your solution here\n}`
  },
  {
    id: 2,
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: "Input: s = '()[]{}' → Output: true",
    starterCode: `function isValid(s) {\n  // Write your solution here\n}`
  },
  {
    id: 3,
    title: "Reverse Linked List",
    difficulty: "Medium",
    category: "Linked List",
    description: "Given the head of a singly linked list, reverse the list and return the reversed list.",
    examples: "Input: head = [1,2,3,4,5] → Output: [5,4,3,2,1]",
    starterCode: `function reverseList(head) {\n  // Write your solution here\n}`
  },
  {
    id: 4,
    title: "Maximum Subarray",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: "Given an integer array nums, find the subarray with the largest sum and return its sum.",
    examples: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4] → Output: 6",
    starterCode: `function maxSubArray(nums) {\n  // Write your solution here\n}`
  },
  {
    id: 5,
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    description: "Given a sorted array of integers, return the index of the target value. Return -1 if not found.",
    examples: "Input: nums = [-1,0,3,5,9,12], target = 9 → Output: 4",
    starterCode: `function search(nums, target) {\n  // Write your solution here\n}`
  }
];

export default problems;