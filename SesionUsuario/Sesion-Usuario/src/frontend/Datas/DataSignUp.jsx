import "../Decorations/IOStyles.css"

const DataSignUp = () => {


    return (
        <>
            <label htmlFor="correo">Correo:
                <input type="email" id='correo' name="correo" /></label>
            <label htmlFor="contrasenia" >Contrasenia:
                <input type="password" id='contrasenia' name="contrasenia" /></label>
        </>
    )


};


export {
    DataSignUp,

}