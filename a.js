
const apikey="9d0b123b18c5954e015394070f5c0254";

const apiurl="https://api.openweathermap.org/data/2.5/weather?=&units=metric&q=";
const serachBoxx=document.querySelector(".search input");
const serachBtn=document.querySelector(".search button");

const weathericons=document.querySelector(".weather-icon");

async function checkweather(city) {

    const response=await fetch(apiurl+ city+`&appid=${apikey}`);
     if (response.status == 404) {
        alert("City not found ❌");
        return;
    }
    var data= await response.json();
    
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML= Math.round(data.main.temp)+" °C";
        document.querySelector(".humidity").innerHTML=data.main.humidity+ "%";
        document.querySelector(".wind").innerHTML=data.wind.speed +" km/h";

        if(data.weather[0].main=="Clouds"){
            weathericons.src="images/clouds.png"
        }
        else if(data.weather[0].main=="Clear"){
 weathericons.src="images/clear.png"
        }
        else if(data.weather[0].main=="Rain"){
 weathericons.src="images/rain.png"
        }
        else if(data.weather[0].main=="Drizzle"){
 weathericons.src="images/drizzle.png"
        }
         else if(data.weather[0].main=="Mist"){
 weathericons.src="images/mist.png"
        }
        document.querySelector(".weather").style.display="block";
       

    
}
serachBtn.addEventListener("click",()=>{
    checkweather(serachBoxx.value);

});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkweather(searchBox.value);
    }
});


 