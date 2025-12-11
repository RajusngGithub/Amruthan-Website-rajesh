import { BrowserRouter, Routes, Route } from "react-router-dom";
import Store from "./pages/Store";
import ProductDetails from "./pages/ProductDetails";
import IngredientPage from "./pages/IngredientPage";
import Layout from "./layouts/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Store />} />
          <Route path="/store" element={<Store />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/ingredient/:id" element={<IngredientPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
