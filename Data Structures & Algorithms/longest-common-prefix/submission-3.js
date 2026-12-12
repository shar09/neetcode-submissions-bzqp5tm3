class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let commonPrefix = strs[0];

        for (let i = 1; i < strs.length; i++) {
            let str = strs[i];

            if (str.length > commonPrefix) {
                str = str.slice(0, commonPrefix.length);
            } else if (str.length < commonPrefix) {
                commonPrefix = commonPrefix.slice(0, str.length);
            }

            for (let j = 0; j < commonPrefix.length; j++) {
                if (j === 0 && str[j] !== commonPrefix[j]) return "";

                if (str[j] !== commonPrefix[j]) {
                    commonPrefix = commonPrefix.slice(0, j);
                    break;
                }
            }
        }

        return commonPrefix;
    }
}

// vertical scan or horizontal scan