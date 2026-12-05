import React, { useEffect, useRef, useState } from "react";
import "./hero.css";

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  diagonal: "M6 18 18 6M7 6h11v11",
  down: "M12 3v17m-6-6 6 6 6-6",
  right: "m9 5 7 7-7 7",
  left: "m15 5-7 7 7 7",
  pad: "M7 7h10c2 0 3 2 3.5 4l1 5c.4 3-2.4 4-4 2l-2-2h-7l-2 2c-2 2-4.6.8-4-2l1-5C4 8.5 5 7 7 7ZM6 11.5h5m-2.5-2.5v5m7-2h.1m2-2h.1",
  monitor: "M2.5 4.5h19v13h-19zM12 18v3m-5 0h10",
  group:
    "M3 21v-2a5 5 0 0 1 10 0v2m4-7a5 5 0 0 1 4 5v2M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3.5-3.8a4 4 0 0 1 0 7.6",
  racing:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-17.5-2c4 0 7 1 8.5 4 2-3 5-4 8.5-4M12 14v7",
  fighting:
    "m3 3 4 1 12 12-3 3L4 7zM14 20l6-6m-2 4 3 3M3 21l4-4m-3-3 6 6m4-12 3-4 4-1-1 4-4 3",
  upcoming: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-13 5h4",
};
function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Hero() {
  const [play, setPlay] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const video = useRef(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (play) video.current?.play().catch(() => setPlay(false));
    else video.current?.pause();
  }, [play]);
  return (
    <section className="kai-hero" aria-labelledby="hero-title">
      <img
        className="kh-art"
        src="assets/hero.jpg"
        alt=""
        fetchpriority="high"
      />
      <video className="kh-art kh-battle" ref={video} poster="assets/hero.jpg" muted loop playsInline preload={play ? "auto" : "none"} aria-hidden="true">
        <source src="assets/battle.mp4" type="video/mp4" />
      </video>
      <div className="kh-shade" />
      <div className="kh-wrap">
        <div className="kh-copy">
          <h1 id="hero-title">
            <span>LEVEL UP</span>
            <span>YOUR GAME.</span>
          </h1>
          <p>
            Premium PS5 stations, high-performance PCs, and a gaming café built
            for your whole squad.
          </p>
          <div className="kh-actions">
            <a className="kh-btn kh-primary" href="#booking">
              <Icon name="pad" />
              Book your session
            </a>
            <a className="kh-btn kh-secondary" href="#games">
              Explore games
              <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
        <button
          className="kh-scroll"
          onClick={() =>
            document
              .getElementById("arenas")
              ?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
          }
        >
          <Icon name="down" size={16} />
          Scroll to explore
        </button>
        <button type="button" className="kh-motion-toggle" onClick={() => setPlay(!play)} aria-label={play ? "Pause battle animation" : "Play battle animation"}>{play ? "Ⅱ  Pause scene" : "▷  Play scene"}</button>
      </div>
    </section>
  );
}

const categories = [
  ["PlayStation 5", "pad"],
  ["PC Gaming", "monitor"],
  ["Multiplayer Gaming", "group"],
  ["Racing Games", "racing"],
  ["Fighting Games", "fighting"],
  ["Upcoming Games", "upcoming"],
];

export function Categories() {
  const rail = useRef(null);
  const [edges, setEdges] = useState([true, false]);
  useEffect(() => {
    const list = rail.current;
    const check = () =>
      setEdges([
        list.scrollLeft < 2,
        list.scrollLeft + list.clientWidth >= list.scrollWidth - 2,
      ]);
    const observer = new ResizeObserver(check);
    observer.observe(list);
    list.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", check);
    };
  }, []);
  function move(direction) {
    const list = rail.current;
    const distance = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({
      left: direction * distance,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="kai-arenas" id="arenas" aria-labelledby="arena-title">
      <div className="ka-heading">
        <h2 id="arena-title">
          <span aria-hidden="true" className="ka-slashes" />
          Choose your arena
        </h2>
        <div className="ka-controls">
          <button
            aria-label="Previous categories"
            disabled={edges[0]}
            onClick={() => move(-1)}
          >
            <Icon name="left" size={17} />
          </button>
          <button
            aria-label="Next categories"
            disabled={edges[1]}
            onClick={() => move(1)}
          >
            <Icon name="right" size={17} />
          </button>
        </div>
      </div>
      <div className="ka-rail" ref={rail}>
        {categories.map(([name, icon], i) => (
          <a
            className="ka-card"
            key={name}
            href={"#games?category=" + encodeURIComponent(name)}
          >
            <img loading="lazy" src={"assets/cat" + (i + 1) + ".jpg"} alt="" />
            <div className="ka-card-shade" />
            <span className="ka-card-icon">
              <Icon name={icon} size={19} />
            </span>
            <span className="ka-card-line">
              <strong>{name}</strong>
              <Icon name="diagonal" size={18} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
