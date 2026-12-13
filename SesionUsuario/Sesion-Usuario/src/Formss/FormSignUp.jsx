
import { DataSignUp } from "../Datas/DataSignUp.jsx"
import { Compans } from '../Datas/Companies.jsx'
import { Subsmts } from './Submits.jsx'

import "../Decorations/FormsStyles.css"

const FormSignUp = ({func}) => {
    return(
        <>
            <form method="GET">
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