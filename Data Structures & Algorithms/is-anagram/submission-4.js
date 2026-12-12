class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const sFrequency = new Map();
        const tFrequency = new Map();

        if (s.length !== t.length) return false;

        for (const chs of s) {
            sFrequency.set(chs, (sFrequency.get(chs) ?? 0) + 1);
        }

        for (const cht of t) {
            tFrequency.set(cht, (tFrequency.get(cht) ?? 0) + 1);
        }

        for (const key of sFrequency.keys()) {
            if (sFrequency.get(key) !== tFrequency.get(key)) return false;
        }

        return true;
    }
}
