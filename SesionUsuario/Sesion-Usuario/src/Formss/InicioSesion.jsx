/*
Componente que proporciona un boton directo para el inicio de sesion
*/
import { Titulo, Titulo2 } from '../sections/Titulo.jsx'
import { DataSignUp } from "../Datas/Data.jsx"
import { Compans } from '../Datas/Companies.jsx'
import { Subsmts } from './Submits.jsx'
import "../Decorations/SessionStyle.css"
import "../Decorations/ButonsStyle.css"
import "../Decorations/FormsStyles.css"
import triceraico from "../assets/Logos/TriceraTalk-Logo.png"

const SignUp = ({ func }) => {
    const enviar = (event) => {
        event.preventDefault();

        console.log("Formulario enviado");
    };

    return (
        <>
            <section className='imagen'>
                <Titulo2 nombre1='Tricera' nombre2="Talk" color1='#27ff4b' color2='#ffc527' />
                <img src={triceraico} />
            </section>

            <section className="formulario">
                <Titulo nombre="Inicio de Sesion"></Titulo>
                <form onSubmit={enviar} method="GET">
                    <DataSignUp />
                    <Compans />
                    <Subsmts func={func} />
                </form>
            </section>
        </>

    )
};



export {
    SignUp
};













