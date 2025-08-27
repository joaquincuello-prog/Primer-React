import React from "react";
import CartWidget from "./CartWidget";

const NavBar = () => {
    return(
        <nav className="Navbar">
            <a className="Navbar-brand" href="#">
            <h2>Mi Tienda</h2>
            </a>
            <div className="collapse">
                <ul className="nav-auto">
                    <li className="item">
                        <a className="link" href="#">Inicio</a>
                    </li>
                    <li className="item">
                        <a className="link" href="#">Productos</a>
                    </li>
                    <li className="item">
                        <a className="link" href="#">Contacto</a>
                    </li>
                </ul>
            </div>
            <CartWidget />
        </nav>
    );
};

export default NavBar;