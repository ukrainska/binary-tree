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

    
}