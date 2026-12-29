
var hasPathSum = function(root, targetSum) {

    // If the tree is empty
    if (root === null) {
        return false;
    }

    // Check if current node is a leaf
    if (root.left === null && root.right === null) {
        return targetSum === root.val;
    }

    // Subtract current node value
    let remainingSum = targetSum - root.val;

    // Check left or right subtree
    return (
        hasPathSum(root.left, remainingSum) ||
        hasPathSum(root.right, remainingSum)
    );
};

