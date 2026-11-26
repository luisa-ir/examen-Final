import { useNavigate } from 'react-router-dom';
import bannerProductos from '../assets/banner-productos.svg';
import bannerCompras from '../assets/banner-compras.svg';
//import React from 'react'

function inicio() {
    const navigate= useNavigate();
    return(
        <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a Merca Cauca</h2>
      <p className="inicio__texto">encontraras los mejores productos agrégalos a tu carrito y revisa el resumen de tu compra.
      </p>

      <div className="inicio__cards">
        <article className="tarjeta-inicio">
          <img src={bannerProductos} alt="Vista previa de los productos" />
          <h3>productos</h3>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/productos')}
          >
            Ver productos
          </button>
        </article>

        <article className="tarjeta-inicio">
          <img src={bannerCompras} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ir al carrito
          </button>
        </article>
      </div>
    </div>
  );
}

export default inicio;

