export default function ProductCard({
  product,
  handleOpen,
  favorites,
  handleFavorite,
  handleAddToCart,
}) {
  const isFavorite = favorites.includes(product.id);
  return (
    <div className="product" onClick={() => handleOpen(product)}>
      <span className="badge">{product.categoria.label}</span>
      <i
        className={"fa fa-heart heart" + (isFavorite ? " active" : "")}
        onClick={(e) => {
          e.stopPropagation();
          handleFavorite(product.id);
        }}
      ></i>
      <img
        src={`./img/${product.categoria.nombre}/${product.img}`}
        alt={product.tipo}
      />
      <p className="product-name">{product.tipo}</p>
      <p>{product.marca}</p>
      <p className="price">{product.precio}€</p>
      <button
        className="add-cart"
        onClick={(e) => {
          e.stopPropagation();
          handleAddToCart(product);
        }}
      >
        Añadir al carrito
      </button>
    </div>
  );
}
