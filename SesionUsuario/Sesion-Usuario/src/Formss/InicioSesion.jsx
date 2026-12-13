/*
Componente que proporciona un boton directo para el inicio de sesion
*/
import { TitleImage } from "../Sections/Image.jsx"
import { Title } from "../Sections/Titulo.jsx"
import { FormSignUp } from "./FormSignUp.jsx"

import "../Decorations/SessionStyle.css"


import triceraico from "../assets/Logos/TriceraTalk-Logo.png"

const SignUp = ({ func }) => {

    return (
        <>
            <TitleImage img={triceraico} nom1="Ticera" nom2="Talk" clr1='#27ff4b' clr2='#ffc527'/>
            <section className="formulario">
                <Title nombre="Inicio de Sesion" />
                <FormSignUp func={func} />
            </section>
        </>

    )
};

export {
    SignUp,
};
