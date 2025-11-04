const numbers = [5,15,30,35,46,51,88,90]

// function oddNumbers(arr){
//     const odds = []
//     let sum = 0
//     for(const num of arr){
//        if(num % 2 === 1){
//         odds.push(num)
//        }
//     }

//     return odds
// }
// const avg = oddNumbers(numbers)
// console.log(avg)


// const numbers = [5, 15, 30, 35, 46, 51, 88, 90];

// function oddFunction(arr){
//     const odds = [];
    
//     for(const num of arr){
//         if(num % 2 !== 0){
//             odds.push(num);
//         }
//     }

//     const totalOdds = odds.length;

//     let sum = 0;
//     for(const odd of odds){
//         sum += odd;
//     }

//     const average = sum / totalOdds;

//     console.log("Odd Numbers:", odds);
//     console.log("Total Odd Numbers:", totalOdds);
//     console.log("Average of Odd Numbers:", average);
// }

// oddFunction(numbers);

function oddNumbers(arr){
    const odds = []
    let sum = 0
     for(const number of arr){
        if(number % 2 === 1){
            odds.push(number)
        }
     }
      for(const number of odds){
          sum = sum + number
      }
      const count = odds.length
      console.log(count)
      const avg = sum / count
      return avg
     
}
const result = oddNumbers(numbers)
console.log(result)