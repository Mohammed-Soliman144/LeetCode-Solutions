# 0290. Word Pattern (Easy LeetCode Challenge)

## Easy Challenge

* Given a pattern and a string `s`, return `true` if `s` follows the same pattern, and `false` otherwise.

* A valid match requires a **bijection (one-to-one correspondence)** between each character in `pattern` and each non-empty word in `s`.
* Each character must map to exactly one unique word, and each word must map back to exactly one character.

### Example 1:

```text
Input: pattern = "abba", s = "dog cat cat dog"

Output: true

Explanation:

'a' maps to "dog".
'b' maps to "cat".

Each character consistently maps to the same word, and vice versa.
```

### Example 2:

```text
Input: pattern = "abba", s = "dog cat cat fish"

Output: false

Explanation:

The character 'a' maps to both "dog" and "fish", violating the bijection.
```

### Example 3:

```text
Input: pattern = "aaaa", s = "dog cat cat dog"

Output: false

Explanation:

The same character 'a' maps to two different words: "dog" and "cat".
```

### Constraints:

* `1 <= pattern.length <= 300`
* `pattern` contains only lowercase English letters.
* `1 <= s.length <= 3000`
* `s` contains only lowercase English letters and spaces `' '`.
* `s` does not contain any leading or trailing spaces.
* All the words in `s` are separated by a single space.