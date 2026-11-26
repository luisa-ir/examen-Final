//import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';

    const BOTONES = [
        {texto 'Inicio' ruta '/' exacta:true };
        {texto 'Vitrina' ruta '/Vitrina' exacta:true };
        {texto 'Mi canasta' ruta '/Mi canasta' exacta:false };
        {texto 'Mi pedido' ruta '/Mi pedido' exacta:true };
    ];

    function Navbar() {
        const navigate = useNavigate(); 
        const { pathname } = useLocation();

        const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

  return (
    <nav className="navbar" aria-label="PRINCIPAL">
      {BOTONES.map((boton) => (
        <button
          key={boton.ruta}
          type="button"
          className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
          onClick={() => navigate(boton.ruta)}
        >
          <span aria-hidden="true">{boton.icono}</span> {boton.texto}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;


         







  











