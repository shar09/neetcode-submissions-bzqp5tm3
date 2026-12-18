class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();

        for (const num of nums) {
            map.set(num, (map.get(num) ?? 0) + 1);
        }

        const mapArray = Array.from(map);
        mapArray.sort((a, b) => a[1] - b[1])

        return mapArray.slice(-k).map(a => a[0]);
    }
}

// frequenecy map
// sort by values
// return the top k values
// o (n log n)

// bucket sort
// create an array of length range of values: -1000 to 1000
    // array length = 20001
        // 0 = -1000
        // 1000 = 0
        // 1001 = 1
        // 2001 = 1000
// now we know the frequency of each value in the array

// create a new array of length nums + 1
// loop through frequency array
    // fill in the values at indexes in new array where frequency = index
    // if multiple values at index store them in an array
// return k values

