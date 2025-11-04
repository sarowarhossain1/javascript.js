// 12 inch i fit
 function inchToFeet(inch){
      let feet = inch/12
      return feet
 }

 const rakibHight = inchToFeet(80)
//  console.log(rakibHight)


 function manHight(high){
      const tahfujul = high/12
      return tahfujul
 }

 const result = manHight(75)
//  console.log(result)

 function fitHigh(inch){
    const samiul =inch/12
    const roky= parseInt(samiul);
    const remaining = inch % 12
    const result = roky + ' fit ' + remaining +  ' inch '
    return result
 }

 const totalResult = fitHigh(75);
//  console.log(totalResult)

//  function highFeet(inch){
//     const jahid = inch/12
//     const jahidConvert = parseInt(jahid);
//     const jahidRemaining = inch % 12
//     const jahidResultCnvert = jahidConvert + ' fit ' + jahidRemaining + ' inch '
//     return jahidResultCnvert
//  }
// const jahidResult =highFeet(80) 
// console.log(jahidResult)

function highFeet(inch) {
  const feet = Math.floor(inch / 12); // পূর্ণ ফুট হিসাব করা
  const remainingInch = inch % 12;    // বাকি ইঞ্চি বের করা

  return `${feet} ft ${remainingInch} in`; // টেমপ্লেট লিটারেল ব্যবহার
}

const result2 = highFeet(80);
// console.log(result2);


function  fitInch(inch){
      const purnoShonkha = Math.floor(inch/12);
      const vagses = inch % 12
      return `${purnoShonkha} ft  ${vagses} inch`
}
const resultInch = fitInch(80);
console.log(resultInch)


 