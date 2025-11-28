import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";

describe('FormUsuario componente', () => {

    let textField;
    let button;
    let cabecera;
    beforeEach(() => {
        render(<FormUsuario />); 
         button = screen.getByRole('button', { name: "Submit" });
         textField = screen.getByRole('textbox', { name: "Nombre" });
        cabecera = screen.getByRole("heading",{level:2})
    });

    it('el boton se encuentra en el documento', () => {
        //comprobamos si la <button> está en nuestro documento
        expect(button).toBeInTheDocument();
    });
    
    it('el texto se renderiza', () => {
        expect(textField).toBeInTheDocument();
    });
    
    it('comprobar si la cabecera es h2', async () => {
        expect(cabecera).toBeInTheDocument({
        });
    });
    it("Comprobar si borra el boton", async()=> {
        const user = userEvent.setup();
        await user.type(textField, 'David');
        expect(textField).toHaveValue('David');
        await user.click(button);
        expect(textField).toHaveValue('');

    })
});