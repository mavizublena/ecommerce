import { useState } from "react";
import "./Index.css";

export function Index() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!nombre || !apellido || !email ) {
      alert("Por favor, completa  los campos requeridos.");
      return;
    }

    
    setTimeout(() => {
      console.log(" Mensaje simulado enviado:", {
        nombre,
        apellido,
        email,
        mensaje,
      });
      setEnviado(true);
      setNombre("");
      setApellido("");
      setEmail("");
      setMensaje("");
    }, 800);
  };

  return (
    <div className="contacto">
      <h1>Formulario de Contacto</h1>

      {enviado ? (
        <p className="exito">✅ ¡Tu mensaje fue enviado con éxito!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <ul>
            <li>
              <label htmlFor="name">Nombre:</label>
              <input
                type="text"
                id="name"
                name="user_name"
                pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,20}"
                title="Ingrese un nombre válido"
                placeholder="Nombre"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </li>

            <li>
              <label htmlFor="apellido">Apellido:</label>
              <input
                type="text"
                id="apellido"
                name="user_apellido"
                pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,20}"
                placeholder="Apellido"
                title="Ingrese un apellido válido"
                required
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
              />
            </li>

            <li>
              <label htmlFor="mail">Correo electrónico:</label>
              <input
                type="email"
                id="mail"
                name="user_mail"
                placeholder="tu@ejemplo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </li>

            <li>
              <label htmlFor="msg">Mensaje:</label>
              <textarea
                id="msg"
                rows="5"
                cols="40"
                name="user_message"
                placeholder="Escribe aquí tu mensaje..."
              
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />
            </li>
          </ul>
          <button type="submit">Enviar mensaje</button>
        </form>
      )}
    </div>
  );
}
