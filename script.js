const Apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric"
const Apikey = "ae7712fe9015a0905b85e89aba946fb8"

let temperature = document.querySelector(".temperature")
let ct = document.querySelector(".ct")
let humidity = document.querySelector(".humidity")
let speed = document.querySelector(".speed")
let icon = document.querySelector(".weathericon")
let err = document.querySelector(".error")
let weather = document.querySelector(".weather")

async function CheckWeather(city) {
    const response = await fetch(Apiurl + `&q=${city}` + `&appid=${Apikey}`)

    if (response.status == 404) {
        err.style.display = "block"
        weather.style.display = "none"
    }
    else {
        var data = await response.json()
        console.log(data)
        temperature.innerHTML = Math.round(data.main.temp) + "°c"
        ct.innerHTML = data.name
        humidity.innerHTML = data.main.humidity + "%"
        speed.innerHTML = data.wind.speed + " km/h"
        let picture = data.weather[0].main
        if (picture == "Rain")
            icon.src = "rain.png"
        else if (picture == "Clouds")
            icon.src = "clouds.png"
        else if (picture == "Clear")
            icon.src = "clear.png"
        else if (picture == "Mist")
            icon.src = "mist.png"
        else if (picture == "Drizzle")
            icon.src = "drizzle.png"

        weather.style.display = "block"
        err.style.display = "none"
    }

}


const location1 = document.querySelector(".search input")
const btn = document.querySelector(".search button")
btn.addEventListener("click", () => {
    CheckWeather(location1.value)
})