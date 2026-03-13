import { useState, useEffect, useRef } from "react";

/* ── STICK FIGURE SVGs ── */
const StickHero = () => (
  <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',maxWidth:340}}>
    {/* Figure 1 - sitting, offering flower */}
    <circle cx="100" cy="60" r="28" stroke="#222" strokeWidth="3" fill="white"/>
    <line x1="100" y1="88" x2="100" y2="155" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="100" y1="110" x2="68" y2="135" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="100" y1="110" x2="140" y2="100" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    {/* flower in hand */}
    <circle cx="148" cy="96" r="7" fill="#FF8FAB" stroke="#222" strokeWidth="2"/>
    <line x1="148" y1="103" x2="148" y2="118" stroke="#5a9e5a" strokeWidth="2"/>
    {/* sitting legs */}
    <line x1="100" y1="155" x2="72" y2="185" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="100" y1="155" x2="128" y2="185" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="72" y1="185" x2="55" y2="185" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="128" y1="185" x2="145" y2="185" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    {/* sad mouth */}
    <path d="M88 72 Q100 65 112 72" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* eyes */}
    <circle cx="92" cy="58" r="3" fill="#222"/>
    <circle cx="108" cy="58" r="3" fill="#222"/>

    {/* Figure 2 - standing, thinking */}
    <circle cx="230" cy="55" r="28" stroke="#222" strokeWidth="3" fill="white"/>
    <line x1="230" y1="83" x2="230" y2="155" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="230" y1="105" x2="200" y2="125" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    {/* hand on chin */}
    <line x1="230" y1="105" x2="258" y2="90" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="258" y1="90" x2="255" y2="72" stroke="#222" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="230" y1="155" x2="215" y2="190" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    <line x1="230" y1="155" x2="245" y2="190" stroke="#222" strokeWidth="3" strokeLinecap="round"/>
    {/* neutral mouth */}
    <line x1="220" y1="67" x2="240" y2="67" stroke="#222" strokeWidth="2.5" strokeLinecap="round"/>
    {/* eyes */}
    <circle cx="222" cy="52" r="3" fill="#222"/>
    <circle cx="238" cy="52" r="3" fill="#222"/>
    {/* thought dots */}
    <circle cx="262" cy="38" r="3" fill="#aaa"/>
    <circle cx="272" cy="28" r="5" fill="#aaa"/>
    <circle cx="285" cy="16" r="7" fill="#aaa" opacity="0.7"/>
  </svg>
);

const StickWriter = () => (
  <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:110,height:110}}>
    <circle cx="80" cy="38" r="24" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="80" y1="62" x2="80" y2="120" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="80" y1="85" x2="55" y2="105" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="80" y1="85" x2="108" y2="108" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="80" y1="120" x2="62" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="80" y1="120" x2="98" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    {/* pencil */}
    <rect x="100" y="100" width="10" height="32" rx="2" fill="#FFD700" stroke="#333" strokeWidth="1.5" transform="rotate(-30 100 100)"/>
    <polygon points="100,132 110,132 105,144" fill="#ffaa44" stroke="#333" strokeWidth="1"/>
    {/* stars */}
    <text x="30" y="40" fontSize="16" fill="#FFD700">★</text>
    <text x="118" y="55" fontSize="12" fill="#FFD700">★</text>
    {/* smile */}
    <path d="M70 42 Q80 50 90 42" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <circle cx="73" cy="34" r="2.5" fill="#333"/>
    <circle cx="87" cy="34" r="2.5" fill="#333"/>
  </svg>
);

const StickEmotions = () => (
  <svg viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:120,height:110}}>
    {/* happy figure */}
    <circle cx="60" cy="38" r="22" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="60" y1="60" x2="60" y2="115" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="60" y1="78" x2="38" y2="95" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="60" y1="78" x2="82" y2="95" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="60" y1="115" x2="45" y2="140" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="60" y1="115" x2="75" y2="140" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 42 Q60 52 70 42" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <circle cx="54" cy="34" r="2.5" fill="#333"/>
    <circle cx="66" cy="34" r="2.5" fill="#333"/>
    <heart x="65" y="28"/>
    <text x="68" y="28" fontSize="14">❤️</text>
    {/* sad figure */}
    <circle cx="125" cy="45" r="22" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="125" y1="67" x2="125" y2="120" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="125" y1="85" x2="103" y2="102" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="125" y1="85" x2="147" y2="102" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="125" y1="120" x2="110" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="125" y1="120" x2="140" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M115 52 Q125 44 135 52" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <circle cx="119" cy="41" r="2.5" fill="#333"/>
    <circle cx="131" cy="41" r="2.5" fill="#333"/>
    {/* tear */}
    <ellipse cx="133" cy="50" rx="2" ry="3" fill="#88ccff"/>
  </svg>
);

const StickAnon = () => (
  <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:130,height:110}}>
    {/* figure 1 whispering */}
    <circle cx="68" cy="40" r="22" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="68" y1="62" x2="68" y2="118" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="68" y1="80" x2="46" y2="97" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="68" y1="80" x2="96" y2="75" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="68" y1="118" x2="53" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="68" y1="118" x2="83" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="62" cy="36" r="2.5" fill="#333"/>
    <circle cx="74" cy="36" r="2.5" fill="#333"/>
    <line x1="60" y1="46" x2="76" y2="46" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
    {/* shush hand */}
    <line x1="96" y1="75" x2="98" y2="58" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
    {/* figure 2 curious */}
    <circle cx="148" cy="40" r="22" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="148" y1="62" x2="148" y2="118" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="148" y1="80" x2="126" y2="97" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="148" y1="80" x2="170" y2="97" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="148" y1="118" x2="133" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="148" y1="118" x2="163" y2="148" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="142" cy="36" r="2.5" fill="#333"/>
    <circle cx="154" cy="36" r="2.5" fill="#333"/>
    <circle cx="148" cy="47" r="2" fill="#333"/>
  </svg>
);

const StickFooter = () => (
  <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',maxWidth:300}}>
    {/* figure 1 */}
    <circle cx="110" cy="50" r="30" stroke="#333" strokeWidth="3" fill="white"/>
    <line x1="110" y1="80" x2="110" y2="148" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="110" y1="105" x2="82" y2="125" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="110" y1="105" x2="145" y2="112" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="110" y1="148" x2="90" y2="178" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="110" y1="148" x2="130" y2="178" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <path d="M98 56 Q110 68 122 56" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <circle cx="103" cy="44" r="3" fill="#333"/>
    <circle cx="117" cy="44" r="3" fill="#333"/>
    {/* closed happy eyes */}
    <path d="M102 44 Q105 40 108 44" stroke="#333" strokeWidth="2" fill="none"/>
    <path d="M115 44 Q118 40 121 44" stroke="#333" strokeWidth="2" fill="none"/>
    {/* heart */}
    <text x="132" y="108" fontSize="16">❤️</text>
    {/* figure 2 */}
    <circle cx="210" cy="55" r="28" stroke="#333" strokeWidth="3" fill="white"/>
    <line x1="210" y1="83" x2="210" y2="148" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="210" y1="105" x2="185" y2="122" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="210" y1="105" x2="235" y2="122" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="210" y1="148" x2="193" y2="178" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <line x1="210" y1="148" x2="227" y2="178" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
    <path d="M199 62 Q210 73 221 62" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <circle cx="203" cy="49" r="3" fill="#333"/>
    <circle cx="217" cy="49" r="3" fill="#333"/>
    {/* small child figure */}
    <circle cx="158" cy="110" r="16" stroke="#333" strokeWidth="2.5" fill="white"/>
    <line x1="158" y1="126" x2="158" y2="160" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="158" y1="138" x2="144" y2="150" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="158" y1="138" x2="172" y2="150" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="158" y1="160" x2="148" y2="178" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="158" y1="160" x2="168" y2="178" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M151 116 Q158 122 165 116" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <circle cx="153" cy="107" r="2" fill="#333"/>
    <circle cx="163" cy="107" r="2" fill="#333"/>
  </svg>
);

/* ── MAIN APP ── */
export default function App() {
  const [story, setStory] = useState("");
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = () => {
    if (!story.trim() || story.length < 20 || !checked) return;
    setSubmitted(true);
  };

  return (
    <div style={styles.root}>
      {/* ── NAV ── */}
      <nav style={{ ...styles.nav, boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "none" }}>
        <div style={styles.navInner}>
          <span style={styles.logo}>
            <span style={{ color: "#6b7bff" }}>LivingOne</span>
            <span style={{ color: "#ff6b9d" }}>Life</span>
          </span>
          {/* Desktop links */}
          <div style={styles.navLinks}>
            <button style={styles.navLink} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
            <button style={styles.navLink} onClick={() => scrollTo("about")}>About</button>
            <a href="https://www.instagram.com/one.soul_0/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noreferrer" style={styles.navLink}>Instagram</a>
            <button style={styles.navCta} onClick={() => scrollTo("share")}>Share Your Story</button>
          </div>
          {/* Mobile hamburger */}
          <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            <span style={{ ...styles.bar, transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ ...styles.bar, opacity: menuOpen ? 0 : 1 }} />
            <span style={{ ...styles.bar, transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
        {menuOpen && (
          <div style={styles.mobileMenu}>
            <button style={styles.mobileLink} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
            <button style={styles.mobileLink} onClick={() => scrollTo("about")}>About</button>
            <a href="https://www.instagram.com/one.soul_0/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noreferrer" style={styles.mobileLink}>Instagram</a>
            <button style={{ ...styles.mobileLink, ...styles.mobileCta }} onClick={() => scrollTo("share")}>Share Your Story</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <div style={styles.heroBadge}>✨ 100% Anonymous &nbsp;·&nbsp; Real Stories Only</div>
            <h1 style={styles.heroH1}>Beyond what AI<br />can make</h1>
            <p style={styles.heroSub}>Your emotions, our stories</p>
            <p style={styles.heroDesc}>
              We live through moments that no AI can imagine.<br />
              Share yours as a stick figure story — raw, real, and human.
            </p>
            <div style={styles.heroActions}>
              <button style={styles.heroCta} onClick={() => scrollTo("share")}>Share Your Story</button>
              <button style={styles.heroSecondary} onClick={() => scrollTo("testimonials")}>Read Stories</button>
            </div>
            <div style={styles.heroStats}>
              <span style={styles.statItem}>🖊️ <strong>500+</strong> Stories shared</span>
              <span style={styles.statDivider}>|</span>
              <span style={styles.statItem}>❤️ <strong>12k+</strong> People felt seen</span>
            </div>
          </div>
          <div style={styles.heroImg}>
            <StickHero />
          </div>
        </div>
      </section>

      {/* ── CARDS ── */}
      <section id="about" style={styles.cards}>
        <div style={styles.cardsGrid}>
          <div style={{ ...styles.card, background: "#eef2ff" }}>
            <div style={styles.cardImg}><StickWriter /></div>
            <h3 style={styles.cardTitle}>Why Stick Figures?</h3>
            <p style={styles.cardText}>Old school drawings that connect us all.</p>
          </div>
          <div style={{ ...styles.card, background: "#fff4ec" }}>
            <div style={styles.cardImg}><StickEmotions /></div>
            <h3 style={styles.cardTitle}>All Emotions Welcome</h3>
            <p style={styles.cardText}>From joy to tears, it's all okay here.</p>
          </div>
          <div style={{ ...styles.card, background: "#edfbee" }}>
            <div style={styles.cardImg}><StickAnon /></div>
            <h3 style={styles.cardTitle}>Post Anonymously</h3>
            <p style={styles.cardText}>No names, just your story. 100% private.</p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={styles.testimonialsSection}>
        <div style={styles.testimonialsInner}>
          <div style={styles.sectionLabel}>💬 Real Stories</div>
          <h2 style={styles.sectionTitle}>Moments that stayed with us</h2>
          <p style={styles.sectionSub}>Anonymous. Unfiltered. Deeply human.</p>
          <div style={styles.testimonialsGrid}>
            {[
              {
                emoji: "😔",
                bg: "#eef2ff",
                accent: "#6b7bff",
                name: "Anonymous",
                tag: "Loneliness",
                story: "I sat next to my dad in the hospital. He didn't recognize me anymore. I held his hand anyway and just said 'It's okay, I'm here.' He smiled. That's all I needed.",
              },
              {
                emoji: "🌱",
                bg: "#edfbee",
                accent: "#3dba5e",
                name: "Anonymous",
                tag: "Growth",
                story: "I failed my dream job interview three times. On the fourth attempt, the interviewer said 'We remember you — your persistence is why we're giving you another shot.' I got the job.",
              },
              {
                emoji: "💔",
                bg: "#fff4ec",
                accent: "#ff8c42",
                name: "Anonymous",
                tag: "Heartbreak",
                story: "We broke up after 4 years. I was cleaning the house and found a sticky note she wrote — 'You make boring days feel like adventures.' I sat on the floor and cried for an hour.",
              },
              {
                emoji: "🤝",
                bg: "#fce4ec",
                accent: "#ff6b9d",
                name: "Anonymous",
                tag: "Kindness",
                story: "I was crying in a coffee shop. A stranger slid a napkin to me that said 'It gets better. I promise.' and walked out before I could say thank you. I still have that napkin.",
              },
            ].map((t, i) => (
              <div key={i} style={{ ...styles.testimonialCard, background: t.bg }}>
                <div style={{ ...styles.testimonialTag, color: t.accent, borderColor: t.accent + "44", background: t.accent + "18" }}>
                  {t.emoji} {t.tag}
                </div>
                <p style={styles.testimonialText}>"{t.story}"</p>
                <div style={styles.testimonialAuthor}>
                  <div style={{ ...styles.testimonialAvatar, background: t.accent + "33", color: t.accent }}>
                    {t.emoji}
                  </div>
                  <span style={styles.testimonialName}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHARE FORM ── */}
      <section id="share" ref={formRef} style={styles.formSection}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Share Your Stick Figure Story</h2>
          <p style={styles.formSubtitle}>Tell us your story below, and we'll turn it into a stick figure tale.</p>

          {submitted ? (
            <div style={styles.successBox}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🎉</div>
              <h3 style={{ margin: "0 0 8px", color: "#333", fontSize: 22, fontWeight: 900 }}>Story submitted!</h3>
              <p style={{ color: "#666", margin: "0 0 8px" }}>Thank you for sharing. Your story will be turned into a stick figure tale.</p>
              <p style={{ color: "#aaa", fontSize: 13, margin: "0 0 24px" }}>We review all submissions within 48 hours.</p>
              <button style={{ ...styles.submitBtn, marginTop: 8 }} onClick={() => { setSubmitted(false); setStory(""); setChecked(false); }}>Share Another Story</button>
            </div>
          ) : (
            <>
              {/* Validation hints */}
              <div style={styles.validationBar}>
                <span style={{ ...styles.validationItem, color: story.length >= 20 ? "#3dba5e" : "#bbb" }}>
                  {story.length >= 20 ? "✅" : "⭕"} Min 20 chars
                </span>
                <span style={{ ...styles.validationItem, color: story.length > 0 && story.length <= 500 ? "#3dba5e" : story.length > 500 ? "#ff4444" : "#bbb" }}>
                  {story.length > 0 && story.length <= 500 ? "✅" : "⭕"} Max 500 chars
                </span>
                <span style={{ ...styles.validationItem, color: checked ? "#3dba5e" : "#bbb" }}>
                  {checked ? "✅" : "⭕"} Agreement checked
                </span>
              </div>

              <textarea
                style={{
                  ...styles.textarea,
                  borderColor: story.length > 0 && story.length < 20 ? "#ffaa44" : story.length >= 20 ? "#6b7bff44" : "#ddd",
                }}
                placeholder={"Describe one real moment from your life.\n\nExamples:\n• 'I was sitting alone at lunch when...'\n• 'My mom called me out of nowhere and said...'\n• 'I failed my exam and then something unexpected happened...'\n\nNo poems. No AI text. Real life only."}
                value={story}
                maxLength={500}
                onChange={e => setStory(e.target.value)}
              />
              <div style={{ ...styles.charCount, color: story.length > 450 ? "#ff8c42" : "#999" }}>
                {story.length} / 500 characters
                {story.length > 450 && <span style={{ marginLeft: 6, fontWeight: 700 }}>almost full!</span>}
              </div>

              {story.length > 0 && story.length < 20 && (
                <p style={styles.errorHint}>⚠️ Too short — write at least {20 - story.length} more characters.</p>
              )}
              <p style={styles.hint}>Only real-life moments. Minimum 20 characters. No poetry or AI-generated text.</p>

              <label style={styles.checkLabel}>
                <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} style={{ marginRight: 8, accentColor: "#6b7bff", width: 16, height: 16 }} />
                I understand only real-life moments (not AI or poetry) are accepted.
              </label>

              <button
                style={{
                  ...styles.submitBtn,
                  opacity: (story.length >= 20 && checked) ? 1 : 0.45,
                  cursor: (story.length >= 20 && checked) ? "pointer" : "not-allowed",
                  transform: (story.length >= 20 && checked) ? "none" : "none",
                }}
                onClick={handleSubmit}
              >
                Submit Your Story ✨
              </button>
              {!(story.length >= 20 && checked) && (
                <p style={{ fontSize: 12, color: "#bbb", marginTop: 10 }}>Complete all steps above to unlock submission.</p>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerLeft}>
            <h3 style={styles.footerTitle}>Follow Us on Instagram!</h3>
            <p style={styles.footerSub}>See our latest stories, reels &amp; templates.</p>
            <a href="https://www.instagram.com/one.soul_0/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noreferrer" style={styles.igLink}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
              </svg>
            </a>
          </div>
          <div style={styles.footerRight}>
            <StickFooter />
          </div>
        </div>
        <div style={styles.footerCopy}>
          © {new Date().getFullYear()} LivingOneLife. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ── STYLES ── */
const styles = {
  root: {
    fontFamily: "'Nunito', sans-serif",
    background: "#fff",
    color: "#222",
    minHeight: "100vh",
    overflowX: "hidden",
  },

  /* NAV */
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(255,255,255,0.97)",
    backdropFilter: "blur(8px)",
    transition: "box-shadow 0.3s",
  },
  navInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 24px",
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: 22,
    fontWeight: 900,
    letterSpacing: "-0.5px",
    cursor: "default",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    "@media(max-width:640px)": { display: "none" },
  },
  navLink: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 15,
    fontWeight: 600,
    color: "#444",
    padding: "8px 14px",
    borderRadius: 8,
    textDecoration: "none",
    transition: "background 0.2s",
  },
  navCta: {
    background: "#6b7bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 14,
    fontWeight: 700,
    padding: "9px 18px",
    borderRadius: 20,
    marginLeft: 8,
    transition: "background 0.2s, transform 0.15s",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: 5,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 6,
  },
  bar: {
    display: "block",
    width: 24,
    height: 2.5,
    background: "#333",
    borderRadius: 2,
    transition: "all 0.3s",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    padding: "8px 24px 16px",
    gap: 4,
    borderTop: "1px solid #f0f0f0",
  },
  mobileLink: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 16,
    fontWeight: 600,
    color: "#444",
    padding: "10px 0",
    textAlign: "left",
    textDecoration: "none",
  },
  mobileCta: {
    color: "#6b7bff",
    fontWeight: 800,
  },

  heroBadge: {
    display: "inline-block",
    background: "rgba(107,123,255,0.12)",
    color: "#6b7bff",
    fontSize: 12,
    fontWeight: 700,
    padding: "5px 14px",
    borderRadius: 20,
    marginBottom: 18,
    letterSpacing: "0.3px",
  },
  heroActions: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 28,
  },
  heroSecondary: {
    background: "transparent",
    color: "#6b7bff",
    border: "2px solid #6b7bff",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 15,
    fontWeight: 700,
    padding: "11px 22px",
    borderRadius: 24,
    transition: "background 0.2s",
  },
  heroStats: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  statItem: {
    fontSize: 13,
    color: "#666",
  },
  statDivider: {
    color: "#ddd",
    fontSize: 16,
  },

  /* TESTIMONIALS */
  testimonialsSection: {
    padding: "80px 24px",
    background: "#fff",
  },
  testimonialsInner: {
    maxWidth: 1060,
    margin: "0 auto",
    textAlign: "center",
  },
  sectionLabel: {
    display: "inline-block",
    background: "#fff4ec",
    color: "#ff8c42",
    fontSize: 12,
    fontWeight: 700,
    padding: "5px 14px",
    borderRadius: 20,
    marginBottom: 14,
    letterSpacing: "0.3px",
  },
  sectionTitle: {
    fontSize: "clamp(22px, 4vw, 34px)",
    fontWeight: 900,
    margin: "0 0 10px",
    color: "#1a1a2e",
  },
  sectionSub: {
    fontSize: 15,
    color: "#888",
    margin: "0 0 44px",
  },
  testimonialsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 20,
    textAlign: "left",
  },
  testimonialCard: {
    borderRadius: 20,
    padding: "28px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  testimonialTag: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: 700,
    padding: "4px 12px",
    borderRadius: 20,
    border: "1.5px solid",
    alignSelf: "flex-start",
    letterSpacing: "0.3px",
  },
  testimonialText: {
    fontSize: 14,
    color: "#444",
    lineHeight: 1.75,
    margin: 0,
    fontStyle: "italic",
    flex: 1,
  },
  testimonialAuthor: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  testimonialAvatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
  },
  testimonialName: {
    fontSize: 13,
    fontWeight: 700,
    color: "#777",
  },

  /* FORM VALIDATION */
  validationBar: {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 20,
    padding: "14px 20px",
    background: "#f8f9ff",
    borderRadius: 12,
    border: "1px solid #eef0ff",
  },
  validationItem: {
    fontSize: 13,
    fontWeight: 700,
    transition: "color 0.3s",
  },
  errorHint: {
    fontSize: 13,
    color: "#ff8c42",
    margin: "4px 0 12px",
    fontWeight: 600,
  },

  /* existing styles below */

  /* HERO */
  hero: {
    background: "linear-gradient(135deg, #fce4ec 0%, #e8eaff 50%, #e3f2fd 100%)",
    padding: "72px 24px 80px",
  },
  heroContent: {
    maxWidth: 1100,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 32,
    flexWrap: "wrap",
  },
  heroText: {
    flex: "1 1 300px",
    maxWidth: 480,
  },
  heroH1: {
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: 900,
    margin: "0 0 12px",
    lineHeight: 1.15,
    color: "#1a1a2e",
  },
  heroSub: {
    fontSize: "clamp(18px, 3vw, 24px)",
    fontWeight: 800,
    color: "#ff6b9d",
    margin: "0 0 10px",
  },
  heroDesc: {
    fontSize: 16,
    color: "#555",
    margin: "0 0 32px",
  },
  heroCta: {
    background: "#6b7bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 16,
    fontWeight: 800,
    padding: "13px 28px",
    borderRadius: 24,
    transition: "background 0.2s, transform 0.15s",
    boxShadow: "0 4px 18px rgba(107,123,255,0.35)",
  },
  heroImg: {
    flex: "1 1 280px",
    display: "flex",
    justifyContent: "center",
  },

  /* CARDS */
  cards: {
    padding: "72px 24px",
    background: "#fff",
  },
  cardsGrid: {
    maxWidth: 1000,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24,
  },
  card: {
    borderRadius: 20,
    padding: "36px 28px 32px",
    textAlign: "center",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  },
  cardImg: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 20,
  },
  cardTitle: {
    fontFamily: "'Caveat', cursive",
    fontSize: 22,
    fontWeight: 700,
    margin: "0 0 10px",
    color: "#1a1a2e",
  },
  cardText: {
    fontSize: 15,
    color: "#666",
    margin: 0,
    lineHeight: 1.6,
  },

  /* FORM */
  formSection: {
    padding: "80px 24px",
    background: "#fafafa",
  },
  formBox: {
    maxWidth: 640,
    margin: "0 auto",
    textAlign: "center",
  },
  formTitle: {
    fontSize: "clamp(22px, 4vw, 32px)",
    fontWeight: 900,
    margin: "0 0 12px",
    color: "#1a1a2e",
  },
  formSubtitle: {
    fontSize: 15,
    color: "#666",
    margin: "0 0 28px",
  },
  textarea: {
    width: "100%",
    minHeight: 140,
    padding: "16px",
    borderRadius: 12,
    border: "1.5px solid #ddd",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 14,
    color: "#333",
    resize: "vertical",
    boxSizing: "border-box",
    outline: "none",
    transition: "border-color 0.2s",
    lineHeight: 1.6,
  },
  charCount: {
    textAlign: "right",
    fontSize: 12,
    color: "#999",
    marginTop: 6,
    marginBottom: 8,
  },
  hint: {
    fontSize: 12,
    color: "#999",
    margin: "0 0 20px",
  },
  checkLabel: {
    display: "flex",
    alignItems: "flex-start",
    gap: 4,
    fontSize: 14,
    color: "#555",
    cursor: "pointer",
    marginBottom: 28,
    textAlign: "left",
  },
  submitBtn: {
    background: "#6b7bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 16,
    fontWeight: 800,
    padding: "13px 36px",
    borderRadius: 24,
    transition: "background 0.2s, transform 0.15s",
    boxShadow: "0 4px 18px rgba(107,123,255,0.3)",
  },
  successBox: {
    background: "#fff",
    border: "2px solid #e8eaff",
    borderRadius: 20,
    padding: "48px 32px",
  },

  /* FOOTER */
  footer: {
    background: "linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)",
    padding: "60px 24px 32px",
  },
  footerInner: {
    maxWidth: 1000,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 32,
    flexWrap: "wrap",
  },
  footerLeft: {
    flex: "1 1 220px",
  },
  footerTitle: {
    fontSize: 22,
    fontWeight: 900,
    margin: "0 0 8px",
    color: "#1a1a2e",
  },
  footerSub: {
    fontSize: 14,
    color: "#666",
    margin: "0 0 16px",
  },
  igLink: {
    color: "#e1306c",
    display: "inline-block",
    transition: "transform 0.2s",
  },
  footerRight: {
    flex: "1 1 220px",
    display: "flex",
    justifyContent: "center",
  },
  footerCopy: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 13,
    color: "#999",
  },
};
