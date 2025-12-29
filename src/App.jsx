import React, { useMemo, useState } from "react";

const PLAYLISTS = [
  { id: 1, title: "Right Angles Only", desc: "No curves allowed. Ever.", mood: "Focus (but square)" },
  { id: 2, title: "Box Beats", desc: "Certified cardboard bangers.", mood: "Energy" },
  { id: 3, title: "Rectangle Romance", desc: "Love songs with sharp corners.", mood: "Chill" },
  { id: 4, title: "Quadrilateral Classics", desc: "Oldies but boxies.", mood: "Throwback" },
  { id: 5, title: "Cube & Bass", desc: "3D problems. 2D feelings.", mood: "Hype" },
  { id: 6, title: "The Algorithm is a Square", desc: "It knows what you did.", mood: "Mystery" },
];

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function seededColor(seed) {
  // deterministic pleasant-ish color from id
  const hue = (seed * 67) % 360;
  return `hsl(${hue} 70% 55%)`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [squareMode, setSquareMode] = useState(true);
  const [query, setQuery] = useState("");
  const [nowPlaying, setNowPlaying] = useState({
    title: "Intro to Geometry (Remix)",
    artist: "DJ Pythagoras",
    progress: 18,
    duration: 142,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLAYLISTS;
    return PLAYLISTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.mood.toLowerCase().includes(q)
    );
  }, [query]);

  function playPlaylist(p) {
    // fun fake “play”
    const title = `${p.title} — Square Session`;
    const artist = "Squareify Radio";
    setNowPlaying({ title, artist, progress: 0, duration: 180 });
  }

  function scrub(e) {
    const next = Number(e.target.value);
    setNowPlaying((prev) => ({ ...prev, progress: clamp(next, 0, prev.duration) }));
  }

  const radius = squareMode ? "10px" : "22px";

  return (
    <div className="app" style={{ ["--radius"]: radius }}>
      <aside className="sidebar">
        <div className="brand">
          <div className="logo" aria-hidden />
          <div>
            <div className="brandName">Squareify</div>
            <div className="brandTag">music, but boxier</div>
          </div>
        </div>

        <nav className="nav">
          {["Home", "Search", "Your Library"].map((t) => (
            <button
              key={t}
              className={"navItem" + (activeTab === t ? " active" : "")}
              onClick={() => setActiveTab(t)}
            >
              <span className="dot" aria-hidden />
              {t}
            </button>
          ))}
        </nav>

        <div className="panel">
          <div className="panelTitle">Square Settings</div>

          <label className="toggleRow">
            <span>Square Mode</span>
            <button
              className={"toggle" + (squareMode ? " on" : "")}
              onClick={() => setSquareMode((s) => !s)}
              aria-pressed={squareMode}
            >
              <span className="knob" />
            </button>
          </label>

          <p className="hint">
            {squareMode
              ? "All vibes must pass the 90° inspection."
              : "Fine. You can have rounded corners."}
          </p>
        </div>

        <div className="footerNote">
          Built to flex React + UI basics. No real streaming.
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="pill">{activeTab}</div>

          <div className="search">
            <span className="searchIcon" aria-hidden>⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search playlists, moods, or box jokes…"
              aria-label="Search"
            />
          </div>

          <div className="actions">
            <button className="btn ghost" onClick={() => setQuery("")}>Clear</button>
            <button className="btn primary" onClick={() => alert("Squareify Premium: $0.00/month (intro offer).")}>
              Go Premium
            </button>
          </div>
        </header>

        <section className="hero">
          <div className="heroLeft">
            <h1>
              Your soundtrack,
              <br />
              now in <span className="accent">square</span>.
            </h1>
            <p>
              Discover playlists engineered with crisp edges, responsible angles, and absolutely
              no emotional curves.
            </p>
            <div className="heroCtas">
              <button className="btn primary" onClick={() => playPlaylist(PLAYLISTS[0])}>
                Play something boxy
              </button>
              <button className="btn ghost" onClick={() => setActiveTab("Your Library")}>
                Open Library
              </button>
            </div>
          </div>

          <div className="heroCard">
            <div className="heroCardHeader">
              <div className="miniTitle">Daily Mix</div>
              <div className="miniSub">Because your taste is… angular.</div>
            </div>
            <div className="mixGrid">
              {PLAYLISTS.slice(0, 4).map((p) => (
                <button key={p.id} className="mixTile" onClick={() => playPlaylist(p)}>
                  <span className="swatch" style={{ background: seededColor(p.id) }} />
                  <span className="mixText">
                    <span className="mixTitle">{p.title}</span>
                    <span className="mixDesc">{p.mood}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="sectionHead">
            <h2>Featured Playlists</h2>
            <span className="count">{filtered.length} results</span>
          </div>

          <div className="grid">
            {filtered.map((p) => (
              <article key={p.id} className="card">
                <div className="art" style={{ background: `linear-gradient(135deg, ${seededColor(p.id)}, #111)` }}>
                  <div className="artLabel">SQ</div>
                </div>
                <div className="cardBody">
                  <div className="cardTitle">{p.title}</div>
                  <div className="cardDesc">{p.desc}</div>
                </div>
                <div className="cardFoot">
                  <span className="badge">{p.mood}</span>
                  <button className="btn small" onClick={() => playPlaylist(p)}>
                    ▶ Play
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="bottomBar">
          <div className="npLeft">
            <div className="npArt" aria-hidden />
            <div className="npMeta">
              <div className="npTitle">{nowPlaying.title}</div>
              <div className="npArtist">{nowPlaying.artist}</div>
            </div>
          </div>

          <div className="npCenter">
            <input
              className="slider"
              type="range"
              min="0"
              max={nowPlaying.duration}
              value={nowPlaying.progress}
              onChange={scrub}
              aria-label="Playback progress"
            />
            <div className="timeRow">
              <span>{formatTime(nowPlaying.progress)}</span>
              <span>{formatTime(nowPlaying.duration)}</span>
            </div>
          </div>

          <div className="npRight">
            <button className="btn ghost small" onClick={() => alert("Pretend we shuffled squares.")}>Shuffle</button>
            <button className="btn ghost small" onClick={() => alert("Repeat… but squared.")}>Repeat</button>
          </div>
        </footer>
      </main>
    </div>
  );
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}
