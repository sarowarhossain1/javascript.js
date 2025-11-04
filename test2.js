function celsiusToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}

// Test
// console.log(celsiusToFahrenheit(0));   // Output: 32
// console.log(celsiusToFahrenheit(25));  // Output: 77
// console.log(celsiusToFahrenheit(100)); // Output: 212

function calsiusToFunction(celsius){
       const fahrenheit = (celsius * 9/5) + 32;
       return fahrenheit;
}
const result = calsiusToFunction(100)
// console.log(result)

const numbers = [5,6,11,12,98, 5]
  
function repatedNumber(arr,find){
   const count = []
       for(const num of arr){
          if(num === find){
            count.push(num) 
            // count++
          }
       }
       return count
}
// const numberfind = repatedNumber(numbers, 5);
// console.log(numberfind);
console.log(repatedNumber(numbers, 5))