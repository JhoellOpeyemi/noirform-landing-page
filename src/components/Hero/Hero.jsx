// library/hooks import
import { useRef } from "react";
import gsap from "gsap";
import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// component import
import Nav from "../Nav/Nav";

// image import
import heroImage from "/assets/noirform-hero-img.png";

import "./hero.css";

gsap.registerPlugin(useGSAP, SplitText);

const Hero = () => {
  const heroRef = useRef();
  const tl = useRef();

  //   animations
  useGSAP(() => {
    const titles = document.querySelectorAll(".hero-title");

    gsap.set(".curtain", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    });

    titles.forEach((title) => {
      const split = new SplitText(title, { type: "chars" });

      split.chars.forEach((char) => {
        char.classList.add("char");
      });
    });

    tl.current = gsap
      .timeline({ delay: 1 })
      .from(".curtain", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        ease: "power4.out",
        duration: 1,
        stagger: {
          each: 0.15,
          from: "start",
        },
      })
      .from(".nav", { opacity: 0 })
      .from(".hero-image img", { opacity: 0, duration: 0.75 })
      .from(".hero-title .char", {
        opacity: 0,
        y: "50%",
        ease: "power4.out",
        duration: 0.75,
        stagger: { each: 0.01, from: "start" },
      })
      .from(
        [".hero-subtitle", ".ctas"],
        {
          opacity: 0,
          y: "8%",
          stagger: { each: 0.1 },
        },
        "-=0.5"
      );
  }, [{ scope: heroRef.current }]);

  return (
    <main className="main" ref={heroRef}>
      <Nav />
      <div className="curtain-container">
        <div className="curtain first-curtain" />
        <div className="curtain second-curtain" />
        <div className="curtain third-curtain" />
        <div className="curtain fourth-curtain" />
        <div className="curtain fifth-curtain" />
      </div>

      <div className="main-content">
        <div className="hero-title-group">
          <h1 className="hero-title first-row">Where</h1>
          <div className="hero-title second-row">
            <p className="street">Street</p>
            <p className="meets">Meets</p>
          </div>
          <h1 className="hero-title third-row">Statement</h1>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="Model wearing the Noirform suit holding a flower close to her chest"
          />
        </div>

        <p className="hero-subtitle">
          NOIRFORM blurs the line between rebellion and refinement, delivering
          streetwear that makes a statement — every time you step out.
        </p>

        <div className="ctas">
          <a href="#" className="cta">
            Explore the drop
          </a>
        </div>
      </div>
    </main>
  );
};

export default Hero;
