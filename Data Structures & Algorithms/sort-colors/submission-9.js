class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let i = 0, j = nums.length - 1, k = 0;

        while (i <= j) {
            if (nums[i] === 0) {
                [nums[i], nums[k]] = [nums[k], nums[i]];
                i++;
                k++;
            } else if (nums[i] === 2) {
                [nums[i], nums[j]] = [nums[j], nums[i]];
                j--;
            } else {
                i++;
            }
        }

        return nums;
    }
}

// pseudo code:
    // [1, 0, 1, 2]

// 2 pass:
// 1st pass: 0 ... k - 1 indexes -> 0 values
    // k is write index
    // if nums[i] === 0 swap with k index
        // increment k
    // increment i
// 2nd pass: k ... l - 1 indexes -> 1 values
    // start i from k
    // if nums[i] === 1 swap with k index
        // increment k
    // increment i

// 1 pass:
    // start i at 0 and j at len - 1
    // while i <= j
        // k is write index
            // if nums[i] === 0
                // swap with k
                // increment k
                // increment i
            // if nums[i] === 2
                // swap with j
                // decrement j
            // else
                // increment i

// [2, 0, 1, 2]
// [1, 0, 2, 2] 
//  i  j
// [0, 1, 2, 2]
//     ij