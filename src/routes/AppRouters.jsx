import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from '../feacture/auth/pages/Login';
import Register from '../feacture/auth/pages/Register';
import Aside from '../feacture/dashboard/layout/Aside';
import { Usuarios } from '../feacture/dashboard/pages/usuarios';
import Productos from '../feacture/dashboard/pages/productos';

const AppRouters = () => {
  return (
    <BrowserRouter>
        <Routes>

            <Route path='/' element={<Login/>} />

            <Route path='Register' element={<Register />} />

            <Route path='/dashboard' element={<Aside />}>
              <Route path='Usuarios' element={<Usuarios />} />
              <Route path='Productos' element={<Productos /> } /> 
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default AppRouters