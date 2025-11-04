const number = [5, 10, 5, 20, 30, 10, 40];


function  duplicateFun(arry){
    const duplicate = []
     for(const num of arry){
        if(duplicate.includes(num) === false){
           duplicate.push(num)
        }
     }
     return duplicate
}
// const data = duplicateFun(numbers)
// console.log(data)

function dupFunction(arr){
        const duplicate = []
     for(const data of arr){
        if(duplicate.includes(data) === false){
           duplicate.push(data)  
        }
     }
     return duplicate
}
// const result = dupFunction(numbers)
// console.log(result)

const numbers = [5, 6, 11, 12, 98, 5];

function countNumber(arr, findNum) {
    let count = 0;
    
    for (const num of arr) {
        if (num === findNum) {
            count++;
        }
    }

    return count;
}
const result2 = countNumber(numbers, 5,)
console.log(result2)

// Test


// console.log(countNumber(numbers, 5));   // Output: 2
// console.log(countNumber(numbers, 25));  // Output: 0
