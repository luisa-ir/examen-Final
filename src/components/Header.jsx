import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/banner.catalogo.svg';
import { useCarritoStore } from '../store/useCarritoStore.jsx';

function Header() {
   const navigate = useNavigate();
   const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );
  
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) Merca cauca` : 'Merca cauca';
  }, [totalUnidades]);

  return (
    <header className="header">
      <div className="header__marca">
        <img src={logo} alt="Logo de Merca cauca" className="header__logo" />
        <div>
          <h1 className="header__titulo">Merca cauca</h1>
          <p className="header__lema">Tu mercado en línea </p>
        </div>
      </div>

      
      <button
        type="button"
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`Ver carrito, ${totalUnidades} productos`}>
        
        {totalUnidades > 0 && (
          <span className="header__burbuja">{totalUnidades}</span>
        )}
      </button>
    </header>
  );
}

export default Header;
