import {nameValidation, quantityValidation, priceValidation, imageValidation} from './validation.js'
import {calculateDashBoard} from './dashboard.js'




const Temperature =document.getElementById('theTemperature')
const windSpeed =document.getElementById('theWindSpeed')
const precipitation =document.getElementById('thePrecipitation')


const itemsNumber = document.getElementById("itemsNumber")
const totalUnitss = document.getElementById("totalUnitss")
const inventoryValue = document.getElementById("inventoryValue")



const cardsContainer = document.getElementById('plants_container')
const addPlantBtn = document.getElementById('open_plant_modal')
const plantModal = document.getElementById('plant_modal')
const close_plant_modal = document.getElementById('close_plant_modal')

//hado l modals infos =>>

const plantName = document.getElementById('plant_name')
const scientificName = document.getElementById('scientific_name')
const category = document.getElementById('plant_category')
const exposition = document.getElementById('plant_exposition')
const watering = document.getElementById('plant_watering')
const quantity = document.getElementById('plant_quantity')
const price = document.getElementById('plant_price')
const image = document.getElementById('plant_image')

let selectedPlantId = null

close_plant_modal.addEventListener('click', () => {
    plantModal.classList.add("hidden")
    plantModal.classList.remove("flex")
})

addPlantBtn.addEventListener('click', () => {
    
    plantModal.classList.remove("hidden")
    plantModal.classList.add('flex')


})


export function sortPlants(plants, sortType){
    
    
    if(sortType === "A-Z"){
        const sorted = plants.sort((a, b) => a.name.localeCompare(b.name))
        return sorted
    }
    else if(sortType === "Z-A"){
        const sorted = plants.sort((a, b) => b.name.localeCompare(a.name))
        return sorted
    }
    else if(sortType === "Price (Low to High)"){
        const sorted = plants.sort((a, b) => a.price - b.price)
        return sorted
    }
    else if(sortType === "High to Low"){
        const sorted = plants.sort((a, b) => b.price - a.price)
        return sorted
    }
    else if(sortType === "Stock Quantity"){
        const sorted = plants.sort((a, b) => a.quantity - b.quantity)
        return sorted
    }
    else{
        return plants
    }

}

export function filterPlantsByCategory(plants, category){
    
    if(category === "All Categories"){
        return plants;
    }
    
    return plants.filter(plant => {
        return plant.category === category 
    })
}


export function searchPlants(plants, searchTerm){

    return plants.filter(plant => {
       return plant.name.toLowerCase().includes(searchTerm.toLowerCase())
    })
}


export function showWeatherInfos(weatherInfos) {
    Temperature.textContent = `${weatherInfos[0]}°`;
    windSpeed.textContent = `${weatherInfos[1]} km/h`;
    precipitation.textContent = `${weatherInfos[2]} mm`;
}




export function getPlantFormData(){

    const imageIsValid = imageValidation(image.value)
    if(!imageIsValid){
        return null
    }

    const isPriceValid = priceValidation(price.value)
    if(!isPriceValid){
        return null;
    }


    const isNameValid = nameValidation(plantName.value)
    if(!isNameValid){
        return null;
    }

    const isQuantityValid = quantityValidation(quantity.value)
    if(!isQuantityValid){
        return null;
    }
    

    const newPlant = {
        id: crypto.randomUUID(),
        name: plantName.value ,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value
    }

    return newPlant
}

export function renderPlants(plants){
    
    plants.forEach((plant) => {
        const card = document.createElement('article')
        card.classList.add("theCard", "bg-white", "p-2", "border", "hover:scale-105", "border-gray-200", "transition", "shadow-xl", "rounded-xl", "overflow-hidden","hover:scale-110")


        const image = document.createElement('img')
        image.alt = "Plant";
        image.src = plant.image
        image.classList.add("w-full", "h-44", "rounded-lg", "mb-3", "object-cover", "shadow-xl", "transition", "hover:scale-105")

        const span = document.createElement('span')
        span.textContent = plant.category
        span.classList.add("text-xs",  "bg-green-100", "text-green-700", "px-3", "py-1", "rounded-full")

        const h3 = document.createElement('h3')
        h3.textContent = plant.name
        h3.classList.add("font-bold", "text-lg",  "mt-3")

        const p = document.createElement('p')
        p.textContent = plant.scientificName
        p.classList.add("text-sm", "text-gray-500", "italic")

        const div1 = document.createElement('div')
        div1.classList.add("flex", "justify-between", "items-center", "mt-4")
        
        const span2 = document.createElement('span')
        span2.textContent = "Stock:  " + plant.quantity
        span2.classList.add("text-sm")
        
        const warningBadge = document.createElement('p')
        if(plant.quantity > 5){
            warningBadge.classList.add(
                                        "text-sm",
                                        "bg-green-100",
                                        "text-green-700",
                                        "px-3",
                                        "py-1",
                                        "rounded-full",
                                        "font-medium"
                                    )
            warningBadge.textContent = "Stock available"
            
        }
        else{

            warningBadge.classList.add(
                                        "text-sm",
                                        "bg-red-100",
                                        "text-red-700",
                                        "px-3",
                                        "py-1",
                                        "rounded-full",
                                        "font-medium"
                                    )
            warningBadge.textContent = "Critical stock"
        }

        const span3 = document.createElement('span')
        span3.textContent = "price: " + plant.price
        span3.classList.add('font-bold')

        div1.append(span2, warningBadge, span3)

        const div2 = document.createElement('div')
        div2.classList.add("flex", "gap-2", "mt-4")
        
        const btn1 = document.createElement('button')
        btn1.classList.add("flex-1", "border", "border-green-700", "text-green-700", "py-2", "hover:text-white", "hover:bg-green-700", "rounded-lg", "transition")
        btn1.textContent = "Edit"  
        btn1.addEventListener("click", () => {
            editPlant(plant.id, plants)
        })


        const btn2 = document.createElement('button')
        btn2.classList.add("flex-1", "border", "border-red-1000", "text-green-700", "py-2", "rounded-lg", "hover:bg-red-700", "hover:text-white", "rounded-lg", "transition") 
        btn2.textContent = "Delete"
        btn2.addEventListener("click", () => {
            deletePlant(plant.id, plants)
        })

        div2.append(btn1, btn2)

        card.append(image, span, h3, p, div1, div2)
        cardsContainer.appendChild(card)

    })
    

    itemsNumber.textContent = calculateDashBoard(plants)[0]
    totalUnitss.textContent = calculateDashBoard(plants)[1]
    inventoryValue.textContent = `${calculateDashBoard(plants)[2]} DH`
}


 function editPlant(id, plants){
    
    selectedPlantId = id

    const selectedPlant = plants.find(plant => plant.id === id)


    plantName.value = selectedPlant.name
    scientificName.value = selectedPlant.scientificName
    category.value = selectedPlant.category
    exposition.value = selectedPlant.exposition
    watering.value = selectedPlant.watering
    quantity.value = selectedPlant.quantity
    price.value = selectedPlant.price
    image.value = selectedPlant.image
    
    
    plantModal.classList.remove("hidden");
    plantModal.classList.add("flex");

    
    
}



export function saveChanges(plants, updatedPlant){
    
   
  

    const selectedPlant = plants.find(
        plant => plant.id === selectedPlantId
    )

    if (!selectedPlant) return false
    
    selectedPlant.name = updatedPlant.name
    selectedPlant.scientificName = updatedPlant.scientificName
    selectedPlant.category = updatedPlant.category
    selectedPlant.exposition = updatedPlant.exposition
    selectedPlant.watering = updatedPlant.watering
    selectedPlant.quantity = updatedPlant.quantity
    selectedPlant.price = updatedPlant.price
    selectedPlant.image = updatedPlant.image

    selectedPlantId = null

    return true
}


function deletePlant(id, plants){

    const isConfirmed = confirm("Are you sure you want to delete this item?")

    if(!isConfirmed){
        return
    }

    const index = plants.findIndex(plant => plant.id === id)

    if(index !== -1){
        plants.splice(index, 1)
    }

    cardsContainer.innerHTML = ""
    renderPlants(plants)
    itemsNumber.textContent = calculateDashBoard(plants)[0]
    totalUnitss.textContent = calculateDashBoard(plants)[1]
    inventoryValue.textContent = `${calculateDashBoard(plants)[2]} DH`
}

