import logo from "../assets/titanus-arena.svg"
import { Link } from "react-router-dom"

export default function Header() {
    return (
        <header>
            <img src={logo} alt="Titanus Arena" width="120" />
            <nav>
                <Link to={"/index"}>Home</Link>
                <Link to={"/lutadores"}>Lutadores</Link>
                <Link to={"/sobre"}>Sobre</Link>
                <div>
                    <p>
                        Contato
                        <span>
                            Tel: (21) 99999-5555 <br/>
                            Email: titanuscontato@gmail.com
                        </span>
                    </p>
                </div>
            </nav>
        </header>
    )
}