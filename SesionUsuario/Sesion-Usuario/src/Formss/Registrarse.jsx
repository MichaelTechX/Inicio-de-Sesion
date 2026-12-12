/*
Componente que proporciona un boton directo para el registro de sesion
*/
import { Titulo, Titulo2 } from '../sections/Titulo.jsx'
import { DataSignUp, DataRegister } from "../Datas/Data.jsx"
import { Compans } from '../Datas/Companies.jsx'
import { Regts, Subsmts } from './Submits.jsx'
import "../Decorations/SessionStyle.css"
import "../Decorations/ButonsStyle.css"
import "../Decorations/FormsStyles.css"
import triceraico from "../assets/Logos/TriceraTalk-LogoR.jpeg"


const Register = ({ func }) => {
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
                <Titulo nombre="Registrarse"></Titulo>
                <form onSubmit={enviar} method="GET">
                    <DataRegister></DataRegister>
                    <Regts func={func}></Regts>
                </form>
            </section>
        </>

    )
};



export {
    Register
};













