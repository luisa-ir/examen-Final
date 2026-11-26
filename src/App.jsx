import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layout/layout.jsx';
import Inicio from './pages/inicio.jsx';
import SectionCatalogo from './pages/SectionCatalogo.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductoAxios.jsx';
import SectionCompras from './pages/SectionCompras.jsx';
import Carrito from './pages/carrito.jsx';
import Resumen from './pages/Resumen.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<SectionCatalogo />}>
            <Route index element={<ProductosFetch />} />
            <Route path="axios" element={<ProductosAxios />} />
          </Route>
          <Route path="/compras" element={<SectionCompras />}>
            <Route index element={<Carrito />} />
            <Route path="resumen" element={<Resumen />} />
          </Route>
          <Route path="/vitrina" element={<Navigate to="/catalogo" replace />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
