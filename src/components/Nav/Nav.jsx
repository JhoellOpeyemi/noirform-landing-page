// library/hooks import
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./nav.css";

gsap.registerPlugin(useGSAP);

const Nav = () => {
  const navRef = useRef();
  const now = new Date();

  const hour = now.getHours();
  const minutes = now.getMinutes();

  const displayTime = () => {
    if (hour > 9 && minutes > 9) {
      return `${hour}:${minutes}`;
    } else if (hour > 9 && minutes < 9) {
      return `${hour}:0${minutes}`;
    } else if (hour < 9 && minutes > 9) {
      return `0${hour}:${minutes}`;
    } else if (hour < 9 && minutes < 9) {
      return `0${hour}:0${minutes}`;
    }
  };

  useGSAP(() => {
    gsap.from(navRef.current, {
      opacity: 0,
      delay: 3,
    });
  }, [{ scope: navRef.current }]);

  return (
    <nav className="nav" ref={navRef}>
      <div className="container">
        <h1 className="logo">Noirform</h1>

        <div className="nav-links">
          <a href="#" className="nav-link">
            Home
          </a>
          <a href="#" className="nav-link">
            About us
          </a>
          <a href="#" className="nav-link">
            Collection
          </a>
          <a href="#" className="nav-link">
            Cart
          </a>
        </div>

        <p className="time">{displayTime()}</p>

        <button className="menu">Menu</button>
      </div>
    </nav>
  );
};

export default Nav;
