


export function calculateDashBoard(plants){
    const items = plants.length
    
    const totalUnits = plants.reduce((total, plant) => {
        return total + plant.quantity
    }, 0)

    

    const totalStockValue = plants.reduce((total, plant) => {
        return total + plant.price
    }, 0)

    return [
        items,
        totalUnits,
        totalStockValue
    ]
}

