
import "../Decorations/ButonsStyle.css"


const Subsmts = ({ func }) => {
    return (
        <div>
            <button className="btn register" type="button" onClick={func}>Registrarse</button>
            <button className="btn signin" type="submit">Ingresar</button>
        </div>
    )
};

const Regts = ({ func }) => {
    return (
        <div>
            <button className="btn signin" type="button" onClick={func}> ::- </button>
            <button className="btn register" type="submit">Registrarse</button>
        </div>
    )
};

export {
    Subsmts,
    Regts,
}
