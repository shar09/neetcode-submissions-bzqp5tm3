class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        const map = new Map();
        
        map.set(0, 1);

        let output = 0;
        let prefixSum = 0

        for (const num of nums) {
            prefixSum += num;

            const compliment = prefixSum - k;

            if (map.has(compliment)) {
                output += map.get(compliment);
            }

            map.set(prefixSum, (map.get(prefixSum) ?? 0) + 1);
        }

        return output;
    }
}

// brute force:
    // start i and j at 0
        // expand j
            // expand i until j
                // calculate sum

// o (n):
    // prefix sum can be used to find the sum of a contiguous sub array

    // p(j) - p(i - 1) = sum (i, j)

    // a hashmap can be used to store the frequency of prefix sums so far

    // if hashmap has a prefix X = prefix(j) - k
        // add the frequency of X to output
    
