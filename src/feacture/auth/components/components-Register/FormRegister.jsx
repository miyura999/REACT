import React from "react";
import { useState  } from "react";
import { useNavigate , Link } from "react-router-dom";

const FormRegister = () => {
    
    //creacion de los useState para el formulario
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate =useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    //Validacion de si hay campos vacios
    if (!name || !password ) {
      alert("Por favor completa todos los campos");
      return;
    }

    //Traer datos del localStorage
    const userGuardados =JSON.parse(localStorage.getItem('users')) || []


    //Comprobar si hay users con el mismo nombre
    const userExiste = userGuardados.find((u) => u.name === name)

    if(userExiste){
        alert("El nombre a usar ya existe")
        return; 
    }

    //Agregar el nuevo user

    const newUser={name  , password , Auth:false  }

    userGuardados.push(newUser)
    localStorage.setItem('users', JSON.stringify(userGuardados))

    alert("Registro exitoso ✅");
    setName("");
    setPassword("");

    navigate('/')
    

  };

  return (
   
    
    <form onSubmit={handleRegister}>
        <h1>Registrate</h1>
      <label htmlFor="name">Name</label>
      <input onChange={(e)=> setName(e.target.value)} id="name" value={name} type="text" />

      <label htmlFor="password">Password</label>
      <input onChange={(e) => setPassword(e.target.value)} id="password" value={password} type="password" />


      <input type="submit" />
    </form>
    
  );
};

export default FormRegister;
