class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    merge(arr1, arr2) {
        let i = 0, j = 0;
        const mergedArr = [];

        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] <= arr2[j]) {
                mergedArr.push(arr1[i]);
                i++;
            } else {
                mergedArr.push(arr2[j]);
                j++;
            }
        }

        while (i < arr1.length) {
            mergedArr.push(arr1[i]);
            i++;
        }

        while (j < arr2.length) {
            mergedArr.push(arr2[j]);
            j++;
        }

        return mergedArr;
    }


    sortArray(arr) {
        if (arr.length <= 1) {
            return arr;
        }

        const mid = Math.floor(arr.length / 2);

        const left = this.sortArray(arr.slice(0, mid));
        const right = this.sortArray(arr.slice(mid));

        return this.merge(left, right);
    }
}

// merge sort:

// arrays of length < 1 are sorted

// keep dividing array less than one element is left
// sort single element arrays
// time o(n log n)

// pseudo code:

// merge function (arr1, arr2)

// divide using recursion:
    // if len <= 1
        // return arr
    
    // mid = floor (arr.length / 2)
    // left = arr.slice(0, mid)
    // right = arr.slice(mid)

    // return merge(left, right)

// [10, 9, 1, 1, 1, 2, 3, 1]

    // [10, 9, 1, 1]
        // [10, 9]

            // [10] <-> [9]
            // [9, 10]

        // [1, 1]
            // [1] <-> [1]
            // [1, 1]

        // [9, 10] <-> [1, 1]
    // [1, 1, 9, 10]


// [1, 2, 3, 1]

