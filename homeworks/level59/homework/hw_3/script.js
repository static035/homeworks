const score = Math.floor(Math.random() * 100) //random score generator
if (score > 100 || score < 0) {
    throw new Error("Please enter valid score")
}

else if (score >= 90) {
    console.log("A")
} else if (score >= 70) {
    console.log("B")
} else if (score >= 60) {
    console.log("C")
} else if (score >= 50) {
    console.log("D")
} else {
    console.log("F")
}