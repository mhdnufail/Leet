/**
 * @param {string} s
 * @return {boolean}
 */

var isPalindrome = function(s) {

    let left = 0;
    let right = s.length - 1;

    s = s.toLowerCase();

    while (left < right) {

        // Skip non-alphanumeric characters from left
        if (!/[a-z0-9]/.test(s[left])) {
            left++;
            continue;
        }

        // Skip non-alphanumeric characters from right
        if (!/[a-z0-9]/.test(s[right])) {
            right--;
            continue;
        }

        // Compare characters
        if (s[left] !== s[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};
