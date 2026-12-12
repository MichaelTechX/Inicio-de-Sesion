import { useState } from 'react';
import { Titulo } from './sections/Titulo.jsx'
import { SignUp } from './Formss/InicioSesion.jsx'
import { Register } from './Formss/Registrarse.jsx'


export function App() {
  const [inAgrees, setInAgrees] = useState(true);
  const handClick = () => {
    setInAgrees(prev => !prev);
  };


  if (inAgrees) {
    return (
      <>
        <SignUp func={handClick}></SignUp>
      </>
    )
  }
  else {
    return (
      <>
        <Register func={handClick}></Register>
      </>
    )
  }
};

