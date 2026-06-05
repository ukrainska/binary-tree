class Node {
    constructor(data) {
        this.data = data;
        this.right = null;
        this.left = null;
    }
}

class Tree {
    constructor(array) {
        this.array = array;
        this.root = this.buildTree(array);
    }

    buildTree(array) {
        const uniqueNumbersArray = [...new Set(array)].sort((a, b) => a - b);

        const end = uniqueNumbersArray.length;
        
        return this.sortedBSTRecur(uniqueNumbersArray, 0, end-1);
    }

    sortedBSTRecur(arr, start, end) {
        if (start > end) return null;

        let mid = start + Math.floor((end - start) / 2);
        let root = new Node(arr[mid]);

        root.left = this.sortedBSTRecur(arr, start, mid-1);
        root.right = this.sortedBSTRecur(arr, mid+1, end);

        return root;
    }

    includes(value) {
        let current = this.root;
        
        while (current !== null) {
            if (value === current.data) return true;

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return false;
    }

    insert(value) {
        const newNode = new Node(value);

        if(this.root === null) {
            this.root = newNode;
            return;
        }

        let current = this.root;

        while(true) {
            if (value === current.data) {
                return;
            }

            if(value < current.data) {
                if(current.left === null) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else {
                if(current.right === null) {
                    current.right = newNode;
                    return;
                }

                current = current.right;
            }
        }
    }

    deleteItem(value) {
        this.root = this.deleteItemRec(this.root, value);
    }

    deleteItemRec(root, value) {
        if (root === null) return null;

        if (value < root.data) {
            root.left = this.deleteItemRec(root.left,value);
        } else if (value > root.data) {
            root.right = this.deleteItemRec(root.right,value);
        } else {
            if (root.left === null && root.right === null) {
                return null;
            }

            if (root.left === null) {
                return root.right;
            }

            if (root.right === null) {
                return root.left;
            }

            const successor = this.findMin(root.right);
            root.data = successor.data;
            root.right = this.deleteItemRec(root.right, successor.data);
        }
        return root;
    }
    findMin(node) {
        let current = node;

        while(current.left !== null) {
            current = current.left;
        }
        return current;
    }

    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("Callback is required");
        }

        if (this.root === null) return;

        const queue = [this.root];

        while (queue.length > 0) {
            const current = queue.shift();

            callback(current.data);

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }
    }

    inOrderForEach(callback) {
        if (typeof callback !== "function") {
        throw new Error("Callback is required");
        }
        this.inOrderRec(this.root, callback);
    }

    inOrderRec(node, callback) {
        if (node === null) return;

        this.inOrderRec(node.left, callback);
        callback(node.data);
        this.inOrderRec(node.right, callback);
    }

    preOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("Callback is required");
        }
        this.preOrderRec(this.root, callback);
    }

    preOrderRec(node, callback) {
        if (node === null) return;

        callback(node.data);
        this.preOrderRec(node.left, callback);
        this.preOrderRec(node.right, callback);
    }

    postOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("Callback is required");
        }

        this.postOrderRec(this.root, callback);
    }

    postOrderRec(node, callback) {
        if (node === null) return;

        this.postOrderRec(node.left, callback);
        this.postOrderRec(node.right, callback);
        callback(node.data);
    }

    height(value) {
        const node = this.findNode(value);

        if (node === null) return undefined;

        return this.heightOfNode(node);
    }

    heightOfNode(node) {
        if (node === null) return -1;

        const leftHeight = this.heightOfNode(node.left);
        const rightHeight = this.heightOfNode(node.right);

        return Math.max(leftHeight, rightHeight) + 1;
    }

    depth(value) {
        let current = this.root;
        let depth = 0;

        while (current !== null) {
            if (value === current.data) {
                return depth;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
            depth++;
        }

        return undefined;
    }

    isBalanced() {
        return this.checkBalance(this.root) !== -1;
    }

    checkBalance(node) {
        if (node === null) return 0;

        const leftHeight = this.checkBalance(node.left);
        if (leftHeight === -1) return -1;

        const rightHeight = this.checkBalance(node.right);
        if (rightHeight === -1) return -1;

        if (Math.abs(leftHeight - rightHeight) > 1) {
        return -1;
        }

        return Math.max(leftHeight, rightHeight) + 1;
    }

    rebalance() {
        const values = [];

        this.inOrderForEach((value) => {
        values.push(value);
        });

        this.root = this.buildTree(values);
    }

    findNode(value) {
        let current = this.root;

        while (current !== null) {
            if (value === current.data) {
                return current;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        return null;
    }
}