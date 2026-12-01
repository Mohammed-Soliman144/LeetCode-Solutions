// Brute Force Solution O(N ** 2):T and O(1): S (Nested Loops)
function twoSumNaive(nums, target) {
    for(let i = 0; i < nums.length; i++)
        for(let j = i + 1; j < nums.length; j++)
            if(nums[i] + nums[j] === target)
                return [i, j]
}

// Suboptimal Solution O(N Log N): T and O(N): S (Sorting) 
function twoSumSuboptimal(nums, target) {
    // Create new array of indices of original (nums)
    // nums => [4, 2, 3] so indices => [0, 1, 2]
    const indices = nums.map((_, idx) => idx)

    // sorting indices respectively to original (nums)
    // indices [0, 1, 2]  after sorting => indices [2, 0, 1]
    // nums    [4, 2, 3]                => nums    [4, 2, 3]
    indices.sort((a, b) => nums[a] - nums[b])

    let left = 0
    let right = nums.length - 1

    while(left < right) {
        const sum = nums[indices[left]] + nums[indices[right]]

        if(sum === target)
            return [indices[left], indices[right]]

        if(sum > target)
            right--
        else 
            left++
    }
}


// Optimal Solution O(N):T and O(N):S (using hashTable - key-value pairs)
function twoSumOptimal(nums, target) {
    // hash - key is value and value is index
    // nums = [4, 2, 3] so hash {4: 0, 2: 1, 3: 2}
    const hash = {}

    for(let i = 0; i < nums.length; i++) {
        // remainder value that's points to index in hash
        const key = target - nums[i]

        if(hash[key] !== undefined && hash[key] !== i)
            return [i, hash[key]]

        hash[nums[i]] = i
    }
}