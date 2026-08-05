import "./Navbar.css"
import { Link } from "react-router-dom"
const Navbar = () => {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <br />
      <Link to="/products">Products</Link>
      <br />
      <Link to="/contact">Contact</Link>
    </div>
  )
}

export default Navbar
