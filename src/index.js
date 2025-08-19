let searchLocation = document.getElementById("searchLocation").value;
let searchButton = document.getElementById("searchButton");
let weatherForm = document.getElementById("weather");
let display = document.getElementById("display");

searchButton.addEventListener("mousedown", getWeather)

async function getWeather() { 
   try {
      let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchLocation}?key=TW8J8QYFFA2CRVGUKF7DHAKUN`);
      let data = await response.json()
      await console.log(data)
         display.innerHTML=""
         display.innerHTML=`
         <h2>${data.address}</h2>
         <p>Currently at ${data.currentConditions.datetime} ${data.description}</p>
         <p>Temperature: ${data.currentConditions.temp}&deg;F - Feels Like: ${data.currentConditions.feelslike}&deg;F</p>
         <p>Humidity: ${data.currentConditions.humidity}%</p>
         <div class="alert"><p>Alert: ${data.alerts[0].description} from ${data.alerts[0].onset} until ${data.alerts[0].ends}</p>
         <p><a href="${data.alerts[0].link}" target="_blank">${data.alerts[0].link}</a></p></div>`
   } catch(error) {console.error('Error:', error)}
      
   }