
let CityName = document.querySelector(".city_name");
let dateTime = document.querySelector(".weather_date_time");
let w_icon = document.querySelector(".weather_icon");
let w_forcast = document.querySelector(".weather_forcast");
let w_tempraure = document.querySelector(".weather_temprature");
let w_minTemp = document.querySelector(".min");
let w_maxTemp = document.querySelector(".max");
let feelsLike = document.querySelector(".weather_feelsLike");
let humidity = document.querySelector(".w_humidity");
let wind = document.querySelector(".w_wind");
let pressure = document.querySelector(".w_pressure");

let city = "gonda";
// for search city name
document.querySelector(".weather_search").addEventListener('submit', function (e) {
    e.preventDefault();
    let cityName = document.querySelector(".inputCityName");
    city = cityName.value;
    // console.log(cityName.value);
    cityName.value = "";
    weatherFetchData();
})


// function for format date and time
const formattedDateTime = (dt) => {
        let now = new Date(dt * 1000);
        const dayName=now.toLocaleString("en-US",{weekday:"long"});
        const monthName=now.toLocaleString("en-US", { month: "long" });
        const date=now.getDate();
        const fullYear = now.getFullYear();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        // console.log(`${dayName}, ${monthName} ${date} ${fullYear} ${hours}:${minutes}`);
        return `${dayName}, ${date} ${monthName} ${fullYear} ${hours}:${minutes}`
}

// function for exact country name
const getCountryFullName=(code)=>{
    const regionNamesInEnglish = new Intl.DisplayNames(['en'],{ type: 'region' });
    // console.log(regionNamesInEnglish.of(code));
    return regionNamesInEnglish.of(code);
} 

// function to convert fahrenheit to celsius
const fahrenheitToCelsius = (temp) => {
    temp = temp-273.15;
    return `${temp.toFixed(2)}\u00B0`;
}

// funtion for fetching weather aoi data from openweatherAPI
async function weatherFetchData() {
    const weatherAPIURL = `https://api.openweathermap.org/data/2.5/weather?q=${city} &appid=a0b06669a793506ae54060f7df8a5fb6`;
    try {
        const res = await fetch(weatherAPIURL);  
        const data = await res.json();
        // console.log(data);
        CityName.innerHTML =`${data.name}, ${getCountryFullName(data.sys.country)}`;
        dateTime.innerHTML = formattedDateTime(data.dt);
        
        w_icon.innerHTML =`<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">`;
        w_forcast.innerText = data.weather[0].main;
        
        w_tempraure.innerHTML = fahrenheitToCelsius(data.main.temp);
        w_minTemp.innerText = `min:${fahrenheitToCelsius(data.main.temp_min)}`;
        w_maxTemp.innerText = `max:${fahrenheitToCelsius(data.main.temp_max)}`;

        feelsLike.innerText=fahrenheitToCelsius(data.main.feels_like);
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${data.wind.speed} km/hr`;
        pressure.innerText = `${data.main.pressure}hpa`; //hpa means hectopascal
    } catch (err) {
        if (!navigator.onLine) {
            alert("❌ No Internet Connection!");
        }
        else {    
            document.querySelector(".search_error").style.display = "block";
            setTimeout(() => {
                document.querySelector(".search_error").style.display = "none";
            }, 1000);
        }
    }
}
//called the function
weatherFetchData();