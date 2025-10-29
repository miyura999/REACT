import React from "react";
import "../../../../src/App.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Usuarios = () => {
  // Obtener elementos
  const userGuardados = JSON.parse(localStorage.getItem("users")) || [];
  // Manejar el submit del formulario
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    //Validacion de si hay campos vacios
    if (!name || !password) {
      alert("Por favor completa todos los campos");
      return;
    }

    //Traer datos del localStorage

    //Comprobar si hay users con el mismo nombre
    const userExiste = userGuardados.find((u) => u.name === name);

    if (userExiste) {
      alert("El nombre a usar ya existe");
      return;
    }

    //Agregar el nuevo user

    const newUser = { name, password, Auth: false };

    userGuardados.push(newUser);
    localStorage.setItem("users", JSON.stringify(userGuardados));

    alert("Registro exitoso ✅");
    setName("");
    setPassword("");
    e.reset()
  };
  return (
    <>
      <h2>Agregar Nuevo Usuario</h2>

      <form onSubmit={handleRegister} id="userForm" className="modal-form">
        <div className="form-group">
          <label htmlFor="nombre">Name</label>
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            id="nombre"
            name="nombre"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            id="password"
            name="password"
            required
          />
        </div>

        <div className="modal-footer">

          <button type="submit" className="btn-submit">
            Guardar Usuario
          </button>
        </div>
      </form>

      <div className="users-container">
        <div className="users-header">
          <h2>Lista de Usuarios</h2>
        </div>

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              {userGuardados.map((e, i) => (
                <tr>
                  <td>{i + 1}</td>
                  <td>
                    <div className="user-cell">
                      <span className="user-name">{e.name}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
