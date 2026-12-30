/*

Componente que proporciona la estructura de un titulo muestra el nombre 
que decida pasarse como parametro

*/


const Title = ({ nombre = "" }) => {
    return (
        <h1> {nombre} </h1>
    )
};

const TitleColor = ({ nombre1 = "", nombre2 = "", color1 = "black", color2 = "black" }) => {
    const stle1 = { color: color1 };
    const stle2 = { color: color2 };
    return (
        <h1> <span style={stle1}>{nombre1}</span> <span style={stle2}>{nombre2}</span></h1>
    )
};

export {
    Title,
    TitleColor,
}


