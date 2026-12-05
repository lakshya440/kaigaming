import React, { useEffect, useRef, useState } from "react";
import { games } from "./game-data.js";
import "./catalog.css";

const all = "All";
const genres = [...new Set(games.map((game) => game.genre))].sort();
function categoryDefaults(category = "") {
  const input = String(category || "").toLowerCase();
  return {
    platform: /playstation|ps5/.test(input)
      ? "PS5"
      : /pc/.test(input)
        ? "PC"
        : all,
    genre: /racing/.test(input)
      ? "Racing"
      : /fighting/.test(input)
        ? "Fighting"
        : all,
    collection: /multiplayer/.test(input)
      ? "Multiplayer"
      : /upcoming/.test(input)
        ? "Upcoming"
        : all,
  };
}
function status(game) {
  return game.upcoming ? "Upcoming · 2027" : "Released";
}
function GameCard({ game, open, index }) {
  return (
    <article className="gc-card" style={{ "--card-order": Math.min(index, 5) }}>
      <div className="gc-image">
        <img src={"assets/game" + game.art + ".jpg"} alt="" loading="lazy" />
        <span>{status(game)}</span>
      </div>
      <div className="gc-info">
        <small>
          {game.platforms.join(" / ")} <i /> {game.genre}
        </small>
        <h3>{game.title}</h3>
        <button
          aria-label={"View details for " + game.title}
          onClick={() => open(game)}
        >
          View details <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}
function GameDetails({ game, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (game) dialog.current?.showModal();
  }, [game]);
  if (!game) return null;
  return (
    <dialog
      className="gc-modal"
      ref={dialog}
      onClose={close}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      aria-labelledby="gc-detail-title"
    >
      <div>
        <img src={"assets/game" + game.art + ".jpg"} alt="" />
        <button
          className="gc-close"
          autoFocus
          onClick={() => dialog.current.close()}
          aria-label="Close game details"
        >
          ×
        </button>
        <section>
          <small>{game.genre}</small>
          <h2 id="gc-detail-title">{game.title}</h2>
          <p>{game.description}</p>
          <dl>
            <dt>Station platforms</dt>
            <dd>{game.platforms.join(" / ")}</dd>
            <dt>Release status</dt>
            <dd>{status(game)}</dd>
          </dl>
          <p>
            {game.upcoming
              ? "Preview only. Sessions are unavailable for this title."
              : "Café inventory is pending confirmation."}
          </p>
          {game.source && (
            <a href={game.source} target="_blank" rel="noreferrer">
              Official release information ↗
            </a>
          )}
        </section>
      </div>
    </dialog>
  );
}
export function Trending() {
  const track = useRef(null);
  const [selected, setSelected] = useState(null);
  const [edges, setEdges] = useState([true, false]);
  function measure() {
    const el = track.current;
    if (el)
      setEdges([
        el.scrollLeft <= 2,
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      ]);
  }
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  function move(direction) {
    const el = track.current;
    el.scrollBy({
      left: direction * (el.children[0].getBoundingClientRect().width + 16),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="gc-section">
      <div className="gc-heading">
        <h2>Trending games</h2>
        <a href="#games">Explore library ↗</a>
      </div>
      <div className="gc-track" ref={track} onScroll={measure}>
        {games
          .filter((g) => g.trending)
          .map((game, index) => (
            <GameCard
              key={game.title}
              {...{ game, index }}
              open={setSelected}
            />
          ))}
      </div>
      <div className="gc-arrows">
        {[-1, 1].map((v, i) => (
          <button
            key={v}
            disabled={edges[i]}
            onClick={() => move(v)}
            aria-label={v < 0 ? "Previous games" : "Next games"}
          >
            {v < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
      <GameDetails game={selected} close={() => setSelected(null)} />
    </section>
  );
}
function Filter({ label, options, value, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {[all, ...options].map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "");
export function Games({ category }) {
  const [filters, setFilters] = useState(() => categoryDefaults(category));
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    setFilters(categoryDefaults(category));
    setQuery("");
  }, [category]);
  const change = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const filtered = games
    .filter(
      (g) =>
        normalize(
          g.title.replace("Grand Theft Auto", "Grand Theft Auto GTA"),
        ).includes(normalize(query.trim())) ||
        normalize(g.title).includes(normalize(query.trim())),
    )
    .filter(
      (g) =>
        (filters.platform === all || g.platforms.includes(filters.platform)) &&
        (filters.genre === all || g.genre === filters.genre) &&
        (filters.collection === all || g[filters.collection.toLowerCase()]),
    );
  return (
    <div className="gc-section gc-page">
      <h1>Game library</h1>
      <p>
        Explore titles for PlayStation 5 and PC. Station inventory is pending
        confirmation.
      </p>
      <div className="gc-filters">
        <label>
          Search
          <input
            type="search"
            placeholder="Search games"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <Filter
          label="Platform"
          options={["PS5", "PC"]}
          value={filters.platform}
          onChange={(v) => change("platform", v)}
        />
        <Filter
          label="Genre"
          options={genres}
          value={filters.genre}
          onChange={(v) => change("genre", v)}
        />
        <Filter
          label="Collection"
          options={["Featured", "Trending", "Multiplayer", "Upcoming"]}
          value={filters.collection}
          onChange={(v) => change("collection", v)}
        />
      </div>
      <p role="status">
        {filtered.length} {filtered.length === 1 ? "game" : "games"}
      </p>
      <div className="gc-grid">
        {filtered.map((game, index) => (
          <GameCard key={game.title} {...{ game, index }} open={setSelected} />
        ))}
      </div>
      {!filtered.length && (
        <button
          onClick={() => {
            setFilters(categoryDefaults());
            setQuery("");
          }}
        >
          Clear filters
        </button>
      )}
      <GameDetails game={selected} close={() => setSelected(null)} />
    </div>
  );
}
