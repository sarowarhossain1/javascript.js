function milesFun(mile) {
  const kilo = mile * 1.60934;
  return kilo;
}
// const result = milesFun(5);
// console.log(result);

const numbers = [5, 15, 30, 35, 46, 51, 88, 90];

function oddFUn(arr) {
  const odds = [];
  let sum = 0
  for (const number of arr) {
    if (number % 2 === 1) {
      odds.push(number);
    }
  }
  for (const number of odds) {
     sum = sum + number;
  }
   const count = odds.length
   console.log(sum, count)
   const avg = sum / count
  return avg;
}
const result = oddFUn(numbers);
console.log(result);
