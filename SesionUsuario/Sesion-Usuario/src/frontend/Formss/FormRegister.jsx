
import { DataRegister } from "../Datas/DataRegister.jsx"
import { Compans } from '../Datas/Companies.jsx'
import { Subsmts } from './Submits.jsx'



import "../Decorations/FormsStyles.css"



const FormRegister = ({func}) => {
    return(
        <>
            <form method="GET">
                <DataRegister />
                <Compans />
                <Subsmts func={func} />
            </form>
        </>
    );

}

export {
    FormRegister,
}