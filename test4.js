//Write a function to convert temperature from Celsius to Fahrenheit.

function celsiusToFahrenheit(celsius){
     const fahrenheit = celsius * 9/5+32
     return fahrenheit
}
// console.log(celsiusToFahrenheit(0))


//You are given an array of numbers. Count how many times the a number is repeated in the array.

// const numbers = [5,6,11,12,98, 5]

function repatedNumber(arr, find){  //find হচ্ছে দ্বিতীয় প্যারামিটার — কোন সংখ্যা কতবার আছে তা খুঁজবে (উদাহরণে 5)।
   let count = 0
     for(const number of arr){
         if(number === find){
           count++
         }
     } 
     return count 
}
// console.log(repatedNumber(numbers, 5))


const numbers = [5,6,11,12,98, 5]
  
function repatedNumber(arr,find){
   const count = []
   let counts = 0
       for(const num of arr){
          if(num === find){
            // count.push(num) 
            counts++
          }
       }
       return counts
}
// const numberfind = repatedNumber(numbers, 5);
// console.log(numberfind);
// console.log(repatedNumber(numbers, 5))


const phones = [
  { name: "Samsung", price: 20000, camera: "12p", color: "black" },
  { name: "Xiomi", price: 18000, camera: "12p", color: "black" },
  { name: "Oppo", price: 30000, camera: "12p", color: "black" },
  { name: "Iphone", price: 100000, camera: "12p", color: "black" },
  { name: "Walton", price: 3100, camera: "12p", color: "black" },
];

function getMostExpensivePhone(mobiles){
     let max = mobiles[0]
    for(const phn of mobiles){
         if(phn.price > max.price){
             max = phn
         }
    }
    return max
}
const expensivePhone = getMostExpensivePhone(phones);
console.log(expensivePhone);

