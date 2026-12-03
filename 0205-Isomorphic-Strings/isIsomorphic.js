/* 
    **** Isomorphic Strings ****
    -- Iso means Equal and Morphic means structure or form
    -- Two strings are Isomorphic Strings when they have the same structure of characters (is as Bijection Pattern - hashmaps)
*/

// Brute Force Solution O(N ** 2):T and O(1): S (using Nested Loops)
function isIsomorphicNaive(s, t){
    // Edge Case
    if(s.length !== t.length)
        return false

    for(let i = 0; i < s.length; i++)
        for(let j = i + 1; j < s.length; j++)
            if( (s[i] === s[j]) !== (t[i] === t[j]) )
                return false
    return true
}


// Optimal Solution O(N):T and O(N):S (using hashmaps)
function isIsomorphicOptimal(s, t) {
    // Edge Case
    if(s.length !== t.length)
        return false

    const mapS = new Map()
    const mapT = new Map()

    for(let i = 0; i < s.length; i++) {
        const curCharS = s[i]
        const curCharT = t[i]
        const hasConflictS = mapS.has(curCharS) && mapS.get(curCharS) !== curCharT
        const hasConflictT = mapT.has(curCharT) && mapT.get(curCharT) !== curCharS

        if(hasConflictS || hasConflictT)
            return false

        mapS.set(curCharS, curCharT)
        mapT.set(curCharT, curCharS)
    }

    return true
}