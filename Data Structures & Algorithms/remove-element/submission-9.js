class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let i = 0, j = 0;

        while (j < nums.length) {
            const num = nums[j];
            
            if (num === val) {
                j++;
            } else {
                nums[i] = num;
                i++;
                j++;
            }
        }

        return i;
    }
}

// i -> write index
// j -> scans

// if num === val
    // only increment j

// else
    // write j value to i index
    // increment i and j
