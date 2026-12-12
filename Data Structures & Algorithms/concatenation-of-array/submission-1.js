class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const n = nums.length;
        const newNums = Array(2 * n).fill(0);

        for (let i = 0; i < n; i++) {
            newNums[i] = nums[i];
            newNums[i + n] = nums[i];
        }

        return newNums;
    }
}


// [1, 4, 1, 2]

// [2n length] -> [1, 4, 1, 2]
// i = 0, n = 4 -> value: 1
// i = 1, n = 5 -> value: 4