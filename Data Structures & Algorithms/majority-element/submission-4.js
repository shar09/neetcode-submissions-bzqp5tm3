class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let count = 0, majorityNumber = null;

        for (const num of nums) {
            
            if (count === 0) {
                majorityNumber = num;
                count = 1;
            } else if (num === majorityNumber) {
                count += 1;
            } else {
                count -= 1;
            }
        }

        return majorityNumber;
    }
}

// 2 different nums cancel out each other, majority always element survives

// count = 0
// majorityElement = null | number

