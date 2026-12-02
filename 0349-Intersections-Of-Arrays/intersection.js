// Brute Force Solution O(N**2): T and O(N): S (using nested loops)
function intersectionNaive(nums1, nums2) {
    // Edge Case
    if(!nums1.length || !nums2.length) return []

    const intersect = []

    for(let i = 0; i < nums1.length; i++) 
        for(let j = 0; j < nums2.length; j++) {
            if(nums1[i] === nums2[j] && !intersect.includes(nums1[i]))
                intersect.push(nums1[i])
        }

    return intersect
}


// Suboptimal Solution O(N Log N):T and O(N):S (using sort built-in method)
function intersectionSuboptimal(nums1, nums2) {
    // Edge Case
    if(!nums1.length || !nums2.length)
        return []

    const intersect = []

    // Sorting
    nums1.sort((a, b) => a - b)
    nums2.sort((a, b) => a - b)

    let i = 0
    let j = 0

    // exit from loop as short as length of each one nums1 or nums2 
    while(i < nums1.length && j < nums2.length) {
        // must move both pointers (i, j) based on smaller values in both arrays
        if(nums1[i] < nums2[j])
            i++
        else if(nums1[i] > nums2[j])
            j++
        else {
            // check if value is unique
            if(intersect[intersect.length - 1] !== nums1[i])
                intersect.push(nums1[i])
            i++
            j++
        }
    }

    return intersect
}


// Optimal Solution O(N):T and O(N): S (using hashSet)
function intersectionOptimal(nums1, nums2) {
    // Edge Case
    if(!nums1.length || !nums2.length)
        return []

    // Set(takes any iterable as array)
    const hashSet1 = new Set(nums1)
    const hashSet2 = new Set(nums2)

    for(const num of hashSet1)
        if(!hashSet2.has(num))
            hashSet1.delete(num)

    // Spread Operator ES6
    return [...hashSet1]
}