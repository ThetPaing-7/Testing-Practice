function caesarCipher(words,shift){
    words = words.split("")
    let cipher = ""
    for(let i = 0; i < words.length; i++){
        let code = words[i].charCodeAt(0)

        if(64 < code && code < 91){
            code = (code - 64 ) + shift 
            code = subtract_extrac(code) + 64
        }else if(96 < code && code   < 123){
            code = (code - 96 )+ shift
            code = subtract_extrac(code) + 96
        }

        cipher += String.fromCharCode(code)
    }

    return cipher

    function subtract_extrac(number){
        if(number > 26){
            return number - 26
        }else{
            return number
        }
    }
}

caesarCipher('Hello, World!', 3)

export{caesarCipher} 