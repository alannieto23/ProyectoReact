export function calcularTotal(items) {
  let total = 0;
  items.forEach((item) => {
    total += item.price * item.quantity;
  });
  return total;
}
