import {updateMetadata} from "./metadata";
import { VenueDetails } from "./venue";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./base.css";
import { Motion } from "./motion";
import { Hero, Categories } from "./hero";
import { Games, Trending } from "./catalog";
import { HomeExtras, Page } from "./pages";
const links = [
  ["home", "Home"],
  ["games", "Games"],
  ["setup", "Gaming Setup"],
  ["pricing", "Pricing"],
  ["events", "Events"],
  ["about", "About"],
  ["contact", "Contact"],
];
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Kai Gaming Café home">
      <img src="mark.svg" alt="" />
      <span>
        <b>KAI</b>
        <small>GAMING CAFÉ</small>
      </span>
    </a>
  );
}
function Header({ route }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [route]);
  return (
    <header
      className="site-head"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="head-inner">
        <Brand />
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={open ? "opened" : ""}
        >
          {links.map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={route === id ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <a className="nav-book" href="#booking">
          Book a session <span aria-hidden="true">↗</span>
        </a>
        <button
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="main-nav"
          aria-expanded={open}
          className="hamb"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="site-foot">
      <div>
        <Brand />
        <nav aria-label="Footer">
          {links.slice(1).map(([id, title]) => (
            <a key={id} href={"#" + id}>
              {title}
            </a>
          ))}
        </nav>
      </div>
      <VenueDetails />
      <div className="foot-info">
        <span>© {new Date().getFullYear()} Kai Gaming Café</span>
        <a href="#contact">Location, hours & contact</a>
      </div>
    </footer>
  );
}
function App() {
  const [hash, setHash] = useState(location.hash);
  const main = useRef(null);
  useEffect(() => {
    const change = () => {
      setHash(location.hash);
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const [path, query] = hash.slice(1).split("?");
  const route = path || "home";
  useEffect(() => {
    updateMetadata(route);
  }, [route]);
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Header route={route} />
      <main ref={main} id="content" tabIndex="-1" key={hash}>
        {route === "home" ? (
          <>
            <Hero />
            <Categories />
            <Trending />
            <HomeExtras />
          </>
        ) : route === "games" ? (
          <Games category={new URLSearchParams(query).get("category")} />
        ) : (
          <Page route={route} />
        )}
      </main>
      <Motion routeKey={hash} />
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
