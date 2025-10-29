import React from "react";
import "../../../../src/App.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


const Productos = () => {
const productosGuardados = JSON.parse(localStorage.getItem("productos")) || [];
  // Manejar el submit del formulario
  const [name, setName] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    //Validacion de si hay campos vacios
    if (!name || !descripcion) {
      alert("Por favor completa todos los campos");
      return;
    }

    const userExiste = productosGuardados.find((u) => u.name === name);

    if (userExiste) {
      alert("El nombre a usar ya existe");
      return;
    }

    //Agregar el nuevo producto

    const newUser = { name, descripcion};

    productosGuardados.push(newUser);
    localStorage.setItem("productos", JSON.stringify(productosGuardados));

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
          <label htmlFor="text">Descripcion</label>
          <input
            onChange={(e) => setDescripcion(e.target.value)}
            type="text"
            id="descripcion"
            name="descripcion"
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
                <th>Producto</th>
                <th>Descripcion</th>
              </tr>
            </thead>
            <tbody>
              {productosGuardados.map((e, i) => (
                <tr>
                  <td>{i + 1}</td>
                  <td>
                    <div className="user-cell">
                      <span className="user-name">{e.name}</span>
                    </div>

                  </td>
                  <td>
                                        <div className="user-cell">
                      <span className="user-name">{e.descripcion}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Productos