// Brute Force Solution O(N ** 2):T and O(N): S (using Nested Loops)
function numUniqueEmailsNaive(emails) {
    // Edge Case
    if(emails.length <= 1)
        return emails.length

    // tracker
    let count = 0

    // Nested loops
    for(let i = 0; i < emails.length; i++) {
        let isUnique = true
        const currEmail = sanitizeEmail(emails[i])
        for(let j = i + 1; j < emails.length; j++) {
            const nextEmail = sanitizeEmail(emails[j])
            if(currEmail === nextEmail){
                isUnique = false
                break;
            }
        }
        if(isUnique)
            count++
    }

    return count
}


// Optimal Solution O(N):T and O(N):S (using hashSet)
function numUniqueEmailsOptimal(emails) {
    // Edge Case
    if(emails.length <= 1)
        return emails.length

    // hashSet
    const unique = new Set()

    for(const email of emails){
        const sanitizedEmail = sanitizeEmail(email)
        unique.add(sanitizedEmail)
    }

    // return size property of hashSet
    return unique.size
}



/** helper function
 * split email into local and domain as strings
 * eliminate all character after sign "+" in local
 * @param {string} email 
 * @returns string - email after normalized local and concatenating with domain
 */
function sanitizeEmail(email) {
    const [local, domain] = email.split("@")
    const normalizedEmail = local.split("+")[0].replaceAll(".", "")
    return normalizedEmail + "@" + domain
}