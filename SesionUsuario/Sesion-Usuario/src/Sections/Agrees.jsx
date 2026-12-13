import { useState } from 'react';
import { Titulo } from '../sections/Titulo.jsx'
import { SignUp } from '../Formss/InicioSesion.jsx'
import { Register } from '../Formss/Registrarse.jsx'

const Agrees = () => {
  const [inAgrees, setInAgrees] = useState(true);
  const handClick = () => {
    setInAgrees(prev => !prev);
  };

  return (
    <>
      { inAgrees ? <SignUp func={handClick} /> : <Register func={handClick} /> }
    </>

  );

};


export {
    Agrees,
};


