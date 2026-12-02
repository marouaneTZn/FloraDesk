import {request} from './plantsService.js'
import {renderPlants} from './ui.js'

const data = await request();



renderPlants(data.plants)
