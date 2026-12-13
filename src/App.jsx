import "./App.css";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Hero from "./components/Hero";
import Promo from "./components/Promo";
import Beneficios from "./components/Beneficios";
import ProductGrid from "./components/ProductGrid";
import { useEffect, useState } from "react";
import { useImmer } from "use-immer";
import ProductModal from "./components/ProductModal";
import { filterCharacters } from "./functions/filter";
import CartModal from "./components/CartModal";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setselectedProducts] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [favorites, setFavorites] = useImmer(
    () => JSON.parse(localStorage.getItem("favorites")) || [],
  );

  const [cartItems, setCartItems] = useImmer(
    () => JSON.parse(localStorage.getItem("cart")) || [],
  );

  function handleClearCart() {
    setCartItems([]);
  }

  function handleRemoveFromCart(id) {
    setCartItems((draft) => {
      const index = draft.findIndex((item) => item.id === id);
      if (index !== -1) {
        draft.splice(index, 1);
      }
    });
  }
  function handleAddToCart(product) {
    setCartItems((draft) => {
      const item = draft.find((item) => item.id === product.id);
      if (item) {
        item.quantity += 1;
      } else {
        draft.push({
          id: product.id,
          name: product.tipo,
          price: product.precio,
          img: product.img,
          categoria: product.categoria.nombre,
          quantity: 1,
        });
      }
    });
    handleCartModalOpen();
  }

  function handleFavorite(productId) {
    setFavorites((draft) => {
      const index = draft.indexOf(productId);
      if (index === -1) {
        draft.push(productId);
      } else {
        draft.splice(index, 1);
      }
    });
  }

  function handleCartModalOpen() {
    setModalOpen(true);
  }
  function handleCartModalClose() {
    setModalOpen(false);
  }
  function handleOpen(product) {
    setselectedProducts(product);
  }
  function handleClose() {
    setselectedProducts(null);
  }
  const filterText = filterCharacters(search, products);
  const filteredProducts =
    category === null
      ? filterText
      : filterText.filter((product) => product.categoria.id === category);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    fetch("data/productos.json")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.productos);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <div className="App">
      <Header
        search={search}
        setSearch={setSearch}
        favorites={favorites}
        handleCartModalOpen={handleCartModalOpen}
      />
      <Menu setCategory={setCategory} />
      <CartModal
        modalOpen={modalOpen}
        handleCartModalClose={handleCartModalClose}
        cartItems={cartItems}
        handleClearCart={handleClearCart}
        handleRemoveFromCart={handleRemoveFromCart}
      />
      <Hero />
      <ProductGrid
        products={filteredProducts}
        handleOpen={handleOpen}
        favorites={favorites}
        handleFavorite={handleFavorite}
        handleAddToCart={handleAddToCart}
      />
      {selectedProducts && (
        <ProductModal product={selectedProducts} handleClose={handleClose} />
      )}
      <Promo />
      <Beneficios />
    </div>
  );
}

export default App;
