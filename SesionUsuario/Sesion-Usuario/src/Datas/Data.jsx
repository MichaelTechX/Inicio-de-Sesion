import "../Decorations/IOStyles.css"

const DataSignUp = () => {


    return (
        <>
            <label htmlFor="correo">Correo:
                <input type="email" id='correo' /></label>
            <label htmlFor="contraseña">Contraseña:
                <input type="email" id='contraseña' /></label>
        </>
    )


};


const DataRegister = () => {
    return (
        <>
            <label htmlFor="nombre">Nombre/s:
                <input type="text" id="nombre" /></label>

            <label htmlFor="apellido">Apellido/s:
                <input type="text" id="apellido" /></label>

            <label htmlFor="correo">Correo:
                <input type="email" id='correo' /></label>

            <label htmlFor="contraseña">Contraseña:
                <input type="email" id='contraseña' /></label>

            <label htmlFor="rcontraseña">Repetir Contraseña:
                <input type="email" id='rcontraseña' /></label>

        </>
    )
};


export {
    DataSignUp,
    DataRegister
};




