function feetHight(inch){
    const javed = inch/12
    const javedInt = parseInt(javed);
    const javedRemaining = inch % 12
    const result = javedInt + ' ft ' + javedRemaining + ' inch '
    return result 
}
const reaultJaved = feetHight(80);
// console.log(reaultJaved)

function highFeet(inch){
    const jahid = Math.floor(inch/12)
    const jahidVagses = inch % 12
    return `${jahid} ft ${jahidVagses} inch` //এটা একটি template string (বা template literal), যেখানে ব্যাকটিক `` ` ব্যবহৃত হয়েছে।
} 
const resultJahid = highFeet(75);
// console.log(resultJahid)


//সব বেজোড় সংখ্যা দেখাবেন

//বেজোড় সংখ্যার মোট সংখ্যা (length) বের করবেন

//এবং গড় (average / গড় সংখ্যা) বের করবেন

const numbers = [5,15,30,35,46,51,88,90]

function oddFunction(arr){
    const odds = []
    let sum = 0
    for(const number of arr){
        if(number % 2 === 1){
            odds.push(number)    
        }
    }
    for (const number of odds){
        sum = sum + number

    }
     const count = odds.length
     console.log(count)
     const avg = sum / count
     return avg
}
const oddResult = oddFunction(numbers)
console.log(oddResult)