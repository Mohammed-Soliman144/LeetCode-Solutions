/* 
            **** Bijection Definition **** 
    -- is one-to-one relationship which means can describe this relationship from any direction.
    -- if reflect that's on key-value pairs data structure so key points to value and value points to key (one-to-one)
    -- Examples:
        pattern = "abab"
        word = "cat dog cat dog"
        so 
            'a' => "cat" (points to =>)
            'b' => "dog" (points to =>)
            'a' => "cat" (points to =>)
            'b' => "dog" (points to =>)
        => so it's valid bijection or each character in pattern points to word in the whole string and vice verse (so each word in the whole string points to character in the pattern)

        so 
            pattern = "abab"
            word = "cat dog cat fish"

        so  invalid Bijection
*/

// Brute Force Solution O(N ** 2): T and O(N): S (using nested loops)
function isValidNaive(pattern, s) {
    // Edge Case
    const words = s.split(" ")

    if(pattern.length !== words.length)
        return false

    for(let i = 0; i < pattern.length; i++) {
        for(let j = i + 1; j < pattern.length; j++) {
            // i = 0 => 'a' and j = 1 => 'b' => false
            const isCharsEquals = pattern[i] === pattern[j]
            // i = 0 => 'dog' and j = 1 => 'cat'  false 
            const isWordsEquals = words[i] === words[j]
            // if false !== false => valid bijection
            // which a => dog and b => cat escape return
            if(isCharsEquals !== isWordsEquals)
                return false
        }
    }

    return true
} 


// Optimal Solution O(N):T and O(N):S (using hashmaps)
function isValidOptimal(pattern, s) {
    // Edge Case
    const words = s.split(" ")

    if(pattern.length !== words.length)
        return false

    // keep track each char points to word (key => value)
    const charMap = new Map()
    // keep track each word points to char (value => key)
    const wordMap = new Map()

    for(let i = 0; i < pattern.length; i++) {
        const curChar = pattern[i]
        const curWord = words[i]
        const isCharMapNotSatisfy = charMap.has(curChar) && charMap.get(curChar) !== curWord
        const isWordMapNotSatisfy = wordMap.has(curWord) && wordMap.get(curWord) !== curChar

        // if any one is not satisfied so invalid
        if(isCharMapNotSatisfy || isWordMapNotSatisfy)
            return false

        charMap.set(curChar, curWord)
        wordMap.set(curWord, curChar)
    }

    return true
}
