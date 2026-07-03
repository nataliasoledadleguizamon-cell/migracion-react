import carousel1 from "../assets/img/carousel1.jpg";
import carousel2 from "../assets/img/carousel2.jpg";
import carousel3 from "../assets/img/carousel3.jpg";

function Carousel() {
  return (
    <section id="inicio" className="carousel-container mt-4">
      <div
        id="carouselMadison"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        {/* Indicadores */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselMadison"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselMadison"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselMadison"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        {/* Imágenes */}
        <div className="carousel-inner rounded shadow">

          <div className="carousel-item active">
            <img
              src={carousel1}
              className="d-block w-100"
              alt="Carrusel 1"
            />
          </div>

          <div className="carousel-item">
            <img
              src={carousel2}
              className="d-block w-100"
              alt="Carrusel 2"
            />
          </div>

          <div className="carousel-item">
            <img
              src={carousel3}
              className="d-block w-100"
              alt="Carrusel 3"
            />
          </div>

        </div>

        {/* Flecha izquierda */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselMadison"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Anterior</span>
        </button>

        {/* Flecha derecha */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselMadison"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </section>
  );
}

export default Carousel;