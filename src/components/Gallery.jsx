import lucia from "../assets/img/lucia.jpg";
import fiorella from "../assets/img/Fiorella.jpg";
import valentina from "../assets/img/valentina.jpg";
import hannah from "../assets/img/hannah.jpg";
import rocio from "../assets/img/rocio.jpg";
import isabella from "../assets/img/isabella.jpg";
import martina from "../assets/img/martina.jpg";
import olivia from "../assets/img/olivia.jpg";
import teresa from "../assets/img/teresa.jpg";

function Gallery() {
  const galeria = [
    { nombre: "Lucia", imagen: lucia },
    { nombre: "Fiorella", imagen: fiorella },
    { nombre: "Valentina", imagen: valentina },
    { nombre: "Hannah", imagen: hannah },
    { nombre: "Rocío", imagen: rocio },
    { nombre: "Isabella", imagen: isabella },
    { nombre: "Martina", imagen: martina },
    { nombre: "Olivia", imagen: olivia },
    { nombre: "Teresa", imagen: teresa },
  ];

  return (
    <section id="galeria" className="container py-5">
      <h2 className="text-center mb-5">Galería</h2>

      <div className="row">
        {galeria.map((item, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card producto-card h-100">
              <img
                src={item.imagen}
                className="card-img-top"
                alt={item.nombre}
              />

              <div className="card-body text-center">
                <h5>{item.nombre}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;