function isPositive(n1, n2, n3){
    if (n1 < 0 || n2 < 0 || n3 < 0) {
        throw new Error("Invalid Numbers")
    }
    return n1, n2, n3
}

function calculateAverage(n1, n2, n3) {
    isPositive(n1, n2, n3)
    return (n1+n2+n3) / 3
}
console.log(calculateAverage(4, 5, 6))
console.log(calculateAverage(4, 32, 60))
console.log(calculateAverage(3, -5, 6))