// src/routes/AppRouter.js
import React from 'react';

import { Routes, Route, Link} from 'react-router-dom';
import CanchasTabla from '../componentes/tablaCanchas';
import ReservasTabla from '../componentes/tablaReservas';
import CanchaForm from '../componentes/formularioCancha';
import ReservaForm from '../componentes/formularioReserva';
import 'bootstrap/dist/css/bootstrap.css';
import '../estilos/routerEstilo.css';

const AppRouter = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <div className="michicanchas"><a className="navbar-brand" href="#">Michicanchas!</a></div>          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/canchas">Canchas</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/reservas">Reservas</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/canchas" element={<CanchasTabla />} />
        <Route path="/cancha/:id" element={<CanchaForm />} />
        <Route path="/cancha" element={<CanchaForm />} />
        <Route path="/reservas" element={<ReservasTabla />} />
        <Route path="/reserva/:id" element={<ReservaForm />} />
        <Route path="/reserva" element={<ReservaForm />} />
      </Routes>
    </div>

  );
};

export default AppRouter;
