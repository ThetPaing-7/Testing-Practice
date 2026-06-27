import { capitalize } from "./capitalize.js";


test('Hello should be HELLOW',()=>{
    expect(capitalize("Hello")).toBe("HELLO")
})