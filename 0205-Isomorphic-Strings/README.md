# 0205. Isomorphic Strings (Easy LeetCode Challenge)

## Easy Challenge

* Given two strings `s` and `t`, determine whether they are **isomorphic**.

* Two strings are isomorphic if the characters in `s` can be replaced to get `t`, while preserving the order and character repetition patterns.

* Each character must map consistently to exactly one character, and no two different characters may map to the same character. A character may also map to itself.

### Example 1:

```text
Input: s = "egg", t = "add"

Output: true

Explanation:

The strings can be made identical by:

Mapping 'e' to 'a'.
Mapping 'g' to 'd'.
```

### Example 2:

```text
Input: s = "f11", t = "b23"

Output: false

Explanation:

The strings cannot be made identical because
the character '1' needs to be mapped to both '2' and '3'.
```

### Example 3:

```text
Input: s = "paper", t = "title"

Output: true

Explanation:

The strings can be made identical by:

Mapping 'p' to 't'.
Mapping 'a' to 'i'.
Mapping 'e' to 'l'.
Mapping 'r' to 'e'.
```

### Constraints:

* `1 <= s.length <= 5 * 10^4`
* `t.length == s.length`
* `s` and `t` consist of any valid ASCII character.