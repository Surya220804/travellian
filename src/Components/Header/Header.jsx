import { IonIcon } from "@ionic/react";
import { menu, close } from "ionicons/icons";

import './Header.css'
import Logo from '../../assets/Logo.svg'
import { useState } from "react";
const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const openMenu = () => setNavOpen(true);
  const closeMenu = () => setNavOpen(false);

  return (
    <header>
      <div className="container">
          <nav>
            <div className="nav-brand">
              <a href="#">
                <img src={Logo} alt="" />
              </a>
            </div>
              <div className="menu-icons open" onClick={openMenu}>
                  <IonIcon icon={menu} />
              </div>
                  <ul className={`nav-list ${navOpen ? "active" : ""}`}>
                      <div className="menu-icons close" onClick={closeMenu}>
                      <IonIcon icon={close}  />
                      </div>
                      <li className="nav-item "><a  className="nav-link active">Home</a></li>
                      <li className="nav-item "><a  className="nav-link ">Explore</a></li>
                      <li className="nav-item "><a  className="nav-link">Travel</a></li>
                      <li className="nav-item "><a className="nav-link ">Blog</a></li>
                      <li className="nav-item "><a  className="nav-link ">Pricing</a></li>
                       <div className="nav-cta">
                          <a>Login</a>
                          <button className="btn">Sign up</button>
                      </div>
                  </ul>
                     
          </nav>
      </div>
    </header>
  );
};

export default Header;
