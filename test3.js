// 12 inch i fit

function feetHigh(inch) {
  const hasib = inch / 12;
  const hasibPrunoshonkkha = parseInt(hasib);
  const hasibRemaining = inch % 12;
  const hasibFit = hasibPrunoshonkkha + " ft " + hasibRemaining + " inch ";
  return hasibFit;
}
const result = feetHigh(80);
// console.log(result)

function feetFunction(inch) {
  const jahid = Math.floor(inch / 12);
  const jahidVagese = inch % 12;
  return `${jahid} ft ${jahidVagese} inch`;
}
const result2 = feetFunction(75);
// console.log(result2);

/**
 *  year will be e leap year if the year is divisible  By 4
 *  4 দিয়ে ভাগ করলে ভাগশেষ  না  থাকে তাহলে  সেটা  লেপিয়ার
 **/

function leapYear(year) {
  if (year % 4 === 0) {
    return true;
  } else {
    return false;
  }
}
const result3 = leapYear(2020);
// console.log(result3);

//একটা  array  থেকে  বিজোড়  সংখ্যা  বের  করা এবং যোগফল  র  গড়  নির্ণয় 

const numbers = [5, 15, 30, 35, 46, 51, 88, 90];

function oddNumber(arr) {
    const odds = []
    let sum = 0
  for (const number of arr) {
     if(number % 2 === 1 ){
          odds.push(number)
     }
  }
    for(const number of odds){
         sum = sum + number
    }
    const count = odds.length
    console.log(count, sum)
    const avg = sum / count
    return avg
}
// console.log(oddNumber(numbers))


//একটা  array  থেকে  জোর   সংখ্যা  বের  করা এবং যোগফল  র  গড়  নির্ণয় 

function  evenFunction(arr){
    const evens = []
     let sum = 0
      for(const number of arr){
        if(number % 2 === 0 ){
            evens.push(number)
        }
      }
     for(const number of evens){
        sum = sum + number
     }
     const count = evens.length
     console.log(count, sum)
     const avg = sum % count
     return avg
}
const result4 = evenFunction(numbers)
// console.log(result4);
