import fiorella from "../assets/img/Fiorella.jpg";
import hannah from "../assets/img/hannah.jpg";
import isabella from "../assets/img/isabella.jpg";

function Cards() {
  const productos = [
    {
      nombre: "Fiorella",
      descripcion: "Diseño moderno. Elegante. Muy cómoda.",
      precio: "$145.000",
      imagen: fiorella,
    },
    {
      nombre: "Hannah",
      descripcion: "Funcional. Resistente. Moderna.",
      precio: "$130.000",
      imagen: hannah,
    },
    {
      nombre: "Isabella",
      descripcion: "Premium. Alta calidad. Ergonómica.",
      precio: "$165.000",
      imagen: isabella,
    },
  ];

  return (
    <section id="productos" className="container py-5">
      <h2 className="text-center mb-5">Productos más vendidos</h2>

      <div className="row">
        {productos.map((producto, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card producto-card h-100">

              <img
                src={producto.imagen}
                className="card-img-top"
                alt={producto.nombre}
              />

              <div className="card-body text-center">

                <h5>{producto.nombre}</h5>

                <p>{producto.descripcion}</p>

                <h4>{producto.precio}</h4>

                <a
                  href={`https://wa.me/5491165623235?text=Quiero ${producto.nombre}`}
                  className="btn btn-dark"
                  target="_blank"
                  rel="noreferrer"
                >
                  Comprar
                </a>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cards;