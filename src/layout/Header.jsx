import { Link } from 'react-router-dom'
import '../styles/Header.css'

const Header = () => {
  return (
<header className="nav nav-scrolled relative flex items-center px-4 py-4">
  <div className="absolute left-1/2 -translate-x-1/2 text-2xl tracking-wider">
    <Link to="/">Shop.fake</Link>
  </div>

  <Link to='/products' className="ml-auto products-link">
    Products
  </Link>
</header>
  )
}

export default Header