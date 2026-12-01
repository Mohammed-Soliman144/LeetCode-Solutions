/*
    Anagram => is a word has same character and same frequency counter of each character in another word regardless rearranging order of each character
    so
        listen  and silent  => valid anagram
        ate     and  eat    => valid anagram
        car     and  rat    => invalid anagram
*/

// Brute Force Solution O(N ** 2): T and O(N): S (using nested loops with array)
function isAnagramNaive(s, t) {
    // Edge Case
    if(s.length !== t.length) return false

    // create array that's track if each character is visited or checked before
    const visited = Array.from({length: s.length}, (ele) => ele = false)

    // nested loops
    for(let i = 0; i < s.length; i++) {
        let found = false

        for(let j = 0; j < t.length; j++) 
            if(s[i] === t[j] && !visited[j]){
                visited[j] = true
                found = true
                break;
            }

        if(!found)
            return false
    }

    return true
}


// Suboptimal Solution O(N Log N): T and O(N): S (using sorting)
function isAnagramSuboptimal(s, t) {
    // Edge Case
    if(s.length !== t.length)
        return false

    // convert string to array then sorting then turn into string again
    const str1 = [...s.split('')].sort().join('')
    const str2 = [...t.split('')].sort().join('')

    return str1 === str2
}


// Optimal Solution O(N):T and O(N):S (using hashTable - key-value pairs)
function isAnagramOptimal(s, t) {
    // Edge Case
    if(s.length !== t.length) 
        return false
    // hash keep track frequency counter of each character
    const frequency = {}

    for(const char of s)
        //                (undefined || 0) + 1
        frequency[char] = (frequency[char] || 0) + 1

    for(const char of t) {
        if(!frequency[char])
            return false
        frequency[char]--
    }

    return true
}