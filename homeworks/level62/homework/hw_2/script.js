const checkAge = function(age) {
    if (age < 0 || age > 100) {
        throw new Error("Invalid range")
    } else if (age >= 18) {
        return "Adult"
    } else {
        return "Minor"
    }
}

console.log(checkAge(20))
console.log(checkAge(8))
console.log(checkAge(-2000000000000))