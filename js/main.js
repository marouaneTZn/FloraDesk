import {request} from './plantsService.js'
import {renderPlants, getPlantFormData, saveChanges, showWeatherInfos, searchPlants} from './ui.js'
import {getWeather, getCityCoordinates} from './weatherService.js'

const searchInput = document.getElementById("search_input")


const cardsContainer = document.getElementById('plants_container')


const plantForm = document.getElementById('plant_form');

const cityValue = document.getElementById("cityValues")




const data = await request();


searchInput.addEventListener("input", () => {
    const filteredPlants = searchPlants(data.plants, searchInput.value.toLowerCase())
    console.log(filteredPlants)

    cardsContainer.innerHTML = ""
    renderPlants(filteredPlants)
})



plantForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const newPlant = getPlantFormData()

    if (!newPlant) {
        return
    }

    const isUpdated = saveChanges(data.plants, newPlant)

    if (!isUpdated) {
        data.plants.push(newPlant)
    }

    cardsContainer.innerHTML = ""
    renderPlants(data.plants)

    plantForm.reset()
})

renderPlants(data.plants)

async function updateWeather() {
    const cityInfos = await getCityCoordinates(cityValue.value)

    if (!cityInfos) return

    const latitude = cityInfos.results[0].latitude
    const longitude = cityInfos.results[0].longitude

    const weatherInfos = await getWeather(latitude, longitude)

    if (weatherInfos) {
        showWeatherInfos(weatherInfos)
    }
}



cityValue.addEventListener("change", updateWeather)