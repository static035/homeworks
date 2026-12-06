// function addBinary(a,b) {
//   const total = a+b
//   return total.toString("2")
// }

// // TEST CASES
// console.log(addBinary(0,1))
// console.log(addBinary(1,0))
// console.log(addBinary(2,2))
// console.log(addBinary(51,12))

// function validatePIN (pin) {
//   if (!/^(\d{4}|\d{6})$/gi.test(pin)) {
//     return false
//   }
//   if (pin.length === 4 || pin.length === 6) {
//     return true
//   }
//   return false
// }

// // TEST CASES
// console.log(validate_pin("1"))
// console.log(validate_pin("12"))
// console.log(validate_pin("123"))
// console.log(validate_pin("12345"))
// console.log(validate_pin("1234567"))
// console.log(validate_pin("-123434'"))
// console.log(validate_pin("-12345345"))
// console.log(validate_pin("1.234"))
// console.log(validate_pin("00000000"))

// function binaryArrayToNumber(arr) {
//     let stringifiedArr = []
//     for (let i = 0; i < arr.length; i++) {
//         stringifiedArr.push(String(arr[i]))
//     }

//     let stringed = stringifiedArr.join("")
//     return parseInt(stringed, 2)
// }

// // TEST CASES
// console.log(binaryArrayToNumber([0,0,0,1]))
// console.log(binaryArrayToNumber([0,0,1,0]))
// console.log(binaryArrayToNumber([1,1,1,1]))
// console.log(binaryArrayToNumber([0,1,1,0]))

// var number = function (busStops) {
//     let totalPeople = 0
//     for (let stops of busStops) {
//         let get_in = stops[0]
//         let get_out = stops[1]
//         totalPeople = totalPeople + get_in
//         totalPeople = totalPeople - get_out
//     }
//     return totalPeople
// }

// // TEST CASES
// console.log(number([[10,0],[3,5],[5,8]]))
// console.log(number([[3,0],[9,1],[4,10],[12,2],[6,1],[7,10]]))
// console.log(number([[3,0],[9,1],[4,8],[12,2],[6,1],[7,8]]))

// function factorial(n) {
//     let result = 1
//     if (n > 12 || n < 0) {
//         throw new RangeError
//     }
//     for (let num = 2; num <= n; num++) {
//         result *= num
//     }
//     return result
// }

// // TEST CASES
// console.log(factorial(0))
// console.log(factorial(1))
// console.log(factorial(2))
// console.log(factorial(3))