let inputsearch=document.querySelector(".inputclass");
async function weathercheck(city){
    let fetchdata= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b35204bc781cdc8435b7a2aeac7873db&units=metric`);
    let data = await fetchdata.json();
    console.log(data);
    document.querySelector(".tmpclass").innerText=data.main.temp + " °C";
    document.querySelector(".cityclass").innerText=data.name;
    document.querySelector(".humidityclass").innerText=data.main.humidity + "%";
    document.querySelector(".windclass").innerText=data.wind.speed + " km/h";
    document.querySelector(".weatherclass").innerText="~   "+data.weather[0].main+"   ~";
}    




document.querySelector(".btnclass").addEventListener('click',()=>{
    weathercheck(inputsearch.value);
})
