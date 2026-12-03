const validaNameError = document.getElementById("nameErrorMessage")
const validQuantityError = document.getElementById("quantityErrorMessage")


export function quantityValidation(quantity){
   console.log(quantity);
   
    let quantityRegex = /^\d+$/;

    if (!quantityRegex.test(quantity) || quantity < 0){
        validQuantityError.classList.remove("hidden")
        console.log(quantity);
        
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


