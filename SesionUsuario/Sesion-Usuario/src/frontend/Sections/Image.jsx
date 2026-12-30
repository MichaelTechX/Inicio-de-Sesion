import { TitleColor } from "./Titulo.jsx"

const TitleImage = ({ img = "", nom1 ="", nom2="", clr1 ="black", clr2="black"}) => {

    return (
        <>
            <section className='imagen'>
                    <TitleColor nombre1={nom1} nombre2={nom2} color1={clr1} color2={clr2} />
                    <img src={img} />
            </section>
        </>
    );


};

export {
    TitleImage,
};



