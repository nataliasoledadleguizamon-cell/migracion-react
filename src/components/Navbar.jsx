import logo from "../assets/img/logofinal.jpg";

function Navbar() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-black">
        <div className="container">

          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              src={logo}
              alt="Logo Madison"
              className="logo-nav"
            />
            <span className="marca ms-2">MADISON</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav">

              <li className="nav-item">
                <a className="nav-link" href="#inicio">
                  Inicio
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#quienes">
                  Quiénes Somos
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#productos">
                  Productos
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#galeria">
                  Galería
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contacto">
                  Contacto
                </a>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;