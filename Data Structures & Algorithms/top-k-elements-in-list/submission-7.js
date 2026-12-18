class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const numRangeLength = 2001;
        const frequencyArray = Array(numRangeLength).fill(0);

        for (const num of nums) {
            const index = num + 1000;
            frequencyArray[index] += 1;
        }

        const bucket = Array.from({length : nums.length + 1}, () => []);

        for (let i = 0; i < frequencyArray.length; i++) {
            const count = frequencyArray[i];
            const num = i - 1000;

            bucket[count].push(num);
        }

        let output = [];    
        
        for (let j = bucket.length - 1; j >= 0; j--) {
            output.push(...bucket[j]);

            if (output.length >= k) break;
        }

        return output.slice(0, k);
    }
}

// frequenecy map
// sort by values
// return the top k values
// o (n log n)

// const map = new Map();

// for (const num of nums) {
//     map.set(num, (map.get(num) ?? 0) + 1);
// }

// const mapArray = Array.from(map);
// mapArray.sort((a, b) => a[1] - b[1])

// return mapArray.slice(-k).map(a => a[0]);

// bucket sort
// create an array of length range of values: -1000 to 1000
    // array length = 20001
        // 0 = -1000
        // 1000 = 0
        // 1001 = 1
        // 2000 = 1000
// now we know the frequency of each value in the array

// create a new array of length nums.length + 1
// loop through frequency array
    // fill in the values at indexes in new array where frequency = index
    // if multiple values at index store them in an array
// return k values
