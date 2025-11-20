const inputbox=document.querySelector(".input-box");
const searchbtn=document.getElementById("search-btn");
const weather_img=document.querySelector(".weather-img");
const temperature=document.querySelector(".temperature");
const Description=document.querySelector(".Description");
const humidity = document.getElementById("humidity");
const windspeed= document.getElementById("wind-speed");


 async function checkweather(city){
    const apikey="0b29bae52afe51b01d5f5c47dc811ecc";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const weather_data= await fetch(`${url}`).then(response=>response.json());
    temperature.innerHTML= `${Math.round(weather_data.main.temp-273.15)}°C`;
    Description.innerHTML=`${weather_data.weather[0].description}`;
    windspeed.innerHTML=`${weather_data.wind.speed}km/H`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
 
        switch (weather_data.weather[0].main) {
            case 'Clear':
                weather_img.src = "./assets/clear.png";
                break;
        
            case 'Clouds':
                weather_img.src = "./assets/cloud.png";
                break;
        
            case 'Rain':
                weather_img.src = "./assets/rain.png";
                break;
        
            case 'Mist':
                weather_img.src = "./assets/mist.png";
                break;
        
            case 'Snow':
                weather_img.src = "./assets/snow.png";
                break;
        
        }
        
    }
   
searchbtn.addEventListener('click',()=>{
    checkweather(inputbox.value);
});

