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
}