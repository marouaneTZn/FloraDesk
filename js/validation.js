const validaNameError = document.getElementById("nameErrorMessage")
const validQuantityError = document.getElementById("quantityErrorMessage")
const validPriceError = document.getElementById('priceErrorMessage')
const validImageError = document.getElementById('imageErrorMessage')


export function imageValidation(image){
    const imageUrlRegex = /^https?:\/\/[^\s]+\.[^\s]+$/i;
    if(!imageUrlRegex.test(image)){
        validImageError.classList.remove("hidden")
        return false
    }
    else{
        validImageError.classList.add("hidden")
    }
    return true
}


export function priceValidation(price){
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    if(!priceRegex.test(price) || price <= 0){
        validPriceError.classList.remove("hidden")
        return false
    }

    else{
        validPriceError.classList.add("hidden")
    }
    return true;
}


export function quantityValidation(quantity){
   
    let quantityRegex = /^\d+$/;

    if (!quantityRegex.test(quantity) || quantity < 0){
        validQuantityError.classList.remove("hidden")
        
        
        return false
    }
    else{
        validQuantityError.classList.add("hidden")
    }
    return true
}


export function nameValidation(name){
    let nameRegex =  /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .'-]{1,49}$/;
    
    if(typeof name != "string" || !nameRegex.test(name.trim())){
        
        validaNameError.classList.remove("hidden")
        return false
    }
    else{
        validaNameError.classList.add("hidden")
    }
    return true;
}

