import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Contacto</h1>

      <button onClick={() => navigate("/")}>
        Ir al inicio
      </button>

      <button onClick={() => navigate(-1)}>
        Volver
      </button>
    </div>
  );
}

export default Contact;