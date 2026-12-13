import "../Decorations/IOStyles.css"

const DataRegister = () => {
    return (
        <>
            <label htmlFor="nombre">Nombre/s:
                <input type="text" id="nombre" /></label>

            <label htmlFor="apellido">Apellido/s:
                <input type="text" id="apellido" /></label>

            <label htmlFor="correo">Correo:
                <input type="email" id='correo' /></label>

            <label htmlFor="contrasenia">Contraseña:
                <input type="email" id='contrasenia' /></label>

            <label htmlFor="rcontrasenia">Repetir Contraseña:
                <input type="email" id='rcontrasenia' /></label>

        </>
    )
};


export {
    DataRegister,
}

