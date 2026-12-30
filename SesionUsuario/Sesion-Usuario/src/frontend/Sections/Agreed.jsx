import { useState } from 'react';
import { Title } from '../sections/Titulo.jsx'
import { SignUp } from '../Formss/InicioSesion.jsx'
import { Register } from '../Formss/Registrarse.jsx'

const Agreed = () => {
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
    Agreed,
};


