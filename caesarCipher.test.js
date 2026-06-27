import { caesarCipher, caesarCipher as  ceaser } from "./caesarCipher.js";


test("Test00: caesarCipher('xyz', 3) return \"abc\"",()=>{
    expect(caesarCipher("xyz",3)).toBe("abc")
})


test("Test01: caesarCipher('Hello, World!', 3) return \"Khoor, Zruog!\"",()=>{
    expect(caesarCipher('Hello, World!', 3)).toBe("Khoor, Zruog!")
})


test("Test01: caesarCipher('HeLLo', 3) return \"KhOOr\"",()=>{
    expect(caesarCipher("HeLLo",3)).toBe("KhOOr")
})
