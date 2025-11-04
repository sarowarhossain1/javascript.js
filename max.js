const mim = 45;
const jim = 85;
const min = 75

function maxFunction(mim, jim, min){
         if(mim>jim && mim>min){
            return "mim is the boss"
         }else if(jim>mim && jim>min){
            return "jim is the boss"
         }else{
            return "min boss"
         }
}
const maxNumber = maxFunction(45, 85, 75)
// console.log(maxNumber)

const numbers = [65,70,75,78,45,65,70]

function bigNumber(arr){
    let max = [0]
     for(const num of arr){
        if(num > max){
            max = num
        }
     }
      return max
}
const result = bigNumber(numbers);
// console.log(result);

function evenFunction(arr){
    let count = 0
      for(const num of arr){
           count = count + num
      }
      const cont = arr.length
      console.log(cont, count)
      const avg = count % cont
      return avg
}
// console.log(evenFunction(numbers))

const price = [20000, 16000,50000,100000,25000,12000, 20000]

function getMin(taka){
     let count = taka[0]
    for(const num of taka){
      if(num <count){
           count = num
      }
    }
    return count
}
// console.log(getMin(price))


function dublicateFun(mony, find){
     let count =[]
     for(const price of mony){
        if(price === find){
            // count++
            count.push(price)
        }
     }
     return count;
}
const result5  = dublicateFun(price, 20000);
console.log(result5)

const phones = [
    {name:"Samsung", price:"20000", camera:"12p", color:"black"},
    {name:"Xiomi", price:"18000", camera:"12p", color:"black"},
    {name:"Oppo", price:"30000", camera:"12p", color:"black"},
    {name:"Iphone", price:"100000", camera:"12p", color:"black"},
    {name:"Walton", price:"3100", camera:"12p", color:"black"},
]


function getCheapestPhone(mobile){
      let min = mobile[0]   
    for(const phn of mobile){
       if(phn.price > min.price){
         min = phn
       }
    }
    return min
}
const cheap = getCheapestPhone(phones);
// console.log(cheap);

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

const products = [
    {name:"Shampo", price:"300", quantity:"2"},
    {name:"chironi", price:"100", quantity:"3"},
    {name:"Shart", price:"700", quantity:"5"},
    {name:"pant", price:"1200", quantity:"1"},
]

function cartTotal(products){
    let count = 0
    for(const product of products){
        const productItem = product.price * product.quantity
         count = count + productItem
    }
    return count;
}
// const total = cartTotal(products);
// console.log(total);