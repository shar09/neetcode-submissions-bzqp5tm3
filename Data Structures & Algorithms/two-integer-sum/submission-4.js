class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            const a = target - num;

            if (map.has(a)) {
                return [map.get(a), i]
            }

            map.set(num, i);
        }
    }
}

// create a hashmap
    // loop through nums:
        // a = target - num
        // if map.has(a) return i and map.get(a)
        // map.set(num, i)


// num + a = target -> target - num = a        