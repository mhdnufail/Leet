/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */

var inorderTraversal = function(root) {

    let result = [];

    function inorder(node) {

        if (node === null) {
            return;
        }

        // 1. Visit left subtree
        inorder(node.left);

        // 2. Visit root
        result.push(node.val);

        // 3. Visit right subtree
        inorder(node.right);
    }

    inorder(root);

    return result;
};
