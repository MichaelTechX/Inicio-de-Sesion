/*
Componente que proporciona un boton directo para el registro de sesion
*/
import { TitleImage } from "../Sections/Image.jsx"
import { Title } from '../Sections/Titulo.jsx'
import { FormRegister } from "./FormRegister.jsx"

import "../Decorations/SessionStyle.css"
import triceraico from "../assets/Logos/TriceraTalk-LogoR.jpeg"


const Register = ({ func }) => {
    

    return (
        <>
            <TitleImage img={triceraico} nom1="Ticera" nom2="Talk" clr1='#27ff4b' clr2='#ffc527'/>
            <section className="formulario">
                <Title nombre="Registrarse" />
                <FormRegister func={func}/>
            </section>
        </>

    )
};

export {
    Register
};













