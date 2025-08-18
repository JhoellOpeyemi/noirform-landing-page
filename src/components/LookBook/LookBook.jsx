// library/hook import
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import "./lookbook.css";

// asset import
import vid1 from "/assets/lookbook-vid-1.mp4";
import vid2 from "/assets/lookbook-vid-2.mp4";
import vid3 from "/assets/lookbook-vid-3.mp4";
import vid4 from "/assets/lookbook-vid-4.mp4";
import vid5 from "/assets/lookbook-vid-5.mp4";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const LookBook = () => {
  const lookbookRef = useRef();
  const textTl = useRef();
  const cardsTl = useRef();

  const videos = [vid1, vid2, vid3, vid4, vid5];

  //   reveal section on scroll
  useGSAP(() => {
    const mm = gsap.matchMedia();

    const titles = document.querySelectorAll(".lookbook-title");

    titles.forEach((title) => {
      const split = new SplitText(title, { type: "chars" });

      split.chars.forEach((char) => {
        char.classList.add("char");
      });
    });

    const cards = gsap.utils.toArray(".lookbook-card");

    // desktop animation
    mm.add("(min-width: 768px)", () => {
      // text timeline
      textTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: lookbookRef.current,
            start: "top 55%",
            end: "top 15%",
            scrub: 2,
          },
        })
        .from(".lookbook-title .char", {
          opacity: 0,
          y: "50%",
          duration: 0.75,
          stagger: { each: 0.01, from: "start" },
        })
        .from(".lookbook-text", {
          opacity: 0,
          y: "12%",
          duration: 0.75,
        });

      // cards timeline
      cardsTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".lookbook-media-wrapper",
            start: "top 35%",
            end: () => `${cards.length * 100}%`,
            pin: lookbookRef.current,
            scrub: 2,
          },
        })
        .from(".lookbook-card", {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 1.5,
          stagger: {
            each: 0.2,
            from: "start",
          },
        });

      cards.forEach((card, index) => {
        cardsTl.current
          .to(card, {
            scale: 0.8 + 0.2 * (index / (cards.length - 1)),
            delay: 0.5,
            duration: 2,
          })
          .to(
            cards[index + 1],
            {
              x: `-${(index + 1) * 100}%`,
              duration: 2,
            },
            "<"
          );
      });
    });

    // mobile animation
    mm.add("(max-width: 767px)", () => {
      // text timeline
      textTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: lookbookRef.current,
            start: "top 55%",
            end: "top 15%",
            scrub: 2,
          },
        })
        .from(".lookbook-title .char", {
          opacity: 0,
          y: "50%",
          duration: 0.75,
          stagger: { each: 0.01, from: "start" },
        })
        .from(".lookbook-text", {
          opacity: 0,
          y: "12%",
          duration: 0.75,
        });

      // cards timeline
      cardsTl.current = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".lookbook-media-wrapper",
            start: "top 35%",
            end: () => `${cards.length * 100}%`,
            pin: lookbookRef.current,
            scrub: 2,
          },
        })
        .from(".lookbook-card", {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 1.5,
          stagger: {
            each: 0.2,
            from: "start",
          },
        });

      cards.forEach((card, index) => {
        cardsTl.current
          .to(card, {
            scale: 0.8 + 0.2 * (index / (cards.length - 1)),
            delay: 0.5,
            duration: 2,
          })
          .to(
            cards[index + 1],
            {
              y: `-${(index + 1) * 100}%`,
              duration: 2,
            },
            "<"
          );
      });
    });

    return () => mm.revert();
  }, [{ scope: lookbookRef.current }]);

  return (
    <>
      <section
        className="section-container lookbook-container"
        ref={lookbookRef}
      >
        <div className="lookbook-content-wrapper">
          <div className="lookbook-title">
            <h2 className="section-title">Lookbook '25:</h2>
            <h3 className="section-subtitle">Behind the streets</h3>
          </div>

          <div className="lookbook-text">
            <p>
              Shot in downtown Tokyo and Johannesburg, the “Behind the Streets”
              lookbook captures the mood of NOIRFORM: movement, identity, and
              power.
            </p>
          </div>

          <div className="lookbook-media-wrapper">
            <div className="lookbook-media">
              {videos.map((vid, index) => {
                return (
                  <div className="lookbook-card" key={index}>
                    <video
                      src={vid}
                      className="lookbook-vid"
                      autoPlay
                      loop
                      muted
                    ></video>
                    <div className="overlay" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LookBook;
