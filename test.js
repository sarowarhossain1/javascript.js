const points = [45, 46, 48, 50, 51, 80]

function evenFunction(arr){
    const evens = []
   let sum = 0
    for(const num of arr){
        if(num % 2 === 0 ){
           evens.push(num)
        }
    }
    for(const number of evens){
        sum = sum + number
    }
    const count = evens.length
    console.log(sum, count)
    const avg = sum / count
   
return avg
}
const data = evenFunction(points)
console.log(data)