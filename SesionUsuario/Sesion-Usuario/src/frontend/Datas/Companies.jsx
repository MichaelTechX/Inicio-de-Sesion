import "../Decorations/ButonsStyle.css"

import googleicon from "../assets/icons/google-icon.png"
import appleicon from "../assets/icons/apple-icon.png"
import macicon from "../assets/icons/mac-icon.png"

const Compans = () => {
    return (
        <div className='icons'>
            <button className='btn ico' type="button"><img src={appleicon} /></button>
            <button className='btn ico' type="button"><img src={googleicon} alt="google" /></button>
            <button className='btn ico' type="button"><img src={macicon} /> </button>
        </div>
    )
};


export {
    Compans,
}

