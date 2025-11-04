function inchFit(inch){
    const purnoShonkha = Math.floor(inch/12);
    const vagses = inch % 12
    return `${purnoShonkha} ft ${vagses} inch`
}
const result = inchFit(75);
// console.log(result)


function highInch(inch){
    const feetFunction = inch/12
    const purnoShonkha = parseInt(feetFunction)
    const feetRemaining = inch % 12
    const result = purnoShonkha + ' ft ' + feetRemaining + ' inch '
    return result
}
const highResult = highInch(80);
console.log(highResult)