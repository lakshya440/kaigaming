import { venue, VenueDetails } from "./venue";
import React, { useState, useRef } from "react";
import "./pages.css";

const sessions = [
  {
    hours: 1,
    name: "One hour",
    price: 120,
    note: "A quick match or a few ranked rounds.",
  },
  {
    hours: 2,
    name: "Two hours",
    price: 220,
    note: "A full co-op run with a friend.",
  },
  {
    hours: 3,
    name: "Three hours",
    price: 300,
    note: "Settle into a longer campaign.",
  },
  {
    hours: 8,
    name: "Day pass",
    price: 700,
    note: "Eight consecutive hours on one station.",
  },
];
const categories = {
  "PlayStation 5": ["Console 01", "Console 02", "Console 03"],
  "PC Gaming": ["PC 01", "PC 02", "PC 03", "PC 04"],
};
const events = [
  [
    "EA SPORTS FC Cup",
    "Console tournament",
    "Head-to-head knockout matches on the virtual pitch.",
  ],
  [
    "Valorant Scrims",
    "PC competition",
    "Five-player squads go head to head in tactical rounds.",
  ],
  [
    "Couch Co-op Night",
    "Multiplayer night",
    "Bring a teammate and work through local co-op challenges.",
  ],
  [
    "Time Trial Challenge",
    "Gaming challenge",
    "Chase a personal best across a rotating set of courses.",
  ],
  [
    "Community Free Play",
    "Community event",
    "Meet other players and try a new genre together.",
  ],
];
const equipment = [
  [
    "PlayStation 5 stations",
    "Console setups built around DualSense feedback and couch multiplayer.",
  ],
  [
    "Gaming PCs",
    "Keyboard-and-mouse stations for team shooters, strategy and competitive play.",
  ],
  [
    "Displays & peripherals",
    "Responsive monitors, controllers and headsets keep the action within reach.",
  ],
  [
    "Gaming chairs",
    "Adjustable seating gives longer sessions room to breathe.",
  ],
];
const money = (n) => "₹" + n;
function Action({ href, children }) {
  return (
    <a className="xp-action" href={href}>
      {children}
    </a>
  );
}
function Intro({ title, children }) {
  return (
    <header className="xp-intro">
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  );
}
function Prices() {
  return (
    <div className="xp-pricegrid">
      {sessions.map((s) => (
        <article className="xp-panel" key={s.hours}>
          <h3>{s.name}</h3>
          <strong className="xp-price">{money(s.price)}</strong>
          <p>{s.note}</p>
          <Action href={"#booking?hours=" + s.hours}>Select session</Action>
        </article>
      ))}
    </div>
  );
}
function Events({ limit = events.length }) {
  return (
    <div className="xp-events">
      {events.slice(0, limit).map(([title, type, desc]) => (
        <article key={title}>
          <div>
            <small>{type}</small>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
          <span>Date pending</span>
        </article>
      ))}
    </div>
  );
}
function Gear() {
  return (
    <div className="xp-grid">
      {equipment.map(([name, desc]) => (
        <article className="xp-panel" key={name}>
          <h3>{name}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}
export function HomeExtras() {
  return (
    <div className="xp xp-home">
      <section className="xp-feature">
        <img
          src="assets/lounge.jpg"
          alt="Concept interior with red-lit PC stations and gaming chairs"
          loading="lazy"
        />
        <div>
          <h2>Inside the setup.</h2>
          <p>
            Pick up a DualSense controller, settle into a gaming chair or link
            up with your squad on PC. Explore the screens, stations and
            multiplayer setups.
          </p>
          <ul className="xp-advantages">
            <li>PS5 console stations</li>
            <li>High-performance PCs</li>
            <li>High-quality displays</li>
            <li>Squad seating</li>
          </ul>
          <Action href="#setup">Explore the setup</Action>
        </div>
      </section>
      <section>
        <div className="xp-line">
          <h2>Session passes.</h2>
          <a href="#pricing">All pricing</a>
        </div>
        <p>
          Sample rates per station. Membership and squad packages are also
          available to preview.
        </p>
        <Prices />
        <div className="xp-membership">
          <div>
            <h3>Monthly membership</h3>
            <p>
              For regular squad nights and repeat sessions. Package details and
              rates pending.
            </p>
          </div>
          <Action href="#pricing">Explore memberships</Action>
        </div>
      </section>
      <section>
        <div className="xp-line">
          <h2>On the calendar.</h2>
          <a href="#events">All events</a>
        </div>
        <p>Preview the community lineup. Dates and registration are pending.</p>
        <Events limit={3} />
      </section>
      <section className="xp-quote">
        <small>Sample testimonial · replace before launch</small>
        <blockquote>
          “We came for a couple of matches and ended up planning our next squad
          night.”
        </blockquote>
      </section>
      <section className="xp-final">
        <h2>Your next gaming session starts here.</h2>
        <Action href="#booking">Book your slot now</Action>
      </section>
    </div>
  );
}
function localDate(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function slots(date, hours, station) {
  if (!date || !station || date < localDate()) return [];
  const blocked = 10 + (Number(station.slice(-2)) % 3),
    now = new Date();
  return Array.from({ length: 14 }, (_, i) => i + 9)
    .filter(
      (h) =>
        h + hours <= 23 &&
        !(h <= blocked && h + hours > blocked) &&
        (date !== localDate() || h > now.getHours()),
    )
    .map((h) => String(h).padStart(2, "0") + ":00");
}
function mockSubmit() {
  return new Promise((resolve) => setTimeout(resolve, 500));
}
function Booking() {
  const initialHours = Number(
    new URLSearchParams(location.hash.split("?")[1]).get("hours"),
  );
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const [info, setInfo] = useState({
    category: "PlayStation 5",
    station: "Console 01",
    date: localDate(tomorrow),
    hours: sessions.some((s) => s.hours === initialHours) ? initialHours : 1,
    time: "",
    name: "",
    email: "",
  });
  const [step, setStep] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const heading = useRef(null),
    lock = useRef(false);
  function advance(next) {
    setStep(next);
    setError("");
    requestAnimationFrame(() => heading.current?.focus());
  }
  const change = (updates) => {
    setInfo({ ...info, ...updates });
    setError("");
  };
  const available = slots(info.date, info.hours, info.station),
    pass = sessions.find((s) => s.hours === info.hours);
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    if (!slots(info.date, info.hours, info.station).includes(info.time)) {
      setStep(0);
      setError("Select an available start time.");
      return;
    }
    if (step === 1 && !info.name.trim()) {
      setError("Enter your name.");
      return;
    }
    if (step < 2) {
      advance(step + 1);
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      await mockSubmit();
      advance(3);
    } catch {
      setError("The demo could not finish. Please try again.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      <Intro title="Book your session.">
        Demo booking with sample availability and prices. No reservation or
        payment is made.
      </Intro>
      <div className="xp-book">
        <form className="xp-panel xp-form" onSubmit={submit}>
          <h2 tabIndex="-1" ref={heading}>
            {
              [
                "Choose a station",
                "Your details",
                "Review your session",
                "Demo complete",
              ][step]
            }
          </h2>
          {step === 0 && (
            <>
              <label>
                Gaming category
                <select
                  value={info.category}
                  onChange={(e) =>
                    change({
                      category: e.target.value,
                      station: categories[e.target.value][0],
                      time: "",
                    })
                  }
                >
                  {Object.keys(categories).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Station
                <select
                  value={info.station}
                  onChange={(e) =>
                    change({ station: e.target.value, time: "" })
                  }
                >
                  {categories[info.category].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <div className="xp-pair">
                <label>
                  Date
                  <input
                    required
                    type="date"
                    min={localDate()}
                    value={info.date}
                    onChange={(e) => change({ date: e.target.value, time: "" })}
                  />
                </label>
                <label>
                  Duration
                  <select
                    value={info.hours}
                    onChange={(e) =>
                      change({ hours: Number(e.target.value), time: "" })
                    }
                  >
                    {sessions.map((s) => (
                      <option key={s.hours} value={s.hours}>
                        {s.hours} {s.hours === 1 ? "hour" : "hours"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <fieldset>
                <legend>Available start times</legend>
                <div className="xp-slots">
                  {available.map((t) => (
                    <button
                      key={t}
                      className={info.time === t ? "chosen" : ""}
                      aria-pressed={info.time === t}
                      type="button"
                      onClick={() => change({ time: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {!available.length && (
                  <p>Try another date, station or duration.</p>
                )}
              </fieldset>
            </>
          )}
          {step === 1 && (
            <>
              <label>
                Name
                <input
                  required
                  autoComplete="name"
                  maxLength="100"
                  value={info.name}
                  onChange={(e) => change({ name: e.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  required
                  type="email"
                  autoComplete="email"
                  maxLength="254"
                  value={info.email}
                  onChange={(e) => change({ email: e.target.value })}
                />
              </label>
              <p>Your details stay in this demo and clear when you leave.</p>
            </>
          )}
          {step === 2 && (
            <>
              <p>
                Review the session summary and contact details before finishing
                the demo.
              </p>
              <strong>{info.name}</strong>
              <span>{info.email}</span>
            </>
          )}
          {step === 3 && (
            <>
              <p role="status">
                Your demo is complete. No station has been reserved.
              </p>
              <Action href="#games">Explore games</Action>
            </>
          )}
          {error && <p role="alert">{error}</p>}
          {step < 3 && (
            <div className="xp-actions">
              {step > 0 && (
                <button
                  type="button"
                  className="xp-back"
                  disabled={busy}
                  onClick={() => advance(step - 1)}
                >
                  Back
                </button>
              )}
              <button className="xp-action" disabled={busy}>
                {busy
                  ? "Submitting…"
                  : ["Continue", "Review booking", "Submit demo booking"][step]}
              </button>
            </div>
          )}
        </form>
        <aside className="xp-panel xp-summary">
          <h3>Session summary</h3>
          <dl>
            {Object.entries({
              Platform: info.category,
              Station: info.station,
              Date: info.date || "Choose date",
              Start: info.time || "Choose time",
              Duration: info.hours + " h",
              "Sample total": money(pass.price),
            }).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
function Contact() {
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    for (const field of [f.elements.fullName, f.elements.message]) {
      if (!field.value.trim()) {
        field.setCustomValidity("Enter a value.");
        field.reportValidity();
        return;
      }
    }
    setState("busy");
    try {
      await mockSubmit();
      setState("done");
      f.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <>
      <Intro title="Get in touch.">
        Questions about a squad session, tournament or membership? Preview the
        enquiry form below.
      </Intro>
      <div className="xp-book">
        <form
          className="xp-panel xp-form"
          onChange={(e) => {
            e.target.setCustomValidity("");
            if (state !== "busy") setState("idle");
          }}
          onSubmit={submit}
        >
          <h2>Send an enquiry</h2>
          <label>
            Name
            <input name="fullName" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" required rows="5" />
          </label>
          <p>Demo form. Your message stays in this browser.</p>
          <button className="xp-action" disabled={state === "busy"}>
            {state === "busy" ? "Checking…" : "Preview submission"}
          </button>
          <div role="status">
            {state === "done"
              ? "Demo complete. Your message was not sent."
              : state === "error"
                ? "Unable to finish the demo. Please retry."
                : ""}
          </div>
        </form>
        <aside className="xp-panel">
          <h3>Visit the café</h3>
          <VenueDetails />
          {venue.mapsEmbedUrl ? (
            <iframe
              className="xp-map"
              title="Café location"
              src={venue.mapsEmbedUrl}
              loading="lazy"
            />
          ) : (
            <div className="xp-map">Google Maps location pending</div>
          )}
        </aside>
      </div>
    </>
  );
}
export function Page({ route }) {
  const name = route.replace(/^#?\/?/, "").split("?")[0];
  let content;
  switch (name) {
    case "booking":
      content = <Booking />;
      break;
    case "contact":
      content = <Contact />;
      break;
    case "pricing":
      content = (
        <>
          <Intro title="Session pricing.">
            Sample prices in INR per station. Final rates and offers will be
            published before bookings open.
          </Intro>
          <Prices />
          <section>
            <h2>Beyond one session.</h2>
            <div className="xp-grid">
              {[
                [
                  "Squad sessions",
                  "Group seating for friends playing together.",
                ],
                ["Memberships", "A monthly package for regular players."],
                [
                  "Tournament packages",
                  "Dedicated stations for organised team matches.",
                ],
                [
                  "Special offers",
                  "Off-peak promotions will appear here when announced.",
                ],
              ].map(([n, d]) => (
                <article className="xp-panel" key={n}>
                  <h3>{n}</h3>
                  <p>{d}</p>
                  <a href="#contact">Enquire about rates</a>
                </article>
              ))}
            </div>
          </section>
        </>
      );
      break;
    case "events":
      content = (
        <>
          <Intro title="Upcoming events.">
            Explore the proposed lineup. Dates, entry fees and registration will
            be published when confirmed.
          </Intro>
          <Events />
        </>
      );
      break;
    case "about":
      content = (
        <>
          <Intro title="For the players.">
            A café concept built around shared screens, close matches and the
            friends who stay for one more round.
          </Intro>
          <section className="xp-feature">
            <img
              src="assets/lounge.jpg"
              alt="Illustration of the café concept"
            />
            <div>
              <h2>One more round.</h2>
              <p>
                Our vision is a room where solo players can find a squad,
                newcomers can explore a new game and regulars can turn a
                friendly rivalry into a weekly tradition.
              </p>
              <Action href="#events">Community events</Action>
            </div>
          </section>
        </>
      );
      break;
    case "setup":
    case "gaming-setup":
      content = (
        <>
          <Intro title="Gaming setup.">
            Explore the planned console and PC experience. Final hardware
            specifications and station counts are pending.
          </Intro>
          <section className="xp-feature">
            <img
              src="assets/cafe-interior.jpg"
              alt="Illustrated café interior with red-lit PC stations"
            />
            <div>
              <h2>Inside the arena.</h2>
              <p>
                Concept rendering of the planned space, with rows of PC
                stations, integrated lighting and room for squads to play
                together.
              </p>
            </div>
          </section>
          <Gear />
          <section>
            <h2>Find your station.</h2>
            <p>Preview the demo seating and session options.</p>
            <Action href="#booking">Choose a station</Action>
          </section>
        </>
      );
      break;
    default:
      content = (
        <>
          <Intro title="Page unavailable.">
            Head back to the café homepage.
          </Intro>
          <Action href="#home">Home</Action>
        </>
      );
  }
  return <div className="xp xp-page">{content}</div>;
}
