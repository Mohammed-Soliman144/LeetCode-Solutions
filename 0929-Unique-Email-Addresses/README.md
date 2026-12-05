# 0929. Unique Email Addresses (Easy LeetCode Challenge)

## Easy Challenge

- Given an array of strings `emails`, return the number of **unique email addresses** that actually receive emails.
- Every valid email consists of a local name and a domain name, separated by the `@` character.
- Periods (`.`) in the local name are ignored, meaning that emails with or without periods in the local name are considered equivalent.
- A plus sign (`+`) in the local name causes everything after the first plus sign to be ignored.
- These rules apply only to the local name, not the domain name. Both rules can be applied together.
- Two email addresses are considered identical if their normalized local names and domain names are the same.

### Example 1:

```text
Input: emails = ["test.email+alex@leetcode.com","test.e.mail+bob.cathy@leetcode.com","testemail+david@lee.tcode.com"]

Output: 2

Explanation:

The first two email addresses are normalized to:

"testemail@leetcode.com"

The third email address is normalized to:

"testemail@lee.tcode.com"

Since the first two addresses are identical after normalization, only two unique email addresses actually receive emails.
```

### Example 2:

```text
Input: emails = ["a@leetcode.com","b@leetcode.com","c@leetcode.com"]

Output: 3

Explanation:

All three email addresses have different local names, so they represent three unique email addresses.
```

### Constraints:

- `1 <= emails.length <= 100`
- `1 <= emails[i].length <= 100`
- `emails[i]` consists of lowercase English letters, `+`, `.`, and `@`.
- Each `emails[i]` contains exactly one `@` character.
- All local and domain names are non-empty.
- Local names do not start with a `+` character.
- Domain names end with the `.com` suffix.
- Domain names must contain at least one character before the `.com` suffix.