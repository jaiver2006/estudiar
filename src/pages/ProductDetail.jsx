import { useNavigate } from "react-router-dom";

function ProductDetail() {
    const navigate = useNavigate();
  return (
  <div>
  <h2>Detalle del producto</h2>;

        <button onClick={() => navigate("/")}>
        Ir al inicio
      </button>

      <button onClick={() => navigate(-1)}>
        Volver
      </button>
      </div>
      );
}

export default ProductDetail;