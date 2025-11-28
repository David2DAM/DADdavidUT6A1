import divide from '../helper/divide'


describe('divide', () => {
    it('debe retornar un número ', () =>
        {  
            const result = divide(2,3);
            expect(typeof result).toBe('number')
        })
    
    it('debe retornar null si algún sumando no es un número', () =>
        {   
            const result = divide('hola',3);
            expect(result).toBe(null)
        })
    it('comprobar que realiza la división de 10 y 2', () => 
        {
            const result = divide(10,2);
            expect(result).toBe(5);
        })
    it('comprobar que realiza la división de 10 y 4', () => 
        {
            const result = divide(10,4);
            expect(result).toBe(2.5);
        })

    it('comprobar que la división de cualquier número y 0 te devuelve null', () => 
        {
            const result = divide(10,0);
            expect(result).toBe(null);
        })
});