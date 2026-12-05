const pages = {
  home: ["Kai Gaming Café | PS5 & PC Gaming", "Explore the Kai Gaming Café concept, browse PS5 and PC games, compare sample session passes, and try the interactive booking demo."],
  games: ["Game Library", "Search the Kai Gaming Café library by platform and genre. Explore featured games, release status, and upcoming titles."],
  setup: ["Gaming Setup", "Discover the planned PlayStation 5 stations, gaming PCs, displays, and squad seating at Kai Gaming Café."],
  pricing: ["Session Pricing", "Compare sample hourly sessions, day passes, and membership options for Kai Gaming Café."],
  events: ["Gaming Events", "Explore the proposed Kai Gaming Café lineup of tournaments, multiplayer nights, and community challenges."],
  about: ["About the Café", "Discover the vision behind Kai Gaming Café and its community of console and PC players."],
  contact: ["Contact", "Preview the Kai Gaming Café enquiry form for questions about group sessions, memberships, and tournaments."],
  booking: ["Book a Session", "Try the Kai Gaming Café booking demo. Choose a station, date, duration, and sample time slot, then review your session."],
};

export function updateMetadata(route) {
  const [label, description] = pages[route === "gaming-setup" ? "setup" : route] ?? ["Page unavailable", "Explore Kai Gaming Café from the homepage."];
  const title = route === "home" ? label : label + " | Kai Gaming Café";
  document.title = title;
  for (const [selector, value] of [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description],
  ]) document.querySelector(selector)?.setAttribute("content", value);
}
