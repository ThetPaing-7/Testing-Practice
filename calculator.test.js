import { calculator } from "./calculator.js";

test("Add: 1 + 2 = 3",()=>{
    expect(calculator.add(1,2)).toBe(3)
})


test("Subract: 5 - 3 = 2",()=>{
    expect(calculator.subtract(5,3)).toBe(2)
})


test("Divide: 3 / 2 = 1.5", ()=>{
    expect(calculator.divide(3,2)).toBe(1.5)
})



test("Multiply: 3 * 8 = 24", ()=>{
    expect(calculator.multiply(3,8)).toBe(24)
})
