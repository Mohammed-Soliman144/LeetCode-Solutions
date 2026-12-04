# 0049. Group Anagrams (Medium LeetCode Challenge)

## Medium Challenge

* Given an array of strings `strs`, group the anagrams together. The answer can be returned in any order.

* Two strings are anagrams if they contain exactly the same characters with the same frequency, regardless of their character order.

* Each group must contain all strings that are anagrams of one another. Strings without matching anagrams should form individual groups.

### Example 1:

```text
Input: strs = ["eat","tea","tan","ate","nat","bat"]

Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Explanation:

The strings "eat", "tea", and "ate" are anagrams because they contain the same characters with identical frequencies.

The strings "tan" and "nat" are anagrams for the same reason.

The string "bat" has no matching anagram, so it forms its own group.
```

### Example 2:

```text
Input: strs = [""]

Output: [[""]]

Explanation:

The input contains only one empty string, so it forms its own group.
```

### Example 3:

```text
Input: strs = ["a"]

Output: [["a"]]

Explanation:

The input contains only one string, so it forms its own group.
```

### Constraints:

* `1 <= strs.length <= 10^4`
* `0 <= strs[i].length <= 100`
* `strs[i]` consists of lowercase English letters.