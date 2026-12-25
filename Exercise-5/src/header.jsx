import './App.css'
import Logo from './assets/white_logo.png'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-sm">
                <img src={Logo} alt="Logo" />
                <Link to="/">Home</Link>
                <Link to="/login">Login</Link>
                <Link to="/registration">Registration</Link>
                <Link to="/catalogue">Catalogue</Link>
                <Link to="/cart">Cart</Link>
            </nav>
        </>
    )
}

export default Header