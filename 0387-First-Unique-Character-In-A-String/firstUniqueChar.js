// Brute Force Solution O(N ** 2): T and O(1):S (using Nested Loops)
function firstUniqueChar(s) {
    for(let i = 0; i < s.length; i++) {
        let counter = 0
        for(let j = 0; j < s.length; j++) {
            if(s[i] === s[j])
                counter++
        }
        if(counter === 1)
            return i
    }
    return -1
}


// Suboptimal Solution O(N Log N):T and O(N):S (using sort built-in method)
function firstUniqueChar(s) {
    // keep track indices of original string
    const indices = Array.from({length: s.length}, (_, idx) => idx)

    // sorting indices based on original string
    // string1.localeCompare(string2) => -1 so string1 previous string2
    // string1.localeCompare(string2) =>  1 so string1 next to string2
    // string1.localeCompare(string2) =>  0 so string1 equals to string2
    indices.sort((a, b) => s[a].localeCompare(s[b]))

    // to retrieve first unique char as index in a string
    let minIndex = Infinity

    for(let i = 0; i < s.length; i++) {
        const currChar = s[indices[i]]
        const prevChar = i > 0? s[indices[i - 1]] : null
        const nextChar = i < s.length -1? s[indices[i + 1]] : null

        // is unique char but may be not first one char in s
        if(currChar !== prevChar && currChar !== nextChar)
            minIndex = Math.min(minIndex, indices[i])
    }
    // if minIndex is Infinity so all chars in string is duplicated
    return minIndex === Infinity? -1 : minIndex
}

// Optimal Solution O(N): T and O(1): S (which the maximum number of keys will be constant regardless the change in input size)
function firstUniqueCharOptimal(s) {
    const frequency = {}

    for(const char of s)
        frequency[char] = (frequency[char] || 0) + 1

    for(let i = 0; i < s.length; i++) {
        const curChar = s[i]
        if(frequency[curChar] === 1)
            return i
    }
    return -1 
}