// Question 1: Recursive Fibonacci
javascript
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);  // O(n)
}

// Question 2: Array Flattening
javascript
function flattenArray(arr) { 
    let result = [];                              
     for (let i = 0; i < arr.length; i++) {           // n times in array 
        if (Array.isArray(arr[i])) {                  // deapth in array 
            result = result.concat(flattenArray(arr[i]));
        } else {
            result.push(arr[i]);
        }
    }
    return result;
}                                                // => O(n+d)

// Question 3: String Permutations
javascript
function getPermutations(str) {
    if (str.length <= 1) return [str];
    
    let permutations = [];
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        let remaining = str.slice(0, i) + str.slice(i + 1);
        let subPermutations = getPermutations(remaining);
        
        for (let perm of subPermutations) {
            permutations.push(char + perm);
        }
    }
    return permutations;                              // N !(factorial)*N
}

// Question 4: Binary Tree Traversal
javascript
function inorderTraversal(root) {
    if (!root) return [];
    
    return [
        ...inorderTraversal(root.left),
        root.val,
        ...inorderTraversal(root.right)             // O(n)
    ];
}

// Question 5: Matrix Rotation
javascript                                                  // space complexity => O(n^2)
function rotateMatrix(matrix) {
    const n = matrix.length;
    const rotated = Array(n).fill().map(() => Array(n));
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            rotated[j][n - 1 - i] = matrix[i][j];
        }
    }
    return rotated;
}

function rotateMatrixInPlace(matrix) {
    const n = matrix.length;
    
    // Transpose                                                              
    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }
    
    // Reverse each row
    for (let i = 0; i < n; i++) {
        matrix[i].reverse();
    }
    return matrix;
}

// Question 6: Memoized Factorial                                
javascript
const memo = {};

function factorial(n) {
    if (n in memo) return memo[n];
    if (n <= 1) return 1;
    
    memo[n] = n * factorial(n - 1);                        // O n
    return memo[n];
}

// Question 7: Subset Generation
javascript
function generateSubsets(nums) {
    const result = [];
    
    function backtrack(start, currentSubset) {
        result.push([...currentSubset]);
        
        for (let i = start; i < nums.length; i++) {
            currentSubset.push(nums[i]);
            backtrack(i + 1, currentSubset);
            currentSubset.pop();
        }
    }
    
    backtrack(0, []);
    return result;
}

// Question 8: Quick Sort Implementation
javascript
function quickSort(arr) {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];         // nLog(n)
}

// Question 9: Closure and Memory
javascript
function createFunctionArray(size) {
    const functions = [];
    
    for (let i = 0; i < size; i++) {
        functions.push(function() {
            return i * i;
        });
    }
    
    return functions;
}

function createFunctionArrayFixed(size) {
    const functions = [];
    
    for (let i = 0; i < size; i++) {
        functions.push((function(num) {
            return function() {
                return num * num;
            };
        })(i));
    }
    
    return functions;
}

// Question 10: Graph DFS with Path Tracking
javascript
function findAllPaths(graph, start, end) {
    const allPaths = [];
    
    function dfs(current, target, path, visited) {
        if (current === target) {
            allPaths.push([...path]);
            return;
        }
        
        for (let neighbor of graph[current] || []) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                path.push(neighbor);
                dfs(neighbor, target, path, visited);
                path.pop();
                visited.delete(neighbor);
            }
        }
    }
    
    const visited = new Set([start]);
    dfs(start, end, [start], visited);
    return allPaths;
}










