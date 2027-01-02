// Given an array of strings strs, group the anagrams together. You can return the answer in any order.

// Example 1:

// Input: strs = ["eat","tea","tan","ate","nat","bat"]

// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

// Explanation:

// There is no string in strs that can be rearranged to form "bat".
// The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
// The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.
// Example 2:

// Input: strs = [""]

// Output: [[""]]

// Example 3:

// Input: strs = ["a"]

// Output: [["a"]]


function groupAnagrams(str) {
    let mapObj = new Map();
    for (let val of str) {
        let key = val.split('').sort().join('');
        if (mapObj.has(key)) {
            mapObj.get(key).push(val);
        } else {
            mapObj.set(key, [val])
        }
    }
    return [...mapObj.values()]
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams([""]));
console.log(groupAnagrams(["a"]));

// *********************** One more optimize solution *********************

function groupAnagramsBasedASCII(str) {
    let mapObj = new Map();
    for (let strVal of str) {
        let totalNumOfChar = 0;
        for (let val of strVal) {
            // converting string char to number and adding those and making a key so that...
            // check whether it is availabe or not
            totalNumOfChar += String(val).charCodeAt(0) - 96;
        }

        if (mapObj.has(totalNumOfChar)) {
            mapObj.get(totalNumOfChar).push(strVal);
        } else {
            mapObj.set(totalNumOfChar, [strVal]);
        }
    }
    return Array.from(mapObj.values());
}

console.log("ASCII Method=>", groupAnagramsBasedASCII(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log("ASCII Method=>", groupAnagramsBasedASCII([""]));
console.log("ASCII Method=>", groupAnagramsBasedASCII(["a"]));