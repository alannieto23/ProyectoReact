import { calcularTotal } from "../functions/calculTotal";
export default function CartModal({
  modalOpen,
  handleCartModalClose,
  cartItems,
  handleClearCart,
  handleRemoveFromCart,
}) {
  const total = calcularTotal(cartItems);
  function handleBuy() {
    alert("¡Gracias por tu compra!");
    handleClearCart();
  }
  return (
    <div id="cart-panel" className={"cart-panel " + (modalOpen ? "open" : "")}>
      <h2>
        <i
          className="fa-solid fa-bag-shopping"
          onClick={handleCartModalClose}
        ></i>{" "}
        Carrito
      </h2>

      <ul className="cart-items">
        {cartItems.map((item) => (
          <li key={item.id}>
            <span>
              <img
                className="cart-item-img"
                src={`./img/${item.categoria}/${item.img}`}
                alt={item.name}
              />
            </span>
            <span className="cart-item-info">
              <span>{item.name} </span>
              <span>{item.price} €</span>
              <span> Cantidad: {item.quantity}</span>
            </span>
            <button
              onClick={() => handleRemoveFromCart(item.id)}
              className="btn-remove"
            >
              X
            </button>
          </li>
        ))}
      </ul>

      <p className="cart-total">
        <strong>Total: {total}€</strong>
      </p>
      <button className="buy-btn" onClick={handleBuy}>
        Comprar
      </button>
      <button onClick={handleClearCart}>Vaciar carrito</button>
    </div>
  );
}
