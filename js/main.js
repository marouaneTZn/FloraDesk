import {request} from './plantsService.js'
import {renderPlants, getPlantFormData} from './ui.js'
const cardsContainer = document.getElementById('plants_container')


const plantForm = document.getElementById('plant_form');


const data = await request();

plantForm.addEventListener('submit', (event) => {
    event.preventDefault()
    
    const newPlant = getPlantFormData()
    if(!newPlant){
        return
    }
    cardsContainer.innerHTML = "";
    data.plants.push(newPlant)
    renderPlants(data.plants)
    plantForm.reset();


    
});

renderPlants(data.plants)
