const iconSearch = document.querySelector("#iconSearch");
const textInput = document.querySelector(".textInput");
const todaysDate = document.querySelector(".TodaysDate");
const cityName = document.querySelector(".cityName");
const humudity = document.querySelector(".humudity");
const windSpeed = document.querySelector(".windSpeed");
const contentCont = document.querySelector(".content-cont");
const temperatureNum = document.querySelector(".temperatureNum");
const listItems = document.querySelectorAll("li");


const appid="apiKey";


runEvents();

function runEvents(){
    iconSearch.addEventListener("click",search);

    document.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            search();
        }
    });

}
//1 9 17 25 33
function search(){
    const value=textInput.value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${value}&units=metric&appid=${appid}`)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data);
        makeChanges(data);
    });
    
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${value}&units=metric&appid=${appid}`)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data);
        makeChangesForFiveDays(data);
    });

    
}

function makeChanges(data){
    if(data.name!=undefined){
        const date = new Date();
        const options = { day: 'numeric', month: 'long', weekday: 'long' };
        const formattedDate = date.toLocaleDateString('en-US', options);
        todaysDate.innerHTML=formattedDate;
        cityName.innerHTML=data.name;
        temperatureNum.innerHTML=`${Math.round(data.main.temp)}°C`;
        changeWeatherIcon(data,);
        humudity.innerHTML=`${data.main.humidity} %`;
        windSpeed.innerHTML=`${data.wind.speed} m/s`;
        contentCont.style.display="flex";


    }
    else{
        alert("You entered an invalid city name");

    }
    
}

function changeWeatherIcon(data){
    const iconWeather = document.querySelector("#iconWeather");
    const cod = data.weather[0].icon;
    iconWeather.src=`https://openweathermap.org/img/wn/${cod}@4x.png`;
  
}
//0 8 16 24 32
function makeChangesForFiveDays(data){
    let i=0 ;
    listItems.forEach((li)=>{

        const dateElement = li.querySelector(".liDate");    
        const weatherElement = li.querySelector(".liWeatherSituation");
        const iconElement = li.querySelector(".fiveDayIcon");
        const degreeElement = li.querySelector(".liDegree");

        const dateString = data.list[i].dt_txt; // Verilen tarih stringi
        const date = new Date(dateString); // Stringi Date objesine çevir
        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        const formattedDate = date.toLocaleDateString('en-US', options);
        dateElement.innerHTML=formattedDate;
        weatherElement.innerHTML=data.list[i].weather[0].description;

        const cod = data.list[i].weather[0].icon;
        iconElement.src=`https://openweathermap.org/img/wn/${cod}@4x.png`;
        degreeElement.innerHTML=`${Math.round(data.list[i].main.temp)}°C`;
        
        i+=8;
    })
        


}