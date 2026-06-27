import { reverseString } from "./reversestring.js";

test("Asdf should equal fdsA",()=>{
    expect(reverseString("Asdf")).toBe("fdsA")
})