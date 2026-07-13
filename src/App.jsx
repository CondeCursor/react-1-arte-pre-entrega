import { BrowserRouter, Routes, Route } from 'react-router-dom';
// ... tus otros imports (NavBar, ItemListContainer, etc.)
import { Checkout } from './components/Checkout/Checkout'; // <-- 1. Importar el componente

function App() {
  return (
    <BrowserRouter>
      {/* <NavBar /> */}
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/categoria/:idCategoria" element={<ItemListContainer />} />
        <Route path="/item/:idItem" element={<ItemDetailContainer />} />
        
        {/* ... otras rutas ... */}

        {/* 2. Agregar la ruta del Checkout */}
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;