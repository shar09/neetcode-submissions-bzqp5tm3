class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    pivotHelper(nums, low, high) {
        const pivot = nums[low];
        let swapIndex = low;

        let i = low + 1;

        while (i <= high) {
            const num = nums[i];
            
            if (num <= pivot) {
                swapIndex++;
                [nums[i], nums[swapIndex]] = [nums[swapIndex], nums[i]];
            }

            i++;
        }

        [nums[low], nums[swapIndex]] = [nums[swapIndex], nums[low]];
        return swapIndex;
    }

    quickSort(nums, low, high) {
        if (low >= high) return nums;

        const pivotIndex = this.pivotHelper(nums, low, high);

        this.quickSort(nums, low, pivotIndex - 1);
        this.quickSort(nums, pivotIndex + 1, high);

        return nums;
    }

    sortArray(nums) {
        return this.quickSort(nums, 0, nums.length - 1);
    }
}

// quick sort:

// choose pivot: first index is pivot

// all numbers to left of pivot are less than or equal to pivot
// all number to right of pivot are greater than pivot

// swap index starts at pivot
    // if number > pivot
        // swap index stays
    // if number <= pivot
        // increment swap index
        // swap i <-> swap index. i.e. greater element moves to right

// swap index always remains at pivot or the last smaller number if any

// [5, 10, 2, 1, 3]
    // [3, 2, 1] 5 [10]
        // [2, 1] 3 []
            // [1] 2 []
                // 1, 2, 3, 5, 



