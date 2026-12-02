# 0383. Ransom Note (Easy LeetCode Challenge)

## Easy Challenge

* Given two strings, `ransomNote` and `magazine`, return `true` if `ransomNote` can be constructed using the letters from `magazine`, and `false` otherwise.

* Each letter in `magazine` can only be used **once** in `ransomNote`.

### Example 1:

```text
Input: ransomNote = "a", magazine = "b"

Output: false

Explanation:

The magazine does not contain the character "a".
```

### Example 2:

```text
Input: ransomNote = "aa", magazine = "ab"

Output: false

Explanation:

The magazine contains only one occurrence of "a",
but the ransom note requires two occurrences.
```

### Example 3:

```text
Input: ransomNote = "aa", magazine = "aab"

Output: true

Explanation:

The magazine contains two occurrences of "a",
which are sufficient to construct the ransom note.
```

### Constraints:

* `1 <= ransomNote.length, magazine.length <= 10^5`
* `ransomNote` and `magazine` consist of lowercase English letters.