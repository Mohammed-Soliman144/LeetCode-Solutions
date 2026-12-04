/* 
    **** Anagram ****
    -- Anagram is reframing a word with same frequency of characters and same character with different ordering
        eat = ate = tea => valid anagram (each char repeated once + same characters (a,b,c) )
*/

// Suboptimal Solution O(N ** 2 Log N): T and O(N): S (using sorting and hashTable)
// Since Iteration on each word in strs will be O(N) and sort (N Log N)
// Since sorting each word in each iteration O(N ** 2 Log N):T
function groupAnagramsSuboptimal(strs) {
    // Edge Case (length 1 or 0)
    if(strs.length < 2)
        return [strs]

    // Sorting
    const sortedStrs = strs.map(word => word.split('').sort().join(''))

    // hashing
    const hash = {}

    for(let i = 0; i < strs.length; i++) {
        if(hash[sortedStrs[i]] === undefined)
            hash[sortedStrs[i]] = [strs[i]]
        else
            hash[sortedStrs[i]].push(strs[i])
    }

    // values of hash
    return Object.values(hash)
}

// Optimal Solution O(N * K):T and O(N):S (using frequency counter and hashTable)
// since K Maximum length of each word (only 26 eng letters)
function groupAnagramsOptimal(strs) {
    // Edge Case
    if(strs.length < 2)
        return [strs]

    // hash
    const hash = {}

    for(const str of strs) {
        const frequency = new Array(26).fill(0)
        for(const char of str) {
            // a - z => 97 - 122 (ASSCI Chars)
            const index = char.charCodeAt(0) - 97
            // flip index from 0 to 1
            frequency[index]++
        }
        const key = frequency.join('#')
        if(hash[key] === undefined)
            hash[key] = [str]
        else
            hash[key].push(str)
    }

    return Object.values(hash)
}