import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Inicio</h1>

      <nav>
        <Link to="/about">Acerca de</Link> |{" "}
        <Link to="/products">Productos</Link> |{" "}
        <Link to="/contact">Contacto</Link>
      </nav>
    </div>
  );
}

export default Home;