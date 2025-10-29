import React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import '../../../../App.css'

const FormLogin = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (name == "" || password == "") {
      alert("Campos vacio rellenalos");
      return;
    }
    //Traer datos del localStorage
    const userGuardados = JSON.parse(localStorage.getItem("users")) || [];
    //forma en que davila me lo explico
    const student = userGuardados.find(
      (u) => u.name === name && u.password === password
    );

    if (!student){
        alert("Datos invalidos")
        return;
    } 

    student.Auth = true;

    localStorage.setItem("users", JSON.stringify(userGuardados));

     navigate("/dashboard/Usuarios");

    //forma en la qu eyo lo elaboore
    // const isvalidStudent =userGuardados.find((u) => u.name === name && u.password === password && u.rol ==="estudiante")

    // const isvalidAdmin =userGuardados.find((e) => e.name === name && e.password === password && e.rol ==="Admin")

    // if(isvalidAdmin){
    //   navigate('/dashboard/Inicio')
    // }
    // if(isvalidStudent){
    //   navigate('/Students/Inicio')
    // }
  };

  return (
    <>
      <form onSubmit={handleLogin}>
        <h1>Inicia Sesion</h1>
        <label htmlFor="name">Name</label>
        <input onChange={(e) => setName(e.target.value)} type="text" />
        <br />
        <label htmlFor="password">Password</label>
        <input onChange={(e) => setPassword(e.target.value)} type="password" />
        <br />
        <input type="submit" />
      </form>

      <Link to="/Register">Crear cuenta</Link>
    </>
  );
};

export default FormLogin;
