import { Link, Outlet } from "react-router-dom";

function Products() {
  return (
    <div>
      <h1>Productos</h1>

      <nav>
        <Link to="list">Lista</Link> |{" "}
        <Link to="detail">Detalle</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

export default Products;