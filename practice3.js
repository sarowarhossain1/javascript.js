const numbers = [4, 8, 2, 4, 6, 8, 1, 2, ]
numbers.indexOf(3)
// console.log(numbers)

//মনে রাখবেন:

//  > ব্যবহার করলে বড় সংখ্যা খুঁজবে

//  < ব্যবহার করলে ছোট সংখ্যা খুঁজবে

function findDublicate(number){
 const duplicates = []
    for(const num of number){
         if(number.indexOf(num) !== number.lastIndexOf(num)){ //যদি এই number টা array তে একাধিক বার থাকে, তাহলে condition true হবে।
             if(!duplicates.includes(num)){ //চেক করে duplicates array-তে num আছে কিনা
               duplicates.push(num)
             }
         }
    }
    return duplicates
}
// console.log(findDublicate(numbers))

function dublicateFunction(number){
     const duplicates = []
     for(let i = 0; i < number.length; i++){
        if(number.indexOf(number[i]) !== number.lastIndexOf(number[i])){
            if(!duplicates.includes(number[i])){
                duplicates.push(number[i])
            }
        }
     }
         return duplicates
}
// console.log(dublicateFunction(numbers))






function getDublicateNumber(number){
     const duplicates = []
    for(const num of number){
        if(number.indexOf(num) !== number.lastIndexOf(num)){
            if(!duplicates.includes(num)){
                duplicates.push(num)
            }
        }
    }
    return duplicates
}
// console.log(getDublicateNumber(numbers))


function getBigNumber(number){
     let max = number[0]
     for(let i = 0; i<number.length; i++){
         if( number[i] > max){
            max = number[i]
         }
     }
     return max
}
console.log(getBigNumber(numbers))