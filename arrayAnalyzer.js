function analyzeArray(array_inputs){
    return{
        "average": array_inputs.reduce((cur,value)=>cur + value,0) / array_inputs.length,
        "min": Math.min(...array_inputs),
        "max": Math.max(...array_inputs),
        "length":array_inputs.length
    }
}

export{analyzeArray} 
analyzeArray([1,8,3,4,2,6])