// Studio v4 — pared back.
// Cool off-white base (not Claude cream). Only the two posts that landed:
// Music/vinyl + Photo/36 frames. Bigger, more breathing room.

const s4 = {
  // cool paper — distinct from Claude's warm cream
  paper: '#e8e8df',       // page base: cool stone
  card: '#f6f5ef',        // post surface: near-white off-white, slight warm shift so flares pop
  cardDeep: '#e4e2d7',
  ink: '#15171a',         // cooler near-black
  inkSoft: '#5a5d60',
  rule: '#c2c2b6',
  flare: '#ff5b1f',       // slightly hotter orange
  cobalt: '#2233ff',
  heat: '#e02850',
};

const s4noise = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.8' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0 0.12 0 0 0 0.04 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` };

function MotifStaffV4({ color = s4.ink, width = 120 }) {
  return (
    <svg width={width} height="24" viewBox="0 0 120 24" style={{ display: 'block' }}>
      {[4,9,14,19].map((y,i) => <line key={i} x1="0" y1={y} x2="120" y2={y} stroke={color} strokeWidth="0.6" opacity="0.45"/>)}
      <circle cx="14" cy="14" r="2.5" fill={color}/><line x1="16.5" y1="14" x2="16.5" y2="3" stroke={color} strokeWidth="0.8"/>
      <circle cx="42" cy="9" r="2.5" fill={color}/><line x1="44.5" y1="9" x2="44.5" y2="23" stroke={color} strokeWidth="0.8"/>
      <circle cx="70" cy="12" r="2.5" fill={color}/><line x1="72.5" y1="12" x2="72.5" y2="2" stroke={color} strokeWidth="0.8"/>
      <circle cx="98" cy="7" r="2.5" fill={color}/><line x1="100.5" y1="7" x2="100.5" y2="23" stroke={color} strokeWidth="0.8"/>
    </svg>
  );
}

function StudioV4Concept() {
  return (
    <div style={{ display: 'flex', gap: 56, alignItems: 'flex-start' }}>
      <PostMusicV4 />
      <PostPhotoV4 />
    </div>
  );
}

// ── Music / vinyl ──────────────────────────────────────
function PostMusicV4() {
  return (
    <DCArtboard label="LinkedIn · Music · 1080 × 1350" width={640} height={800}>
      <div style={{ background: s4.card, ...s4noise, width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s4.ink }}>
        {/* tech-spec header */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s4.inkSoft, borderBottom: `1px solid ${s4.ink}` }}>
          <span>SIDE A · TRK 04</span>
          <span>◆ MUSIC</span>
          <span>03:42</span>
        </div>

        <div style={{ position: 'absolute', top: 54, left: 24, right: 24 }}>
          <MotifStaffV4 width={592}/>
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', top: 100, left: 24, right: 24 }}>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 26, color: s4.inkSoft, marginBottom: 6 }}>My piano teacher told me —</div>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 78, lineHeight: 0.86, letterSpacing: -3 }}>
            you don't<br/>
            <span style={{ background: s4.flare, color: '#fff', padding: '0 8px' }}>practice</span> to<br/>
            sound <span style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontWeight: 400 }}>good.</span>
          </div>
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 34, lineHeight: 0.95, letterSpacing: -1.2, marginTop: 14 }}>
            you practice so the <span style={{ color: s4.cobalt }}>song</span><br/>can sound like <span style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontWeight: 400 }}>you.</span>
          </div>
        </div>

        {/* vinyl */}
        <div style={{ position: 'absolute', bottom: 130, right: 28, width: 180, height: 180 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, #2a2520, #08060a)`, position: 'relative', boxShadow: '0 8px 24px rgba(0,0,0,0.35)' }}>
            {[...Array(7)].map((_,i) => <div key={i} style={{ position: 'absolute', inset: 10 + i*7, borderRadius: '50%', border: '0.5px solid rgba(255,255,255,0.09)' }} />)}
            <div style={{ position: 'absolute', inset: '38%', borderRadius: '50%', background: s4.flare, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 800, fontSize: 13, color: '#fff', textAlign: 'center', lineHeight: 1 }}>SIDE<br/>A</div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 200, right: 210, fontFamily: '"Caveat", cursive', fontSize: 26, color: s4.heat, transform: 'rotate(-4deg)' }}>
          same with AI →
        </div>

        <div style={{ position: 'absolute', bottom: 62, left: 24, width: 360, fontSize: 15, lineHeight: 1.55, color: s4.inkSoft, fontWeight: 300 }}>
          The model is a piano. It can play anything. The <b style={{ color: s4.ink, fontWeight: 600 }}>song</b> is still yours to write.
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 24px', borderTop: `1px solid ${s4.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: s4.cardDeep, fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s4.inkSoft }}>
          <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, letterSpacing: 0, color: s4.ink }}>Alex Rowe</span>
          <span>STUDIO · FIELD NOTES FROM PRACTICE ROOMS</span>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Photo / 36 frames ─────────────────────────────────
function PostPhotoV4() {
  return (
    <DCArtboard label="LinkedIn · Photography · 1080 × 1350" width={640} height={800}>
      <div style={{ background: s4.card, ...s4noise, width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s4.ink }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s4.inkSoft, borderBottom: `1px solid ${s4.ink}` }}>
          <span>ROLL 14 · FRAME 05</span>
          <span>◆ KODAK PORTRA 400</span>
          <span>04.20.26</span>
        </div>

        {/* contact sheet */}
        <div style={{ position: 'absolute', top: 52, left: 24, right: 24, background: s4.ink, padding: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{
                aspectRatio: '3/4',
                background: `linear-gradient(${120 + i*18}deg, #7a6a52, #2a2218)`,
                backgroundImage: `linear-gradient(${120 + i*18}deg, rgba(0,0,0,0.4), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 4px)`,
                outline: i === 4 ? `2.5px solid ${s4.flare}` : 'none',
                position: 'relative',
              }}>
                {i === 4 && <div style={{ position: 'absolute', top: 3, right: 4, fontFamily: '"Caveat", cursive', fontSize: 18, color: s4.flare, lineHeight: 1, fontWeight: 700 }}>✓</div>}
                <div style={{ position: 'absolute', bottom: 2, left: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 7, color: 'rgba(255,255,255,0.55)' }}>{(i+1).toString().padStart(2,'0')}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'absolute', top: 190, right: 50, fontFamily: '"Caveat", cursive', fontSize: 32, color: s4.flare, transform: 'rotate(-6deg)', fontWeight: 700 }}>
          ← this one.
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', top: 330, left: 24, right: 24 }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 78, lineHeight: 0.86, letterSpacing: -3 }}>
            36 frames.<br/>
            <span style={{ background: s4.flare, color: '#fff', padding: '0 8px' }}>one</span> photograph.
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 32, lineHeight: 1.15, color: s4.ink, marginTop: 14 }}>
            the other 35 were still worth it.
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 130, left: 24, right: 24, fontSize: 15, lineHeight: 1.55, color: s4.inkSoft, fontWeight: 300 }}>
          Every prompt you write is a <b style={{ color: s4.ink, fontWeight: 600 }}>frame</b> you chose. A composition. A decision about what stays in, what crops out, what gets lit. <em style={{ fontFamily: '"DM Serif Display", serif' }}>AI doesn't see. You do.</em>
        </div>

        <div style={{ position: 'absolute', bottom: 62, left: 24, right: 24, display: 'flex', gap: 6, fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1, color: s4.inkSoft }}>
          <span style={{ color: s4.cobalt }}>◆ f/2.8</span>
          <span>· 1/125</span>
          <span>· ISO 400</span>
          <span style={{ marginLeft: 'auto' }}>HALF A ROLL LEFT</span>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 24px', borderTop: `1px solid ${s4.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: s4.cardDeep, fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.6, color: s4.inkSoft }}>
          <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, letterSpacing: 0, color: s4.ink }}>Alex Rowe</span>
          <span>STUDIO · DEVELOPED BY HAND</span>
        </div>
      </div>
    </DCArtboard>
  );
}

Object.assign(window, { StudioV4Concept });
