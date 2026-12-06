import {request} from './plantsService.js'
import {calculateDashBoard} from './dashboard.js'
import {renderPlants, getPlantFormData, saveChanges} from './ui.js'
const cardsContainer = document.getElementById('plants_container')


const plantForm = document.getElementById('plant_form');


const data = await request();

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
calculateDashBoard(data.plants)

