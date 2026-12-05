

export function emailValidate(payload){
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const isValidate = emailRegex.test(payload)
    return isValidate
}

export function passwordValidate(payload){
    const MIN_LENGTH = 6
    if(payload < MIN_LENGTH){
        return false
    }
    return true
}