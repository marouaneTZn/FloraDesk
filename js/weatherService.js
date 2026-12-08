
export async function getCityCoordinates(city) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
        const cityInfos = await response.json()
        if (!cityInfos.results || cityInfos.results.length === 0) {
            console.log("City not found");
            return;
        }

        return cityInfos
    } catch (error) {
        console.error(error);
    }

}




export async function getWeather(latitude, longitude){
    try{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
        const data = await response.json()
        
        return [
            data.current.temperature_2m,
            data.current.wind_speed_10m,
            data.current.precipitation
        ]
    }
    catch (error){
        console.error("Weather request failed:", error);
    }
}




//https://api.open-meteo.com/v1/forecast?latitude=30.42&longitude=-9.6&current=temperature_2m,precipitation,wind_speed_10m