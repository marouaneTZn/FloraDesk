import {request} from './plantsService.js'
import {renderPlants, getPlantFormData, saveChanges, showWeatherInfos, searchPlants, filterPlantsByCategory, sortPlants} from './ui.js'
import {getWeather, getCityCoordinates} from './weatherService.js'


const sortSelect = document.getElementById("sort_select")
const searchInput = document.getElementById("search_input")
const categoryFilter = document.getElementById("category_filter")


const cardsContainer = document.getElementById('plants_container')


const plantForm = document.getElementById('plant_form');

const cityValue = document.getElementById("cityValues")




const data = await request();

sortSelect.addEventListener("change", () => {
    const sortedPlants = sortPlants(data.plants, sortSelect.value)

    cardsContainer.innerHTML = ""
    renderPlants(sortedPlants)
})

categoryFilter.addEventListener("change", () => {
    const categoryPlants = filterPlantsByCategory(data.plants, categoryFilter.value)

    const filteredPlants = searchPlants(categoryPlants, searchInput.value.toLowerCase())

    cardsContainer.innerHTML = ""
    renderPlants(filteredPlants)
})


searchInput.addEventListener("input", () => {
    const categoryPlants = filterPlantsByCategory(data.plants, categoryFilter.value)

    const filteredPlants = searchPlants(categoryPlants, searchInput.value.toLowerCase())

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