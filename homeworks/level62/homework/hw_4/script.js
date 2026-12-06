const isValidWeather = function(wheather) {
    if (!/(sunny|rainy|snowy|cloudy)/gi.test(wheather)) {
        throw new Error("Invalid weather")
    }
    return wheather
}

const getWeatherMessage = function(wheather) {
    isValidWeather(wheather)
    return `Weather is ${wheather}`
}

console.log(getWeatherMessage("sunny"))
console.log(getWeatherMessage("cloudy"))
// console.log(getWeatherMessage("idk"))