// library/hooks import
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./nav.css";

gsap.registerPlugin(useGSAP);

const Nav = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef();
  const tl = useRef();

  const now = new Date();

  const hour = now.getHours();
  const minutes = now.getMinutes();

  const handleNav = () => {
    setOpen(!open);
  };

  const displayTime = () => {
    if (hour >= 10 && minutes >= 10) {
      return `${hour}:${minutes}`;
    } else if (hour >= 10 && minutes < 10) {
      return `${hour}:0${minutes}`;
    } else if (hour < 10 && minutes >= 10) {
      return `0${hour}:${minutes}`;
    } else if (hour < 10 && minutes < 10) {
      return `0${hour}:0${minutes}`;
    }
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(max-width: 700px)", () => {
      if (open) {
        console.log(open);
        tl.current = gsap
          .timeline({ defaults: { ease: "power4.out", duration: 0.75 } })
          .to(".nav-links", { y: 0 })
          .to(".nav-link", {
            opacity: 1,
            stagger: { each: 0.05, from: "start" },
          });
      } else {
        tl.current = gsap
          .timeline({ defaults: { ease: "power4.out", duration: 0.75 } })
          .to(".nav-link", {
            opacity: 0,
            stagger: { each: 0.05, from: "end" },
          })
          .to(".nav-links", { y: "-100%" });
      }
    });

    return () => mm.revert();
  }, [{ scope: navRef.current }]);

  return (
    <nav className="nav" ref={navRef}>
      <div className="container">
        <h1 className="logo">Noirform</h1>

        <div className={open ? "nav-links open" : "nav-links"}>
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

        <button className="menu" onClick={handleNav}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </nav>
  );
};

export default Nav;
