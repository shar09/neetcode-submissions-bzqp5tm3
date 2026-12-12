class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (const str of strs) {
            const arr = Array(26).fill(0);

            for (let i = 0; i < str.length; i++) {
                const asciiValue = str.charCodeAt(i);
                const index = asciiValue - 97;

                arr[index] += 1;
            }

            const hash = arr.join();

            if (map.has(hash)) {
                map.set(hash, [...map.get(hash), str]);
            } else {
                map.set(hash, [str]);
            }
        }

        return Array.from(map.values());
    }
}

// create hashmap
// loop through strs:
    // create an array of str length - fill with 0s
    // loop through str:
        // char code at str - 97 = array index value    
    // convert the array to  string
    // add to hashmap - hash string: [str] or push if hash string already exists

// return hashmap values
