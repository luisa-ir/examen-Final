import { useNavigate, useLocation } from 'react-router-dom';


const BOTONES = [
    { texto: 'Inicio', ruta: '/', exacta: true },
    { texto: 'Vitrina',ruta: '/vitrina', exacta: false },
    { texto: 'Carrito', ruta: '/compras', exacta: true },
    { texto: 'Resumen',ruta: '/compras/resumen', exacta: true },
];

function Navbar() {
    //CAMBIAR RUTA
  const navigate = useNavigate(); 
  const { pathname } = useLocation(); 

  // BOTTON activo
  const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

  return (
    <nav className="navbar" aria-label="Navegación principal">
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
