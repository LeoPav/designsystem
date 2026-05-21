// Studio v5 — liquid glass, cool dark, simpler type.
// Background is charcoal-blue (not beige). Posts use frosted glass cards over
// photographic gradients. Typography pared down: Poppins does almost everything;
// one italic or handwritten moment per post, not both.

const s5 = {
  bg: '#0f1218',          // deep ink-blue page
  bgDeep: '#080a0e',
  ink: '#0b0d12',
  paper: '#eef2f4',       // ice paper (for occasional light surfaces)
  glass: 'rgba(255,255,255,0.08)',
  glassEdge: 'rgba(255,255,255,0.22)',
  text: '#f0f3f6',
  textSoft: 'rgba(240,243,246,0.62)',
  textDim: 'rgba(240,243,246,0.38)',
  flare: '#ff5b2d',
  cobalt: '#4d68ff',
  mint: '#4de0b0',
};

// Noise/film grain overlay
const grainBg = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2' seed='11'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.14 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
};

// Reusable: liquid-glass card
function Glass({ children, style = {}, tint = 'rgba(255,255,255,0.06)' }) {
  return (
    <div style={{
      position: 'relative',
      background: `linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.10))`,
      backgroundColor: tint,
      backdropFilter: 'blur(18px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(18px) saturate(1.2)',
      border: '1px solid rgba(255,255,255,0.18)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(255,255,255,0.06), 0 20px 50px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.25)',
      borderRadius: 22,
      overflow: 'hidden',
      ...style,
    }}>
      {/* top highlight streak — the "liquid" gleam */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
        pointerEvents: 'none',
      }}/>
      {children}
    </div>
  );
}

// Aurora / gradient backdrop painted behind each post
function AuroraBg({ preset = 'music' }) {
  const presets = {
    music: {
      a: 'radial-gradient(ellipse 60% 50% at 15% 20%, rgba(77,104,255,0.55), transparent 60%)',
      b: 'radial-gradient(ellipse 55% 45% at 85% 10%, rgba(255,91,45,0.45), transparent 60%)',
      c: 'radial-gradient(ellipse 70% 50% at 70% 95%, rgba(77,224,176,0.22), transparent 60%)',
      base: 'linear-gradient(170deg, #141a2a, #0b0d14 60%)',
    },
    photo: {
      a: 'radial-gradient(ellipse 60% 50% at 80% 15%, rgba(255,91,45,0.55), transparent 60%)',
      b: 'radial-gradient(ellipse 55% 45% at 10% 90%, rgba(77,104,255,0.45), transparent 60%)',
      c: 'radial-gradient(ellipse 70% 50% at 40% 40%, rgba(224,40,80,0.2), transparent 60%)',
      base: 'linear-gradient(200deg, #1a1420, #0a0a12 60%)',
    },
  };
  const p = presets[preset];
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: p.base }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.a }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.b }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.c }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainBg, mixBlendMode: 'overlay', opacity: 0.9 }}/>
    </>
  );
}

function StudioV5Concept() {
  return (
    <div style={{ display: 'flex', gap: 56, alignItems: 'flex-start' }}>
      <PostMusicV5 />
      <PostPhotoV5 />
    </div>
  );
}

// ── Music / vinyl · v5 ────────────────────────────────
function PostMusicV5() {
  return (
    <DCArtboard label="LinkedIn · Music · 1080 × 1350" width={640} height={800} style={{ borderRadius: 22, boxShadow: '0 30px 80px rgba(0,0,0,0.55)' }}>
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s5.text }}>
        <AuroraBg preset="music"/>

        {/* top meta strip */}
        <div style={{ position: 'absolute', top: 18, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: s5.textDim, zIndex: 5 }}>
          <span>SIDE A · 03:42</span>
          <span style={{ color: s5.flare }}>● NOW PLAYING</span>
          <span>TRK 04</span>
        </div>

        {/* vinyl — big, slightly glowing */}
        <div style={{ position: 'absolute', top: 64, right: -120, width: 380, height: 380, zIndex: 2 }}>
          <div style={{
            width: '100%', height: '100%', borderRadius: '50%',
            background: 'radial-gradient(circle at 32% 28%, #3a3038, #0a070c 75%)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.06)',
            position: 'relative',
          }}>
            {[...Array(11)].map((_,i) => (
              <div key={i} style={{ position: 'absolute', inset: 20 + i*12, borderRadius: '50%', border: '0.5px solid rgba(255,255,255,0.07)' }}/>
            ))}
            {/* iridescent sheen */}
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'conic-gradient(from 210deg, transparent 0 30%, rgba(77,104,255,0.25) 40%, rgba(255,91,45,0.2) 55%, transparent 70%)',
              mixBlendMode: 'screen', opacity: 0.7,
            }}/>
            {/* label */}
            <div style={{ position: 'absolute', inset: '36%', borderRadius: '50%',
              background: `radial-gradient(circle at 35% 30%, ${s5.flare}, #d83a0d)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Poppins', fontWeight: 800, fontSize: 18, color: '#fff', textAlign: 'center', lineHeight: 0.95,
              boxShadow: 'inset 0 0 0 4px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.4)',
            }}>
              SIDE<br/>A
              <div style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', background: s5.bgDeep, boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }}/>
            </div>
          </div>
        </div>

        {/* glass card with headline */}
        <div style={{ position: 'absolute', top: 82, left: 20, width: 380, zIndex: 4 }}>
          <Glass style={{ padding: 22 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s5.textSoft, marginBottom: 10 }}>
              ON PRACTICE —
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 54, lineHeight: 0.88, letterSpacing: -2.5, color: s5.text }}>
              You don't<br/>
              practice<br/>
              to sound<br/>
              <span style={{
                background: `linear-gradient(100deg, ${s5.flare}, #ffb347)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                fontStyle: 'italic',
              }}>good.</span>
            </div>
          </Glass>
        </div>

        {/* second glass panel — the punchline */}
        <div style={{ position: 'absolute', bottom: 180, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 20 }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 32, lineHeight: 0.98, letterSpacing: -1.2, color: s5.text }}>
              You practice so the song<br/>
              can sound like <span style={{
                background: `linear-gradient(90deg, ${s5.cobalt}, ${s5.mint})`,
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                fontStyle: 'italic',
              }}>you.</span>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5, color: s5.textSoft, fontWeight: 300 }}>
              The model is a piano. It can play anything. The song is still yours to write.
            </div>
          </Glass>
        </div>

        {/* footer strip — glass */}
        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: '12px 18px', borderRadius: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, color: s5.text }}>Alex Rowe</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: s5.textDim }}>
                STUDIO / FIELD NOTES
              </div>
            </div>
          </Glass>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Photo / 36 frames · v5 ────────────────────────────
function PostPhotoV5() {
  return (
    <DCArtboard label="LinkedIn · Photography · 1080 × 1350" width={640} height={800} style={{ borderRadius: 22, boxShadow: '0 30px 80px rgba(0,0,0,0.55)' }}>
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s5.text }}>
        <AuroraBg preset="photo"/>

        {/* top meta */}
        <div style={{ position: 'absolute', top: 18, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: s5.textDim, zIndex: 5 }}>
          <span>ROLL 14</span>
          <span style={{ color: s5.flare }}>◆ PORTRA 400</span>
          <span>04.20.26</span>
        </div>

        {/* contact sheet as hero — floating */}
        <div style={{ position: 'absolute', top: 58, left: 28, right: 28, zIndex: 3 }}>
          <div style={{
            background: 'linear-gradient(160deg, #1a1a22, #06070b)',
            padding: 10, borderRadius: 12,
            boxShadow: '0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{
                  aspectRatio: '3/4',
                  background: `linear-gradient(${120 + i*18}deg, #9a7a5c, #2a1e18)`,
                  backgroundImage: `linear-gradient(${120 + i*18}deg, rgba(0,0,0,0.35), rgba(0,0,0,0.08)), repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 4px)`,
                  outline: i === 4 ? `2.5px solid ${s5.flare}` : 'none',
                  outlineOffset: i === 4 ? 1 : 0,
                  position: 'relative',
                  borderRadius: 2,
                }}>
                  {i === 4 && (
                    <div style={{ position: 'absolute', top: 2, right: 4, fontFamily: '"Caveat", cursive', fontSize: 20, color: s5.flare, lineHeight: 1, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>✓</div>
                  )}
                  <div style={{ position: 'absolute', bottom: 2, left: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 7, color: 'rgba(255,255,255,0.55)' }}>{(i+1).toString().padStart(2,'0')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* small glass tag on the chosen frame */}
        <div style={{ position: 'absolute', top: 172, right: 36, zIndex: 5 }}>
          <Glass style={{ padding: '6px 12px', borderRadius: 999 }}>
            <div style={{ fontFamily: '"Caveat", cursive', fontSize: 18, color: s5.flare, fontWeight: 700, lineHeight: 1 }}>this one.</div>
          </Glass>
        </div>

        {/* main headline glass */}
        <div style={{ position: 'absolute', top: 320, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 24 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s5.textSoft, marginBottom: 10 }}>
              ON INTENTION —
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 62, lineHeight: 0.86, letterSpacing: -2.5, color: s5.text }}>
              36 frames.<br/>
              <span style={{
                background: `linear-gradient(100deg, ${s5.flare}, #ff9a5a)`,
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              }}>One</span> photograph.
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 500, fontSize: 22, lineHeight: 1.15, color: s5.textSoft, marginTop: 12, fontStyle: 'italic' }}>
              The other 35 were still worth it.
            </div>
          </Glass>
        </div>

        {/* body glass */}
        <div style={{ position: 'absolute', bottom: 76, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 18 }}>
            <div style={{ fontSize: 15, lineHeight: 1.55, color: s5.textSoft, fontWeight: 300 }}>
              Every prompt you write is a <b style={{ color: s5.text, fontWeight: 600 }}>frame</b> you chose. A decision about what stays in, what crops out, what gets lit. <span style={{ color: s5.mint, fontWeight: 500 }}>AI doesn't see. You do.</span>
            </div>
          </Glass>
        </div>

        {/* footer glass */}
        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: '10px 16px', borderRadius: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, color: s5.text }}>Alex Rowe</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, letterSpacing: 1.4, color: s5.textDim, display: 'flex', gap: 10 }}>
                <span style={{ color: s5.cobalt }}>f/2.8</span>
                <span>1/125</span>
                <span>ISO 400</span>
              </div>
            </div>
          </Glass>
        </div>
      </div>
    </DCArtboard>
  );
}

Object.assign(window, { StudioV5Concept });
