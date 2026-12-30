import { useState } from "react"
import { DataSignUp } from "../Datas/DataSignUp.jsx"
import { Compans } from '../Datas/Companies.jsx'
import { Subsmts } from './Submits.jsx'
import { sendSignUp } from "../../backend/scripts/obtData.js"


import "../Decorations/FormsStyles.css"

/* Nota: Realizar pruebas de envio de informacion de formularios */


const FormSignUp = ({ func }) => {

    return (
        <>
            <form onSubmit={sendSignUp} method="GET">
                <DataSignUp />
                <Compans />
                <Subsmts func={func} />
            </form>
        </>
    );

}


export {
    FormSignUp,
}