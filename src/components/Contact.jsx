import { useState } from "react";

function Contact() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipo: "Consulta",
    mensaje: "",
  });

  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Formulario enviado");
    console.log(formulario);

    alert("¡Consulta enviada correctamente!");

    setFormulario({
      nombre: "",
      email: "",
      telefono: "",
      tipo: "Consulta",
      mensaje: "",
    });
  };

  return (
    <section id="contacto" className="container py-5">
      <h2 className="text-center mb-4">Contacto</h2>

      <form
        className="contact-box mx-auto"
        onSubmit={handleSubmit}
      >
        <label>Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formulario.nombre}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formulario.email}
          onChange={handleChange}
        />

        <label>Teléfono</label>
        <input
          type="tel"
          name="telefono"
          value={formulario.telefono}
          onChange={handleChange}
        />

        <label>Tipo</label>
        <select
          name="tipo"
          value={formulario.tipo}
          onChange={handleChange}
        >
          <option>Consulta</option>
          <option>Compra</option>
          <option>Cita</option>
        </select>

        <label>Mensaje</label>

        <textarea
          name="mensaje"
          rows="5"
          value={formulario.mensaje}
          onChange={handleChange}
        ></textarea>

        <div className="mt-3 d-flex gap-2">

          <button
            type="submit"
            className="btn btn-dark"
          >
            Enviar
          </button>

          <button
            type="reset"
            className="btn btn-secondary"
          >
            Reset
          </button>

        </div>

      </form>
    </section>
  );
}

export default Contact;