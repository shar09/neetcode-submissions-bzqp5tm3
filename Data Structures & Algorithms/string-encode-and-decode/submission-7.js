class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedStr = '';
        for (const str of strs) {
            const delimiter = str.length + '#';

            encodedStr += delimiter + str;
        }

        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const strs = [];
        let i = 0, j = 0;
        let numberString = '';

        while (i < str.length) {
            if (str[j] === '#') {
                numberString = str.slice(i, j);
            }

            j++;

            if (numberString) {
                const start = j;
                const end = start + Number(numberString);

                strs.push(str.slice(start, end));
                i = end, j = end;
                numberString = '';
            }
        }

        return strs;
    }
}

// encode:
    // convert array to string
    // use a delimiter that will help decode the string

    // delimiter:   
        // length of the word and a special character like '#'

// decode:
    // use 2 pointers:
        // i and j starts at index 0
        // keep incrementing j until '#': this will give us the length of the word
        // slice the string from j + 1 to j + 1 + length
        // push to array
        // i and j = j + 1 + length

// 5#hello5#world


