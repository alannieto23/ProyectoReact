export function filterCharacters(search, products) {
  const searchText = search.trim();
  if (!searchText) return products;

  return products.filter((e) => {
    return (
      e.tipo.toUpperCase().includes(searchText.toUpperCase()) ||
      e.marca.toUpperCase().includes(searchText.toUpperCase())
    );
  });
}
