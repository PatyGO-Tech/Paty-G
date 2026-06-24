"use client";

export default function Home() {
  return (
    <div style={{ background: "var(--base)", minHeight: "100vh", color: "var(--cream)" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "2rem 3rem",
        background: "linear-gradient(to bottom, rgba(17,17,16,0.95) 0%, transparent 100%)",
      }}>
        <span style={{
          fontFamily: "var(--font-serif)", fontWeight: 300, fontSize: "1.1rem",
          letterSpacing: "0.15em", color: "var(--copper)",
        }}>
          PATRICIA G.
        </span>
        <ul style={{
          display: "flex", gap: "2.5rem", listStyle: "none",
          fontSize: "0.65rem", letterSpacing: "0.25em", fontWeight: 200,
        }}>
          {["ARCHITEKTUR", "VITALITÄT", "GLORIA", "BEGEGNUNG"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} style={{
                color: "var(--secondary)", textDecoration: "none",
                transition: "color 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--copper)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--secondary)")}
              >
                {item}.
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section style={{
        position: "relative", height: "100vh",
        display: "flex", flexDirection: "column",
        justifyContent: "flex-end", padding: "0 3rem 5rem",
        background: `linear-gradient(135deg, #0c0b0a 0%, #1a1614 50%, #0f0e0c 100%)`,
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 70% 60%, rgba(181,134,90,0.06) 0%, transparent 60%)",
        }} />

        <div style={{ position: "relative", maxWidth: "700px" }}>
          <p style={{
            fontSize: "0.6rem", letterSpacing: "0.4em", fontWeight: 200,
            color: "var(--muted)", marginBottom: "1.5rem",
          }}>
            FRANKFURT AM MAIN · EST. 2026
          </p>
          <h1 style={{
            fontFamily: "var(--font-serif)", fontWeight: 300,
            fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1.0,
            letterSpacing: "-0.01em", color: "var(--cream)",
          }}>
            THE ART<br />
            OF <em style={{ color: "var(--copper)", fontStyle: "italic" }}>BECOMING.</em>
          </h1>
          <p style={{
            marginTop: "2rem", fontSize: "0.85rem", lineHeight: 1.9,
            color: "var(--secondary)", maxWidth: "420px", fontWeight: 300,
          }}>
            Eine Synthese aus digitaler Intelligenz,<br />
            körperlicher Kraft und spiritueller Tiefe.
          </p>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "2.5rem", right: "3rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
        }}>
          <div style={{
            width: "24px", height: "40px", border: "1px solid var(--border)",
            borderRadius: "12px", display: "flex", justifyContent: "center", paddingTop: "6px",
          }}>
            <div style={{
              width: "1px", height: "8px", background: "var(--copper)",
              animation: "scrollDot 2s ease-in-out infinite",
            }} />
          </div>
          <p style={{ fontSize: "0.55rem", letterSpacing: "0.3em", color: "var(--muted)", fontWeight: 200 }}>SCROLL</p>
        </div>

        <style>{`
          @keyframes scrollDot {
            0%, 100% { opacity: 1; transform: translateY(0); }
            50% { opacity: 0.3; transform: translateY(6px); }
          }
          @keyframes gloriaPulse {
            0%, 100% { transform: scale(1); opacity: 0.4; }
            50% { transform: scale(1.8); opacity: 0.08; }
          }
        `}</style>
      </section>

      {/* 2×2 GRID */}
      <section style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "1px", background: "var(--border)",
        borderTop: "1px solid var(--border)",
      }}>
        {[
          {
            id: "architektur",
            num: "I",
            title: "ARCHITEKTUR",
            sub: "KI & Digitale Intelligenz",
            desc: "Prozess-Struktur, DORA-Compliance und KI-gestützte Vertragsassistenz. Wo Logik auf Eleganz trifft.",
            accent: false,
          },
          {
            id: "vitalität",
            num: "II",
            title: "VITALITÄT",
            sub: "Kraft & Bewegung",
            desc: "Zertifizierte Trainerin. Kein Studio-Klischee — sondern die Ästhetik eines Muskels in voller Konzentration.",
            accent: false,
          },
          {
            id: "gloria",
            num: "III",
            title: "GLORIA",
            sub: "Reflexion & Selbstwahrnehmung",
            desc: "Nicht ein Tool. Ein Partner. Ein intelligentes System zur Selbstreflexion — das Herzstück dieser Seite.",
            accent: true,
          },
          {
            id: "begegnung",
            num: "IV",
            title: "BEGEGNUNG",
            sub: "Stille & Empathie",
            desc: "Der Raum der Stille. Ich bin hier, wenn du zuhören oder sprechen willst.",
            accent: false,
          },
        ].map((pillar) => (
          <div
            key={pillar.id}
            id={pillar.id}
            style={{
              background: "var(--base)",
              padding: "4rem 3rem",
              position: "relative",
              overflow: "hidden",
              cursor: "default",
              minHeight: "320px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget.querySelector(".pillar-line") as HTMLElement;
              if (el) el.style.width = "100%";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget.querySelector(".pillar-line") as HTMLElement;
              if (el) el.style.width = "0%";
            }}
          >
            <div style={{
              position: "absolute", top: "2.5rem", left: "3rem",
              fontSize: "0.6rem", letterSpacing: "0.4em",
              color: pillar.accent ? "var(--copper)" : "var(--border)",
              fontWeight: 200,
            }}>
              {pillar.num}
            </div>

            {pillar.id === "gloria" && (
              <div style={{
                position: "absolute", top: "2.5rem", right: "3rem",
                width: "8px", height: "8px", borderRadius: "50%",
                background: "var(--copper)",
              }}>
                <div style={{
                  position: "absolute", inset: "-5px", borderRadius: "50%",
                  border: "0.5px solid var(--copper)", opacity: 0.4,
                  animation: "gloriaPulse 2.5s ease-in-out infinite",
                }} />
              </div>
            )}

            <p style={{
              fontSize: "0.6rem", letterSpacing: "0.3em", fontWeight: 200,
              color: "var(--muted)", marginBottom: "0.75rem",
            }}>
              {pillar.sub}
            </p>
            <h2 style={{
              fontFamily: "var(--font-serif)", fontWeight: 300,
              fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
              letterSpacing: "0.08em",
              color: pillar.accent ? "var(--copper)" : "var(--cream)",
              marginBottom: "1.25rem",
              fontStyle: pillar.id === "gloria" ? "italic" : "normal",
            }}>
              {pillar.title}
            </h2>
            <p style={{
              fontSize: "0.8rem", lineHeight: 1.85,
              color: "var(--muted)", maxWidth: "340px", fontWeight: 300,
            }}>
              {pillar.desc}
            </p>

            <div className="pillar-line" style={{
              position: "absolute", bottom: 0, left: 0,
              height: "1px", width: "0%",
              background: "var(--copper)",
              transition: "width 0.5s ease",
            }} />
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem 3rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{
          fontFamily: "var(--font-serif)", fontWeight: 300,
          fontSize: "0.85rem", color: "var(--muted)", letterSpacing: "0.1em",
        }}>
          PATRICIA G. © 2026
        </span>
        <span style={{
          fontSize: "0.6rem", letterSpacing: "0.3em",
          color: "var(--border)", fontWeight: 200,
        }}>
          FRANKFURT AM MAIN
        </span>
      </footer>

    </div>
  );
}
