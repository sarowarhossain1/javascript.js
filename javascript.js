// 12 inch 1feet

function getInchToFeet(inch){
    const javed = inch / 12
    const javedPurnoshonkkha = parseInt(javed)
    const javedRemaining = inch % 12
    const javedInch = javedPurnoshonkkha + ' ft ' + javedRemaining + ' inch '
    return javedInch
}
// const javedFeet = getInchToFeet(75);
// console.log(javedFeet);


//সব বেজোড় সংখ্যা দেখাবেন

//বেজোড় সংখ্যার মোট সংখ্যা (length) বের করবেন

//এবং গড় (average / গড় সংখ্যা) বের করবেন

const numbers = [5,15,30,35,46,51,88,90, 5]

function getOddFunction(numbers){
    const odds = [] 
     let sum = 0
    for(const number of numbers){
       if(number % 2 === 1){
           odds.push(number)
       }
    }
      for(const num of odds){
         sum = sum + num
      }
      const count = odds.length
      console.log(count, sum)
      const avg = sum / count
      return avg
}
// const oddsAvg = getOddFunction(numbers)
// console.log(oddsAvg);


function getEvenFunction(numbers){
       const even = []
       let sum = 0
     for(const number of numbers){
        if(number % 2 === 0){
            even.push(number)
        }
     }
    for(const number of even){
        sum = sum + number  
    }
    const count = even.length
    console.log(count, sum)
    const avg = sum / count
    const avgR = parseInt(avg)
    return avgR
}
// const evenAvg = getEvenFunction(numbers);
// console.log(evenAvg);


//You are given an array of numbers. Count how many times the a number is repeated in the array.

// const numbers = [5,6,11,12,98, 5]
function doubleFunction(numbers, find){
     let  count = 0
    for(const number of numbers){
        if(number === find){
            count++
        }
    }
    return count
}
// console.log(doubleFunction(numbers, 5))

function bigNumber(numbers){
    let max = numbers[0]
    for(const number of numbers){
        if(number > max){
             max = number
        }
    }
    return max
}
// const maxNumber = bigNumber(numbers);
// console.log(maxNumber);


const numberes = [65,70,75,78,45,65,70];

// function findDuplicates(arr){
//   const duplicates = [];
  
//   for(const num of arr){
//     if(arr.indexOf(num) !== arr.lastIndexOf(num)){
//       if(!duplicates.includes(num)){
//         duplicates.push(num);
//       }
//     }
//   }
//   return duplicates;
// }

// console.log(findDuplicates(numberes));  // Output: [65, 70]


function getDupliates(numberes){
       const duplicates = []
     for(const number of numberes){
        if(numberes.indexOf(number)!== numberes.lastIndexOf(number)){
             if(!duplicates.includes(number)){
                duplicates.push(number)
             }
        }
     }
     return duplicates
}
// console.log(getDupliates(numberes))

//Array sort করা

const number = [65, 70, 75, 10, 2, 100];
number.sort((a, b) => a - b);
// console.log(number)

const num = [65, 70, 75, 10, 2, 100];
num.sort((a, b) => b - a)
// console.log(num)



const products = [
    {name:"Shampo", price:"300", quantity:"2"},
    {name:"chironi", price:"100", quantity:"3"},
    {name:"Shart", price:"700", quantity:"5"},
    {name:"pant", price:"1200", quantity:"1"},
]

function getProduct(products){
    let count = 0
    for(const product of products){
       const productItem = product.price * product.quantity
       count = count + productItem
    }
    return count
}
// console.log(getProduct(products))

function getProductTotalPrice(products){
       let min = products[0]
     for(const product of products){
         if(product.price > min.price){
              min = product  
         }
     }
     return min
}
console.log(getProductTotalPrice(products))