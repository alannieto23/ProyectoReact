export default function ProductModal({ product, handleClose }) {
  return (
    <div id="product-modal" className="modal show">
      <div className="modal-content">
        <span className="close" onClick={handleClose}>
          &times;
        </span>

        <img
          id="modal-img"
          src={`./img/${product.categoria.nombre}/${product.img}`}
          alt={product.tipo}
        />
        <h2 id="modal-title">{product.tipo}</h2>
        <p id="modal-brand">{product.marca}</p>
        <p id="modal-desc">{product.descripcion}</p>
        <h3 id="modal-price">{product.precio}€</h3>
      </div>
    </div>
  );
}
