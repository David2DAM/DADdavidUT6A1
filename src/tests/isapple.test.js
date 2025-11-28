import isapple from "../helper/isapple";

describe('isapple', () => {
    it('debe retornar un boolean ', () =>
        {  
            const result = isapple("manzana");
            expect(typeof result).toBe("boolean")
        })

    it('debe retornar un número ', () =>
        {  
            const result = isapple("manzana");
            expect( result).toBe(true)
        })

    it('debe retornar un número ', () =>
        {  
            const result = isapple("zanaman");
            expect( result).toBe(false)
        })                
})