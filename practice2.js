//গড় বের করা?

const numbers = [45, 55, 90, 60, 90, 66, 70, 80, 75, 80, 87]

function averageFunction(number){
      let sum = 0
    for(const num of number){
        sum = sum + num
    }
    const count = number.length
    console.log(count, sum)
    const avg = sum / count
    return avg
}
// const averageGor = averageFunction(numbers);
// console.log(averageGor);

//সব সংখ্যা যোগ করা?

function totalNumber(number){
    let sum = 0;
    for(const num of number){
         sum = sum + num
    }
    return sum
}
// const totalSum = totalNumber(numbers);
// console.log(totalSum)

//ডুপ্লিকেট বের করা?


function dublicateFun(number, find){
    let count = []
    for(const num of number){
        if(num === find){
            // count.push(num)
            count++
        }
    }
    return count
}
// const countNumber = dublicateFun(numbers, 90);
// console.log(countNumber);


//✅ বিজোড়  সংখ্যা  বের  করা এবং যোগফল  র  গড়  নির্ণয়

function oddFunction(number){
      const odds = []
      let sum = 0
    for(const num of number){
        if(num % 2 === 1){
           odds.push(num)
        }
    }
       for(const num of odds){
        sum = sum + num
      
       }
       const count = odds.length
       console.log(sum, count)
       const avg = sum / count
       return avg
}
// console.log(oddFunction(numbers))


//✅ জোর  সংখ্যা  বের  করা এবং যোগফল  র  গড়  নির্ণয়

