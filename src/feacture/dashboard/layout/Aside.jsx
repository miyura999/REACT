import React from "react";
import { Link, Navigate, NavLink, Outlet  ,useNavigate} from "react-router-dom";
import "../../../../src/App.css";

const Aside= () => {
  const navigate=useNavigate()
  const userGuardados = JSON.parse(localStorage.getItem("users")) || [];

  const isAuth = userGuardados.find(
    (u) => u.Auth === true 
  );

  const cerrarSesion = () => {
    const cambioAuth = userGuardados.map(user => {
      return {...user, Auth: false}
    })

    localStorage.setItem('users', JSON.stringify(cambioAuth))

    navigate('/')
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Dashboard </h2>
        <nav>
          <ul>
            <li>
              <NavLink to="/dashboard/Usuarios">Usuarios</NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/Productos">Productos</NavLink>
            </li>

            <br />
            <li>
              <NavLink onClick={cerrarSesion}>Cerrar sesion</NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="content">
        {/* 👇 Aquí se renderizarán las páginas hijas */}
        {isAuth ? <Outlet /> : <Navigate to="/" />}
      </main>
    </div>
  );
};

export default Aside;
