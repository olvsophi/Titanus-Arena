import logo from "../assets/imagens/titanus-arena.svg"
import { Link, NavLink } from "react-router-dom"

export function Header() {
  return (
    <header className="header">
      <Link to="/">
        <img className="logo-img" src={logo} alt="Titanus Arena" />
      </Link>

      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/modalidades">Modalidades</NavLink>
        <NavLink to="/lutadores">Lutadores</NavLink>
        <NavLink className="header-contato">
          Contato
          <span className="popup">
            Tel: (21) 99999-5555 <br />
            Email: titanuscontato@gmail.com
          </span>
          </NavLink>
      </nav>

      {/* <div className="popup">
        
        
      </div> */}
    </header>
  )
}