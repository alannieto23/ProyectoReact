export default function Menu({ setCategory }) {
  function handleCategoryClick(e, id) {
    e.preventDefault();
    setCategory(id);
  }
  return (
    <nav className="menu">
      <ul className="nav-list">
        <li>
          <a href="#" onClick={(e) => handleCategoryClick(e, null)}>
            Inicio
          </a>
        </li>

        <li className="has-submenu">
          <a
            href="#"
            onClick={(e) => handleCategoryClick(e, 3)}
            className="main-cat"
            data-id="3"
          >
            Maquillaje
          </a>
        </li>

        <li className="has-submenu">
          <a
            href="#"
            onClick={(e) => handleCategoryClick(e, 5)}
            className="main-cat"
            data-id="5"
          >
            Tratamiento
          </a>
        </li>

        <li className="has-submenu">
          <a
            href="#"
            onClick={(e) => handleCategoryClick(e, 4)}
            className="main-cat"
            data-id="4"
          >
            Perfume
          </a>
        </li>

        <li className="has-submenu">
          <a
            href="#"
            onClick={(e) => handleCategoryClick(e, 2)}
            className="main-cat"
            data-id="2"
          >
            Cabello
          </a>
        </li>

        <li className="has-submenu">
          <a
            href="#"
            onClick={(e) => handleCategoryClick(e, 1)}
            className="main-cat"
            data-id="1"
          >
            Cuerpo
          </a>
        </li>
      </ul>
    </nav>
  );
}
