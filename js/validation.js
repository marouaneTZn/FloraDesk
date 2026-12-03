const validaNameError = document.getElementById("nameErrorMessage")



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
