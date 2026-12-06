const age = 10

if (!(age instanceof Number) || age < 0 || age > 100) {
    throw new Error("Please enter valid number.")
}else if (age < 13) {
    console.log("You are kid")
} else if (age < 18) {
    console.log("You are teen");
} else {
    console.log("You are adult.")
}