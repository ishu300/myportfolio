import { useRef } from "react";
import "./Header.css";
import {Link} from "react-scroll";
const Header = () => {
  const menu = useRef()
  const mobile = useRef()
  return (
    <div>
      <header className="header-class ">
        <nav className="nav-class">
        <div className="logo-class">Ishu Saini</div>
            <ul className="desktopmenu">
                <Link to="Home" smooth={true} duration={500} activeClass="active" spy={true}><li>Home</li></Link>
                <Link to="About" smooth={true} duration={500} activeClass="active" spy={true}><li>About</li></Link>
                <Link to="Certificates" smooth={true} duration={500} activeClass="active" spy={true}><li>Certificates</li></Link>
                {/* <Link to="Services" smooth={true} duration={500} activeClass="active" spy={true}><li>Services</li></Link> */}
                <Link to="Projects" smooth={true} duration={500} activeClass="active" spy={true}><li>Projects</li></Link>
                <Link to="Contact" smooth={true} duration={500} activeClass="active" spy={true}><li>Contact Us</li></Link>
            </ul>
            <div className="hamburger" ref={menu} onClick={()=>{
              mobile.current.classList.toggle("activemobile")
              menu.current.classList.toggle("activeham")
            }}>
              <div className="ham"></div>
              <div className="ham"></div>
              <div className="ham"></div>
              </div>
            <ul className="mobilemenu" ref={mobile}>
                <Link to="Home" smooth={true} duration={500} activeClass="active" spy={true}><li>Home</li></Link>
                <Link to="About" smooth={true} duration={500} activeClass="active" spy={true}><li>About</li></Link>
                <Link to="Certificates" smooth={true} duration={500} activeClass="active" spy={true}><li>Certificates</li></Link>
                <Link to="Services" smooth={true} duration={500} activeClass="active" spy={true}><li>Services</li></Link>
                <Link to="Projects" smooth={true} duration={500} activeClass="active" spy={true}><li>Projects</li></Link>
                <Link to="Contact" smooth={true} duration={500} activeClass="active" spy={true}><li>Contact Us</li></Link>
            </ul>
        </nav>
        </header>
    </div>
  )
}

export default Header
