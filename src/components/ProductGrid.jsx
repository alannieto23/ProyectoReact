import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  handleOpen,
  favorites,
  handleFavorite,
  handleAddToCart,
}) {
  return (
    <section className="product-grid" id="dynamic-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          handleOpen={handleOpen}
          favorites={favorites}
          handleFavorite={handleFavorite}
          handleAddToCart={handleAddToCart}
        />
      ))}
    </section>
  );
}
