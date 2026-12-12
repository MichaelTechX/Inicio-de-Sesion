import "../Decorations/ButonsStyle.css"

import googleicon from "../assets/icons/google-icon.png"
import appleicon from "../assets/icons/apple-icon.png"
import macicon from "../assets/icons/mac-icon.png"

const Compans = () => {
    return (
        <div className='icons'>
            <button className='btn ico'><img src={googleicon} alt="google" /></button>
            <button className='btn ico'><img src={macicon} /> </button>
            <button className='btn ico'><img src={appleicon} /></button>
        </div>
    )
};


export {
    Compans,
}

