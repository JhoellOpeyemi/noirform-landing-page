// library/hook import
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";

// image import
import image1 from "/assets/noirform-drop-1.png";
import image2 from "/assets/noirform-drop-2.png";
import image3 from "/assets/noirform-drop-3.png";

import "./newDrop.css";

gsap.registerPlugin(ScrollTrigger, useGSAP, SplitText);

const NewDrop = () => {
  const newDropRef = useRef();
  const tl = useRef();
  const mobileTl = useRef();

  useGSAP(() => {
    const mm = gsap.matchMedia();

    const titles = document.querySelectorAll(".new-drop-title");

    titles.forEach((title) => {
      const split = new SplitText(title, { type: "chars" });

      split.chars.forEach((char) => {
        char.classList.add("char");
      });
    });

    // desktop animations
    mm.add("(min-width: 768px)", () => {
      tl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: newDropRef.current,
            start: "top 60%",
            end: () => "15%",
            scrub: 2,
          },
        })
        .from(".new-drop-title .char", {
          opacity: 0,
          y: "50%",
          duration: 0.75,
          stagger: { each: 0.01, from: "start" },
        })
        .from(".new-drop-desc", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 2.5,
        })
        .from(".new-drop-desc p", { opacity: 0, duration: 0.5 })
        .from(
          ".new-drop-image",
          {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            duration: 1,
            stagger: {
              each: 0.2,
              from: "start",
            },
          },
          "-=0.25"
        )
        .from(".explore-btn", { opacity: 0 }, "-=0.75");
    });

    // tablet animations
    mm.add("(min-width:571px) and (max-width: 767px)", () => {
      mobileTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: newDropRef.current,
            start: "top 50%",
            end: () => "15%",
            scrub: 1,
          },
        })
        .from(".new-drop-title .char", {
          opacity: 0,
          y: "50%",
          duration: 0.75,
          stagger: { each: 0.01, from: "start" },
        })
        .from(".new-drop-image", {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 1,
          stagger: {
            each: 0.2,
            from: "start",
          },
        })
        .from(".new-drop-desc p", { opacity: 0, duration: 0.5 })
        .from(".explore-btn", { opacity: 0 });
    });

    // mobile animations
    mm.add("(max-width: 570px)", () => {
      mobileTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: newDropRef.current,
            start: "top 50%",
            end: () => "15%",
            scrub: 1,
          },
        })
        .from(".new-drop-title .char", {
          opacity: 0,
          y: "50%",
          duration: 0.75,
          stagger: { each: 0.01, from: "start" },
        })
        .from(".new-drop-desc p", { opacity: 0, duration: 0.5 })
        .from(".new-drop-image", {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 1,
          stagger: {
            each: 0.2,
            from: "start",
          },
        })
        .from(".explore-btn", { opacity: 0 });
    });

    return () => mm.revert();
  }, [{ scope: newDropRef.current }]);

  return (
    <section className="section-container" ref={newDropRef}>
      <div className="new-drop-content">
        <div className="new-drop-title">
          <h2 className="section-title">New drop:</h2>
          <h3 className="section-subtitle">
            <span>"Midnight Edge"</span>
            <span className="break-word">— Summer '25</span>
          </h3>
        </div>

        <div className="new-drop-desc">
          <p>
            “Midnight Edge” is a 12-piece capsule collection that fuses tactical
            streetwear with dystopian elegance. Built for city nights and
            spotlight moments.
          </p>
        </div>

        <div className="new-drop-media">
          <div className="new-drop-images">
            <div className="new-drop-image">
              <img src={image1} alt="" />
              <div className="overlay" />
            </div>

            <div className="new-drop-image">
              <img src={image2} alt="" />
              <div className="overlay" />
            </div>

            <div className="new-drop-image">
              <img src={image3} alt="" />
              <div className="overlay" />
            </div>
          </div>

          <a href="#" className="pry-cta explore-btn">
            Explore Collection
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewDrop;
