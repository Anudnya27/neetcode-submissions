class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        for(let str of strs){
            const sortedStr = str.split('').sort().join('');
            map.set(sortedStr, [...(map.get(sortedStr) || []), str])
        }
        const groupedStrs = []
        for(let itr of map.values()){
            groupedStrs.push(itr)
        }
        return groupedStrs;
    }
}
