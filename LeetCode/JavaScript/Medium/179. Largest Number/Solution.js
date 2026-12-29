
var largestNumber = function(nums) {
    // Convert numbers into strings
    nums = nums.map(num => String(num));

    // Custom sorting
    nums.sort((a, b) => {
        return (b + a).localeCompare(a + b);
    });

    // Handle leading zeros
    if (nums[0] === "0") {
        return "0";
    }

    return nums.join("");
};
