// Brute Force Solution O(N ** 2):T and O(N): S (using Nested Loops) 
function canConstructNaive(ransomNote, magazine) {
    // Edge Case
    if(magazine.length < ransomNote.length) 
        return false

    // Track characters of magazine that's I checked before
    const visited = new Array(magazine.length).fill(false)

    for(let i = 0; i < ransomNote.length; i++) {
        let found = false
        const ransomChar = ransomNote[i]
        for(let j = 0; j < magazine.length; j++) {
            const magazineChar = magazine[j]
            if(ransomChar === magazineChar && !visited[j]) {
                visited[j] = true
                found = true
                break
            }
        }
        if(!found)
            return false
    }
    return true
}


// Suboptimal Solution O(N ** 2): T and O(N): S (using built-in array methods indexOf and splice)
function canConstructSuboptimal(ransomNote, magazine) {
    // Edge Case
    if(magazine.length < ransomNote.length)
        return false

    // create array to track all chars of magazine
    const magazineChars = magazine.split('')

    for(const char of ransomNote) {
        // retrieve index of currentChar of ransomNote
        const index = magazineChars.indexOf(char)
        // if char not exist
        if(index === -1)
            return false
        // remove char if exist from magazine
        magazineChars.splice(index, 1)
    }
    return true
}


// Optimal Solution O(N): T and O(1): S (using hashTable as frequency counter)
// technically space will be constant which the maximum size of object (frequency) will be constant regardless input size
// Only English Characters are 26 chars from a to z
function canConstructOptimal(ransomNote, magazine) {
    // Edge Case
    if(magazine.length < ransomNote.length)
        return false

    const frequency = {}

    for(const char of magazine)
        frequency[char] = (frequency[char] || 0) + 1

    for(const char of ransomNote) {
        if(!frequency[char])
            return false
        frequency[char]--
    }

    return true
}