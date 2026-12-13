export default function Header({
  search,
  setSearch,
  favorites,
  handleCartModalOpen,
}) {
  return (
    <div className="header-top">
      <h1 className="logo">SEPHORA</h1>

      <div className="search">
        <i className="fa fa-search"></i>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Busca un producto, una marca..."
        />
      </div>

      <div className="header-icons">
        <div className="icon">
          <i className="fa fa-location-dot"></i>
        </div>

        <div className="icon">
          <i className="fa fa-user"></i>
        </div>

        <div className="icon">
          <i id="fav-button" className="fa fa-heart"></i>
          {favorites.length > 0 && (
            <span className="fav-badge">{favorites.length}</span>
          )}
        </div>
        <div className="icon">
          <i
            id="cart-button"
            onClick={handleCartModalOpen}
            className="fa fa-bag-shopping"
          ></i>
        </div>
      </div>
    </div>
  );
}
