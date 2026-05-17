import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Purpose", href: "#purpose" },
  { label: "Features", href: "#features" },
  { label: "Team", href: "#team" },
];

const FEATURES = [
  {
    gif: "https://i.gifer.com/7VE.gif",
    title: "Pixel Characters",
    desc: "Craft your own 8-bit avatars using our easy drag-and-drop editor.",
    border: "#ff69b4",
    glow: "rgba(255,105,180,0.35)",
  },
  {
    gif: "https://i.gifer.com/3WkZ.gif",
    title: "Color Palettes",
    desc: "Pick from curated pixel palettes to perfect your artwork.",
    border: "#00d9ff",
    glow: "rgba(0,217,255,0.35)",
  },
  {
    gif: "https://i.pinimg.com/originals/02/4c/e6/024ce689288d2daba9b59093dad80e31.gif",
    title: "Community Gallery",
    desc: "Browse others' creations and upload your own for the world to see.",
    border: "#ffa500",
    glow: "rgba(255,165,0,0.35)",
  },
  {
    gif: "https://i.gifer.com/78zD.gif",
    title: "Coming Soon",
    desc: "Pixel animations, sprite sheets, and collab tools are on the way!",
    border: "#7cfc00",
    glow: "rgba(124,252,0,0.35)",
  },
];

const TEAM = [
  { name: "AsahiPie", img: "https://i.redd.it/gp82xd4znd781.jpg", role: "Founder" },
  { name: "Ambasing", img: "https://th.bing.com/th/id/OIP.DEN-m3i1fM4ttSjtCVIhpAHaHa?rs=1&pid=ImgDetMain", role: "Developer" },
  { name: "RandomGura", img: "https://art.ngfiles.com/images/5080000/5080082_26771_meiwowowo_gawr-gura-fanart.ca6bc78d1bcf9e91e277841c608f5d60.jpg?f1695846752", role: "Artist" },
  { name: "Ambaturock", img: "https://preview.redd.it/kev-seeing-raiden-attack-world-marshall-headquarters-he-is-v0-gdbjz940yi0b1.jpg?auto=webp&s=a93c90b8b24e2c587d4bef41bc658d94be84b2e9", role: "Designer" },
];

const SOCIALS = [
  { icon: "fab fa-facebook", href: "https://www.facebook.com/pan.weiijin", color: "#1877f2" },
  { icon: "fab fa-instagram", href: "https://www.instagram.com/3than_1110/", color: "#e1306c" },
  { icon: "fab fa-pinterest", href: "https://www.pinterest.com/asahisanp/", color: "#e60023" },
  { icon: "fab fa-twitter", href: "#", color: "#1da1f2" },
  { icon: "fab fa-reddit", href: "#", color: "#ff4500" },
  { icon: "fab fa-discord", href: "#", color: "#7289da" },
];

function useInView(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function AnimSection({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Loading({ done }) {
  const letters = "LOADING...".split("");
  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0a0010",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 9999,
      opacity: done ? 0 : 1,
      pointerEvents: done ? "none" : "all",
      transition: "opacity 0.7s ease",
    }}>
      <div style={{ display: "flex", gap: 4 }}>
        {letters.map((l, i) => (
          <span key={i} style={{
            fontFamily: "'Pixelify Sans', sans-serif",
            fontSize: "3rem", color: "#fff",
            display: "inline-block",
            animation: `bounce 1s ${i * 0.1}s infinite ease-in-out`,
            textShadow: "0 0 12px #a855f7",
          }}>{l}</span>
        ))}
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}`}</style>
    </div>
  );
}

function Header({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const nm = {
    background: scrolled
      ? "rgba(10,0,20,0.85)"
      : "linear-gradient(135deg,rgba(75,0,130,0.9),rgba(30,0,60,0.9))",
    backdropFilter: "blur(12px)",
    boxShadow: scrolled ? "0 4px 30px rgba(168,85,247,0.25)" : "none",
    transition: "all 0.4s ease",
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    padding: "12px 32px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    borderBottom: scrolled ? "1px solid rgba(168,85,247,0.3)" : "none",
  };
  return (
    <header style={nm}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setPage("home")}>
        <img src="https://media.tenor.com/8HaTOA3o0OoAAAAi/pixel-cat.gif" style={{ width: 42, height: 42, borderRadius: "50%", border: "2px solid #a855f7" }} alt="logo" />
        <span style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.4rem", color: "#fff", letterSpacing: 2 }}>
          ✦ Pixelator ✦
        </span>
      </div>

      {/* Desktop Nav */}
      <nav style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {NAV_LINKS.map(l => (
          <a key={l.label} href={l.href} style={{
            color: "rgba(255,255,255,0.8)", textDecoration: "none",
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1rem",
            transition: "color 0.3s, transform 0.3s",
            display: "inline-block",
          }}
            onMouseEnter={e => { e.target.style.color = "#c084fc"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.color = "rgba(255,255,255,0.8)"; e.target.style.transform = "translateY(0)"; }}
          >{l.label}</a>
        ))}
      </nav>

      {/* Auth Buttons */}
      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={() => setPage("login")}
          style={{
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "0.95rem",
            padding: "8px 20px", borderRadius: 8, cursor: "pointer",
            background: "transparent", color: "#fff",
            border: "1.5px solid rgba(255,255,255,0.5)",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.1)"; e.target.style.borderColor = "#a855f7"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(255,255,255,0.5)"; }}
        >Login</button>
        <button
          onClick={() => setPage("signup")}
          style={{
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "0.95rem",
            padding: "8px 20px", borderRadius: 8, cursor: "pointer",
            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
            color: "#fff", border: "none",
            boxShadow: "0 4px 15px rgba(168,85,247,0.4)",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.target.style.boxShadow = "0 6px 20px rgba(168,85,247,0.6)"; e.target.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.target.style.boxShadow = "0 4px 15px rgba(168,85,247,0.4)"; e.target.style.transform = "translateY(0)"; }}
        >Sign Up</button>
      </div>
    </header>
  );
}

function NeuCard({ children, style = {}, glow = "rgba(168,85,247,0.2)" }) {
  return (
    <div style={{
      background: "linear-gradient(145deg,#1a0a2e,#0f0620)",
      borderRadius: 20,
      border: "1px solid rgba(168,85,247,0.2)",
      boxShadow: `0 8px 32px ${glow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
      padding: "28px 24px",
      ...style,
    }}>
      {children}
    </div>
  );
}

function Hero() {
  const colors = ["#FF0000","#FF7F00","#FFFF00","#00FF00","#0000FF","#00d9ff","#9400D3","#FF1493","#FF4500"];
  const word = "Pixelator".split("");
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      textAlign: "center", position: "relative", overflow: "hidden",
      background: "radial-gradient(ellipse at 50% 0%,#2d0060 0%,#0a0010 60%)",
      paddingTop: 80,
    }}>
      {/* BG grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.07,
        backgroundImage: "linear-gradient(rgba(168,85,247,1) 1px,transparent 1px),linear-gradient(90deg,rgba(168,85,247,1) 1px,transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      {/* Floating orbs */}
      <div style={{ position: "absolute", top: "15%", left: "10%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.3),transparent)", filter: "blur(30px)", animation: "float 6s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle,rgba(168,85,247,0.25),transparent)", filter: "blur(25px)", animation: "float 8s ease-in-out infinite reverse" }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 800, padding: "0 20px" }}>
        <div style={{ marginBottom: 16 }}>
          <img src="https://media.tenor.com/qFCTy8eqLTcAAAAi/hi.gif" style={{ width: 60, height: 60 }} alt="" />
        </div>
        <h1 style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "clamp(3.5rem,10vw,7rem)", margin: "0 0 16px", lineHeight: 1 }}>
          {word.map((l, i) => (
            <span key={i} style={{ color: colors[i % colors.length], display: "inline-block", animation: `letterFloat ${1.5 + i * 0.1}s ease-in-out ${i * 0.05}s infinite alternate`, textShadow: `0 0 20px ${colors[i % colors.length]}80` }}>{l}</span>
          ))}
        </h1>
        <p style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.3rem", color: "rgba(255,255,255,0.7)", marginBottom: 40 }}>
          The ideal web for pixel art, ideas, and creativity!
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.1rem",
            padding: "14px 36px", borderRadius: 12, cursor: "pointer",
            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
            color: "#fff", border: "none",
            boxShadow: "0 8px 25px rgba(168,85,247,0.5)",
            transition: "all 0.3s", transform: "perspective(1px) translateZ(0)",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.03)"; e.currentTarget.style.boxShadow = "0 12px 35px rgba(168,85,247,0.7)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(168,85,247,0.5)"; }}
          >Dive In ↓</button>
          <a href="#features" style={{
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.1rem",
            padding: "14px 36px", borderRadius: 12, cursor: "pointer",
            background: "transparent", color: "#c084fc",
            border: "1.5px solid #7c3aed", textDecoration: "none",
            transition: "all 0.3s", display: "inline-block",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(124,58,237,0.15)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >Explore Features</a>
        </div>
      </div>
      <style>{`
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
        @keyframes letterFloat{from{transform:translateY(0)}to{transform:translateY(-8px)}}
      `}</style>
    </section>
  );
}

function AboutSection() {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <section id="about" ref={ref} style={{ padding: "100px 32px", background: "linear-gradient(180deg,#0a0010,#0f0020)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(-50px)", transition: "all 0.9s ease" }}>
          <span style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#a855f7", fontSize: "0.9rem", letterSpacing: 3, textTransform: "uppercase" }}>Who We Are</span>
          <h2 style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "clamp(2rem,4vw,3.5rem)", margin: "12px 0 20px", color: "#fff", lineHeight: 1.2 }}>
            Welcome to <br /><span style={{ color: "#c084fc" }}>Pixelatorian!</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Embark on a digital journey where creativity meets code. Pixelator is a place where anyone can design pixelated characters, share their artwork, and get inspired by a whole community of digital artists.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
            {["🎨 Design", "🌍 Share", "✨ Inspire"].map(t => (
              <span key={t} style={{
                fontFamily: "'Pixelify Sans',sans-serif",
                padding: "8px 18px", borderRadius: 8,
                background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)",
                color: "#c084fc", fontSize: "0.95rem",
              }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(50px)", transition: "all 0.9s ease 0.2s" }}>
          <NeuCard style={{ padding: 0, overflow: "hidden", position: "relative" }}>
            <div style={{
              backgroundImage: "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('https://media1.giphy.com/media/NKEt9elQ5cR68/giphy.gif')",
              backgroundSize: "cover", backgroundPosition: "center",
              height: 320, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ textAlign: "center" }}>
                <img src="https://media.tenor.com/qFCTy8eqLTcAAAAi/hi.gif" style={{ width: 70, height: 70 }} alt="" />
                <p style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.2rem", color: "#fff", marginTop: 12 }}>Where Pixels Come Alive!</p>
              </div>
            </div>
          </NeuCard>
        </div>
      </div>
    </section>
  );
}

function PurposeSection() {
  const items = [
    "Let everyone design and express their ideas freely.",
    "Create a space to share pixel art with the world.",
    "Give creators a reference for inspiration.",
  ];
  return (
    <section id="purpose" style={{ padding: "100px 32px", background: "#0a0010", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://c.tenor.com/2H2fBP1-BJMAAAAd/pixel.gif')", backgroundSize: "cover", opacity: 0.06 }} />
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center" }}>
        <AnimSection>
          <span style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#a855f7", fontSize: "0.9rem", letterSpacing: 3, textTransform: "uppercase" }}>Our Mission</span>
          <h2 style={{ fontFamily: "'MedievalSharp',cursive", fontSize: "clamp(2.5rem,5vw,4rem)", margin: "12px 0 60px", color: "#fff" }}>Website Purpose</h2>
        </AnimSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {items.map((item, i) => (
            <AnimSection key={i} delay={i * 0.15}>
              <NeuCard glow={`rgba(168,85,247,${0.15 + i * 0.05})`} style={{ textAlign: "left", height: "100%" }}>
                <div style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "2rem", color: "#a855f7", marginBottom: 12 }}>
                  {["🎯","🤝","💡"][i]}
                </div>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", lineHeight: 1.7, margin: 0 }}>{item}</p>
              </NeuCard>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" style={{ padding: "100px 32px", background: "linear-gradient(180deg,#0f0020,#0a0010)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://media3.giphy.com/media/AO5qaphTxRnyw/giphy.gif')", backgroundSize: "cover", opacity: 0.04 }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimSection style={{ textAlign: "center", marginBottom: 60 }}>
          <span style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#a855f7", fontSize: "0.9rem", letterSpacing: 3, textTransform: "uppercase" }}>What You Can Do</span>
          <h2 style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", margin: "12px 0 0", color: "#fff" }}>
            Explore the Features
          </h2>
        </AnimSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 28 }}>
          {FEATURES.map((f, i) => (
            <AnimSection key={i} delay={i * 0.12}>
              <div style={{
                background: "linear-gradient(145deg,#1a0a2e,#0f0620)",
                borderRadius: 20, overflow: "hidden",
                border: `1px solid ${f.border}55`,
                boxShadow: `0 8px 32px ${f.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-8px) rotateX(3deg)";
                  e.currentTarget.style.boxShadow = `0 20px 40px ${f.glow}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0) rotateX(0)";
                  e.currentTarget.style.boxShadow = `0 8px 32px ${f.glow}`;
                }}
              >
                <div style={{ height: 180, overflow: "hidden" }}>
                  <img src={f.gif} alt={f.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "20px 18px" }}>
                  <h3 style={{ fontFamily: "'Pixelify Sans',sans-serif", color: f.border, fontSize: "1.2rem", margin: "0 0 10px" }}>{f.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
        <AnimSection style={{ textAlign: "center", marginTop: 60 }} delay={0.5}>
          <button style={{
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.2rem",
            padding: "16px 44px", borderRadius: 14, cursor: "pointer",
            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
            color: "#fff", border: "none",
            boxShadow: "0 8px 30px rgba(168,85,247,0.5)",
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(168,85,247,0.7)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(168,85,247,0.5)"; }}
          >Start Creating Now!</button>
        </AnimSection>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="team" style={{ padding: "100px 32px", background: "#0a0010" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <AnimSection style={{ marginBottom: 60 }}>
          <span style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#a855f7", fontSize: "0.9rem", letterSpacing: 3, textTransform: "uppercase" }}>The Crew</span>
          <h2 style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", margin: "12px 0 0", color: "#fff" }}>Meet the Creators</h2>
        </AnimSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 24 }}>
          {TEAM.map((m, i) => (
            <AnimSection key={i} delay={i * 0.15}>
              <NeuCard style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}>
                <div style={{
                  height: 220, overflow: "hidden", position: "relative",
                  transition: "transform 0.4s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                >
                  <img src={m.img} alt={m.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%,rgba(10,0,20,0.9))" }} />
                </div>
                <div style={{ padding: "16px" }}>
                  <p style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#fff", fontSize: "1.05rem", margin: "0 0 4px" }}>{m.name}</p>
                  <p style={{ color: "#a855f7", fontSize: "0.85rem", margin: 0 }}>{m.role}</p>
                </div>
              </NeuCard>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "linear-gradient(180deg,#0f0020,#0a0010)", borderTop: "1px solid rgba(168,85,247,0.2)", padding: "60px 32px 30px", textAlign: "center" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.6rem", color: "#c084fc", marginBottom: 8 }}>✦ Pixelator ✦</div>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: 32 }}>The home of pixel art and creativity.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 32 }}>
          {SOCIALS.map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{
              width: 44, height: 44, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", textDecoration: "none",
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = s.color; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${s.color}40`; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <i className={s.icon} />
            </a>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24 }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }}>
            📱 +60 11 1217 2694 &nbsp;|&nbsp; +60 11 5956 0223<br />
            © 2025 Pixelator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function AuthCard({ title, isLogin, onBack }) {
  const [pw, setPw] = useState("");
  const [cpw, setCpw] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("error");

  const validate = () => {
    if (!isLogin) {
      if (pw.length < 8) { setMsg("Password must be at least 8 characters."); setMsgType("error"); return; }
      if (!/[A-Z]/.test(pw)) { setMsg("Password needs an uppercase letter."); setMsgType("error"); return; }
      if (!/[a-z]/.test(pw)) { setMsg("Password needs a lowercase letter."); setMsgType("error"); return; }
      if (!/\d/.test(pw)) { setMsg("Password needs a number."); setMsgType("error"); return; }
      if (!/[^A-Za-z0-9]/.test(pw)) { setMsg("Password needs a symbol."); setMsgType("error"); return; }
      if (pw !== cpw) { setMsg("Passwords do not match."); setMsgType("error"); return; }
      setMsg("Registration successful! ✅"); setMsgType("success");
    } else {
      setMsg("Logged in successfully! ✅"); setMsgType("success");
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(168,85,247,0.3)",
    background: "rgba(168,85,247,0.08)", color: "#fff", fontSize: "0.95rem",
    fontFamily: "'Pixelify Sans',sans-serif", outline: "none", boxSizing: "border-box",
    transition: "border-color 0.3s",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at 50% 0%,#2d0060,#0a0010)",
      backgroundImage: "linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url('https://media1.giphy.com/media/NKEt9elQ5cR68/giphy.gif')",
      backgroundSize: "cover", backgroundPosition: "center", paddingTop: 80, paddingBottom: 40,
    }}>
      <div style={{
        width: "100%", maxWidth: 420, padding: "0 20px",
        animation: "slideUp 0.5s ease",
      }}>
        <NeuCard>
          <button onClick={onBack} style={{
            background: "none", border: "none", color: "#a855f7", cursor: "pointer",
            fontFamily: "'Pixelify Sans',sans-serif", fontSize: "0.9rem", marginBottom: 20, padding: 0,
          }}>← Back to Home</button>
          <h2 style={{ fontFamily: "'Pixelify Sans',sans-serif", color: "#fff", fontSize: "1.8rem", textAlign: "center", marginBottom: 8 }}>{title}</h2>
          <p style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", fontSize: "0.85rem", marginBottom: 24 }}>with your WebPen account</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {["https://facebook.com/","https://instagram.com/"].map((h, i) => (
              <a key={i} href={h} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                padding: "12px", borderRadius: 10, textDecoration: "none", color: "#fff",
                border: "1px solid rgba(168,85,247,0.25)", background: "rgba(168,85,247,0.08)",
                fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1rem", transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(168,85,247,0.18)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(168,85,247,0.08)"; }}
              >
                <i className={i === 0 ? "fab fa-facebook" : "fab fa-instagram"} />
                {isLogin ? "Login" : "Sign up"} with {i === 0 ? "Facebook" : "Instagram"}
              </a>
            ))}
          </div>

          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", margin: "20px 0", fontSize: "0.9rem" }}>─── OR ───</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {!isLogin && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input placeholder="First Name" style={inputStyle} />
                <input placeholder="Last Name" style={inputStyle} />
              </div>
            )}
            <input placeholder="Username" style={inputStyle} />
            <input type="password" placeholder="Password" style={inputStyle} value={pw} onChange={e => setPw(e.target.value)} />
            {!isLogin && (
              <>
                <input type="password" placeholder="Confirm Password" style={inputStyle} value={cpw} onChange={e => setCpw(e.target.value)} />
                <input placeholder="Email" style={inputStyle} />
              </>
            )}
            {msg && (
              <div style={{
                padding: "10px 14px", borderRadius: 8, fontSize: "0.85rem", fontFamily: "'Pixelify Sans',sans-serif",
                background: msgType === "success" ? "rgba(124,252,0,0.1)" : "rgba(255,0,0,0.1)",
                border: `1px solid ${msgType === "success" ? "rgba(124,252,0,0.3)" : "rgba(255,0,0,0.3)"}`,
                color: msgType === "success" ? "#7cfc00" : "#ff6b6b",
              }}>{msg}</div>
            )}
            <button onClick={validate} style={{
              fontFamily: "'Pixelify Sans',sans-serif", fontSize: "1.05rem",
              padding: "13px", borderRadius: 10, cursor: "pointer",
              background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff", border: "none",
              boxShadow: "0 6px 20px rgba(168,85,247,0.4)", marginTop: 4, transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(168,85,247,0.6)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(168,85,247,0.4)"; }}
            >{isLogin ? "Login" : "Register"}</button>
          </div>
        </NeuCard>
      </div>
      <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState("home");

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&family=MedievalSharp&display=swap" rel="stylesheet" />
      <Loading done={loaded} />

      {page === "home" && (
        <>
          <Header page={page} setPage={setPage} />
          <main style={{ background: "#0a0010", color: "#fff" }}>
            <Hero />
            <AboutSection />
            <PurposeSection />
            <FeaturesSection />
            <TeamSection />
          </main>
          <Footer />
        </>
      )}
      {page === "login" && <AuthCard title="Login" isLogin={true} onBack={() => setPage("home")} />}
      {page === "signup" && <AuthCard title="Sign Up" isLogin={false} onBack={() => setPage("home")} />}
    </>
  );
}
