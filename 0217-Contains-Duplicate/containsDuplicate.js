// Naive or Brute Force Solution O(N ** 2):T and O(1):S (using nested loops)
function containsDuplicateNaive(nums) {
    for(let i = 0; i < nums.length; i++)
        for(let j = i + 1; j < nums.length; j++) {
            if(nums[j] === nums[i])
                return true
        }
    
    return false
}

// Suboptimal Solution O(N Log N):T and O(N): S (using sort built-in method)
function containsDuplicateSuboptimal(nums) {
    const sorted = [...nums].sort((a, b) => a - b)

    for(let i = 0; i < sorted.length - 1; i++)
        if(sorted[i] === sorted[i + 1])
            return true
    return false;
}

// Suboptimal Solution O(N): T and O(N): S (using Hash Table or object)
function containsDuplicateSuboptimal(nums) {
    const seen = {}

    for(const num of nums) {
        if(seen[num])
            return true
        seen[num] = true
    }
    return false
}


// Optimal Solution O(N): T and O(N): S (using Hash Set)
function containsDuplicateOptimal(nums) {
    const seen = new Set()

    for(const num of nums) {
        if(seen.has(num))
            return true
        seen.add(num)
    }
    return false
}