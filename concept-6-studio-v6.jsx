// Studio v6 — palette B: Cool Stone / Graphite (no warmth).
// Two variants side-by-side so the user can pick:
//   · LIGHT STONE: pale blue-gray page, glass posts on muted gradients
//   · DARK GRAPHITE: cool charcoal page, glass posts on steel gradients
// Shares the glass + type vocabulary from v5.

const v6 = {
  // Light stone
  stonePage: '#dde1e4',
  stoneDeep: '#c9ced2',
  stoneInk: '#15181c',
  stoneInkSoft: 'rgba(21,24,28,0.62)',
  stoneInkDim: 'rgba(21,24,28,0.38)',
  // Dark graphite
  graphPage: '#2a2d33',
  graphDeep: '#1d2025',
  graphText: '#eef0f3',
  graphTextSoft: 'rgba(238,240,243,0.65)',
  graphTextDim: 'rgba(238,240,243,0.4)',
  // shared accents — cool-leaning, no warmth
  flare: '#ff5b2d',
  cobalt: '#4d68ff',
  steel: '#7a8a9a',
  mint: '#4de0b0',
};

// Three grain layers at different scales for film-like texture depth
const grainV6 = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='4' seed='13'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
};
const grainFine = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='f'%3E%3CfeTurbulence baseFrequency='1.2' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.14 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E")`,
};
const grainCoarse = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='340' height='340'%3E%3Cfilter id='c'%3E%3CfeTurbulence baseFrequency='0.4' numOctaves='3' seed='21'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)'/%3E%3C/svg%3E")`,
};
// Halftone-dot micro texture
const halftone = {
  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)`,
  backgroundSize: '6px 6px',
};

// ── Glass, two modes ──────────────────────────────────
function GlassDark({ children, style = {} }) {
  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.09))',
      backdropFilter: 'blur(18px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(18px) saturate(1.2)',
      border: '1px solid rgba(255,255,255,0.16)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28), 0 20px 50px rgba(0,0,0,0.4), 0 2px 6px rgba(0,0,0,0.25)',
      borderRadius: 22,
      overflow: 'hidden',
      ...style,
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)', pointerEvents: 'none' }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainFine, mixBlendMode: 'overlay', opacity: 0.4, pointerEvents: 'none', borderRadius: 'inherit' }}/>
      {children}
    </div>
  );
}

function GlassLight({ children, style = {} }) {
  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.55))',
      backdropFilter: 'blur(20px) saturate(1.3)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
      border: '1px solid rgba(255,255,255,0.8)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 14px 38px rgba(21,24,28,0.14), 0 2px 6px rgba(21,24,28,0.08)',
      borderRadius: 22,
      overflow: 'hidden',
      ...style,
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1.5, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,1), transparent)', pointerEvents: 'none' }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainFine, mixBlendMode: 'multiply', opacity: 0.3, pointerEvents: 'none', borderRadius: 'inherit' }}/>
      {children}
    </div>
  );
}

// ── Aurora backdrops per mode ────────────────────────
function AuroraDark({ preset }) {
  const p = preset === 'photo' ? {
    a: 'radial-gradient(ellipse 60% 50% at 80% 15%, rgba(255,91,45,0.42), transparent 60%)',
    b: 'radial-gradient(ellipse 55% 45% at 10% 90%, rgba(77,104,255,0.38), transparent 60%)',
    base: 'linear-gradient(200deg, #32363d, #1c1f24 60%)',
  } : {
    a: 'radial-gradient(ellipse 60% 50% at 15% 20%, rgba(77,104,255,0.45), transparent 60%)',
    b: 'radial-gradient(ellipse 55% 45% at 85% 10%, rgba(255,91,45,0.38), transparent 60%)',
    base: 'linear-gradient(170deg, #2d313a, #1a1d22 60%)',
  };
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: p.base }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.a }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.b }}/>
      {/* stacked grain layers for film depth */}
      <div style={{ position: 'absolute', inset: 0, ...grainCoarse, mixBlendMode: 'overlay', opacity: 0.55 }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainV6, mixBlendMode: 'overlay', opacity: 0.8 }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainFine, mixBlendMode: 'screen', opacity: 0.3 }}/>
    </>
  );
}

function AuroraLight({ preset }) {
  const p = preset === 'photo' ? {
    a: 'radial-gradient(ellipse 60% 50% at 80% 15%, rgba(255,91,45,0.22), transparent 60%)',
    b: 'radial-gradient(ellipse 55% 45% at 10% 90%, rgba(77,104,255,0.2), transparent 60%)',
    base: 'linear-gradient(200deg, #e2e6e9, #ccd2d7 60%)',
  } : {
    a: 'radial-gradient(ellipse 60% 50% at 15% 20%, rgba(77,104,255,0.26), transparent 60%)',
    b: 'radial-gradient(ellipse 55% 45% at 85% 10%, rgba(255,91,45,0.18), transparent 60%)',
    base: 'linear-gradient(170deg, #e5e9ec, #cfd4d8 60%)',
  };
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: p.base }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.a }}/>
      <div style={{ position: 'absolute', inset: 0, background: p.b }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainCoarse, mixBlendMode: 'multiply', opacity: 0.35 }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainV6, mixBlendMode: 'multiply', opacity: 0.55 }}/>
      <div style={{ position: 'absolute', inset: 0, ...grainFine, mixBlendMode: 'multiply', opacity: 0.25 }}/>
    </>
  );
}

// ── Music post, parameterized by mode ────────────────
function MusicPost({ mode }) {
  const dark = mode === 'dark';
  const Aurora = dark ? AuroraDark : AuroraLight;
  const Glass = dark ? GlassDark : GlassLight;
  const text = dark ? v6.graphText : v6.stoneInk;
  const textSoft = dark ? v6.graphTextSoft : v6.stoneInkSoft;
  const textDim = dark ? v6.graphTextDim : v6.stoneInkDim;
  return (
    <DCArtboard label={`Music · ${dark ? 'Dark Graphite' : 'Light Stone'}`} width={640} height={800} style={{ borderRadius: 22 }}>
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: text }}>
        <Aurora preset="music"/>

        <div style={{ position: 'absolute', top: 18, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: textDim, zIndex: 5 }}>
          <span>SIDE A · 03:42</span>
          <span style={{ color: v6.flare }}>● NOW PLAYING</span>
          <span>TRK 04</span>
        </div>

        {/* vinyl */}
        <div style={{ position: 'absolute', top: 64, right: -120, width: 380, height: 380, zIndex: 2 }}>
          <div style={{
            width: '100%', height: '100%', borderRadius: '50%',
            background: 'radial-gradient(circle at 32% 28%, #3a3038, #0a070c 75%)',
            boxShadow: dark ? '0 30px 80px rgba(0,0,0,0.55), inset 0 2px 4px rgba(255,255,255,0.06)' : '0 24px 60px rgba(21,24,28,0.3), inset 0 2px 4px rgba(255,255,255,0.05)',
            position: 'relative',
          }}>
            {[...Array(11)].map((_,i) => (
              <div key={i} style={{ position: 'absolute', inset: 20 + i*12, borderRadius: '50%', border: '0.5px solid rgba(255,255,255,0.07)' }}/>
            ))}
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'conic-gradient(from 210deg, transparent 0 30%, rgba(77,104,255,0.25) 40%, rgba(255,91,45,0.2) 55%, transparent 70%)',
              mixBlendMode: 'screen', opacity: 0.7,
            }}/>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', ...grainV6, mixBlendMode: 'overlay', opacity: 0.6 }}/>
            <div style={{ position: 'absolute', inset: '36%', borderRadius: '50%',
              background: `radial-gradient(circle at 35% 30%, ${v6.flare}, #d83a0d)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Poppins', fontWeight: 800, fontSize: 18, color: '#fff', textAlign: 'center', lineHeight: 0.95,
              boxShadow: 'inset 0 0 0 4px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.4)',
            }}>
              SIDE<br/>A
              <div style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', background: '#0b0d12', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.8)' }}/>
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', top: 82, left: 20, width: 380, zIndex: 4 }}>
          <Glass style={{ padding: 22 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: textSoft, marginBottom: 10 }}>
              ON PRACTICE —
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 54, lineHeight: 0.88, letterSpacing: -2.5, color: text }}>
              You don't<br/>
              practice<br/>
              to sound<br/>
              <span style={{ background: `linear-gradient(100deg, ${v6.flare}, #ffb347)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', fontStyle: 'italic' }}>good.</span>
            </div>
          </Glass>
        </div>

        <div style={{ position: 'absolute', bottom: 180, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 20 }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 32, lineHeight: 0.98, letterSpacing: -1.2, color: text }}>
              You practice so the song<br/>
              can sound like <span style={{ background: `linear-gradient(90deg, ${v6.cobalt}, ${v6.mint})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', fontStyle: 'italic' }}>you.</span>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5, color: textSoft, fontWeight: 300 }}>
              The model is a piano. It can play anything. The song is still yours to write.
            </div>
          </Glass>
        </div>

        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: '12px 18px', borderRadius: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, color: text }}>Alex Rowe</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: textDim }}>STUDIO / FIELD NOTES</div>
            </div>
          </Glass>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Photo post, parameterized ────────────────────────
function PhotoPost({ mode }) {
  const dark = mode === 'dark';
  const Aurora = dark ? AuroraDark : AuroraLight;
  const Glass = dark ? GlassDark : GlassLight;
  const text = dark ? v6.graphText : v6.stoneInk;
  const textSoft = dark ? v6.graphTextSoft : v6.stoneInkSoft;
  const textDim = dark ? v6.graphTextDim : v6.stoneInkDim;
  return (
    <DCArtboard label={`Photography · ${dark ? 'Dark Graphite' : 'Light Stone'}`} width={640} height={800} style={{ borderRadius: 22 }}>
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: text }}>
        <Aurora preset="photo"/>

        <div style={{ position: 'absolute', top: 18, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.4, color: textDim, zIndex: 5 }}>
          <span>ROLL 14</span>
          <span style={{ color: v6.flare }}>◆ PORTRA 400</span>
          <span>04.20.26</span>
        </div>

        <div style={{ position: 'absolute', top: 58, left: 28, right: 28, zIndex: 3 }}>
          <div style={{
            background: 'linear-gradient(160deg, #1a1a22, #06070b)',
            padding: 10, borderRadius: 12,
            boxShadow: dark ? '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)' : '0 18px 48px rgba(21,24,28,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{
                  aspectRatio: '3/4',
                  background: `linear-gradient(${120 + i*18}deg, #4a5566, #1a1f28)`,
                  backgroundImage: `linear-gradient(${120 + i*18}deg, rgba(0,0,0,0.35), rgba(0,0,0,0.08)), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 4px)`,
                  outline: i === 4 ? `2.5px solid ${v6.flare}` : 'none',
                  outlineOffset: i === 4 ? 1 : 0,
                  position: 'relative', borderRadius: 2,
                }}>
                  {i === 4 && <div style={{ position: 'absolute', top: 2, right: 4, fontFamily: '"Caveat", cursive', fontSize: 20, color: v6.flare, lineHeight: 1, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>✓</div>}
                  <div style={{ position: 'absolute', bottom: 2, left: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 7, color: 'rgba(255,255,255,0.55)' }}>{(i+1).toString().padStart(2,'0')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', top: 172, right: 36, zIndex: 5 }}>
          <Glass style={{ padding: '6px 12px', borderRadius: 999 }}>
            <div style={{ fontFamily: '"Caveat", cursive', fontSize: 18, color: v6.flare, fontWeight: 700, lineHeight: 1 }}>this one.</div>
          </Glass>
        </div>

        <div style={{ position: 'absolute', top: 320, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 24 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: textSoft, marginBottom: 10 }}>
              ON INTENTION —
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 62, lineHeight: 0.86, letterSpacing: -2.5, color: text }}>
              36 frames.<br/>
              <span style={{ background: `linear-gradient(100deg, ${v6.flare}, #ff9a5a)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>One</span> photograph.
            </div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 500, fontSize: 22, lineHeight: 1.15, color: textSoft, marginTop: 12, fontStyle: 'italic' }}>
              The other 35 were still worth it.
            </div>
          </Glass>
        </div>

        <div style={{ position: 'absolute', bottom: 76, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: 18 }}>
            <div style={{ fontSize: 15, lineHeight: 1.55, color: textSoft, fontWeight: 300 }}>
              Every prompt you write is a <b style={{ color: text, fontWeight: 600 }}>frame</b> you chose. A decision about what stays in, what crops out, what gets lit. <span style={{ color: dark ? v6.mint : v6.cobalt, fontWeight: 500 }}>AI doesn't see. You do.</span>
            </div>
          </Glass>
        </div>

        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20, zIndex: 4 }}>
          <Glass style={{ padding: '10px 16px', borderRadius: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, color: text }}>Alex Rowe</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, letterSpacing: 1.4, color: textDim, display: 'flex', gap: 10 }}>
                <span style={{ color: v6.cobalt }}>f/2.8</span><span>1/125</span><span>ISO 400</span>
              </div>
            </div>
          </Glass>
        </div>
      </div>
    </DCArtboard>
  );
}

function StudioV6Dark() {
  return (
    <div style={{ display: 'flex', gap: 56 }}>
      <MusicPost mode="dark"/>
      <PhotoPost mode="dark"/>
    </div>
  );
}

function StudioV6Light() {
  return (
    <div style={{ display: 'flex', gap: 56 }}>
      <MusicPost mode="light"/>
      <PhotoPost mode="light"/>
    </div>
  );
}

Object.assign(window, { StudioV6Dark, StudioV6Light });
