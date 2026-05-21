// Concept 3 v2 — STUDIO (modernized for 2026)
// Adds: glass block panels, hero character, utilitarian metadata,
// halftone/print artifacts, trinket curation, restrained handwriting.

const st2 = {
  cream: '#f6ede0',
  creamDeep: '#ecdfc7',
  ink: '#1a1814',
  inkSoft: '#5c554a',
  rule: '#c9bda4',
  marker: '#ff7a2c',       // sharper, more 2026 orange (less nostalgic)
  pop: '#e64866',          // cleaner hot pink
  cobalt: '#2942ff',       // cobalt for "proof" accents (2026 cool-blue trend)
  sage: '#98a790',
  glass: 'rgba(255,255,255,0.55)',
};

const st2paper = {
  backgroundImage:
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
};

// halftone dots texture
const halftone = {
  backgroundImage: `radial-gradient(circle at 1px 1px, ${st2.ink} 1px, transparent 1.2px)`,
  backgroundSize: '5px 5px',
};

// Glass-block panel (2026 "digital materiality")
function GlassBlock({ children, style = {} }) {
  return (
    <div style={{
      position: 'relative',
      background: `linear-gradient(135deg, rgba(255,255,255,0.75), rgba(255,255,255,0.3))`,
      backdropFilter: 'blur(6px)',
      backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.7) 0 6px, rgba(255,255,255,0.35) 6px 8px, rgba(255,255,255,0.55) 8px 14px)`,
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.5), 0 6px 24px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.08)',
      padding: 14,
      ...style,
    }}>{children}</div>
  );
}

function Tape2({ top, left, right, width = 90, rotate = -3 }) {
  return (
    <div style={{
      position: 'absolute', top, left, right, width, height: 20,
      background: 'rgba(240, 220, 150, 0.75)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5,
      backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 2px, transparent 2px 5px)',
    }} />
  );
}

function BarcodeStrip({ width = 60, color = st2.ink }) {
  const bars = '1121221212211122112121';
  return (
    <div style={{ display: 'flex', gap: 1, height: 18, width }}>
      {[...bars].map((w, i) => (
        <div key={i} style={{ flex: Number(w), background: color, height: '100%' }} />
      ))}
    </div>
  );
}

function StudioV2Concept() {
  return (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <TrendsPanel />
      <ST2SystemCard />
      <ST2LinkedInPost />
    </div>
  );
}

// --- Trends panel: shows the research that informs v2 ---
function TrendsPanel() {
  const trends = [
    ['↳ 01', 'Glass Block', 'Vertical ribbing, translucent panels, refracted type. Digital materiality without going full 3D.'],
    ['↳ 02', 'Hero Character', 'One oversized letter or glyph as the anchor. Lets the rest breathe.'],
    ['↳ 03', 'Tech Spec', 'Utilitarian labels, barcodes, index numbers, wayfinding tone. "Published," not "posted."'],
    ['↳ 04', 'Scissorworks', 'Hand-done collage in response to AI slick. Imperfect cut edges, layered depth.'],
    ['↳ 05', 'Scan Artifacts', 'Halftone, Xerox blur, low-ink marks, visible scanner bed. Honest, analog.'],
    ['↳ 06', 'Anti-cute', 'Serif comeback. Less bubbly, more grounded. One handwritten line MAX per piece.'],
    ['↳ 07', 'Trinket Curation', 'Real objects arranged like a museum. Replaces generic iconography.'],
    ['↳ 08', 'Cool Blue', 'A cobalt accent as the "proof" color — data, citations, stats.'],
    ['↳ 09', 'Mixed Media', 'Photo + illustration + type + texture coexist. Rejection of flatness.'],
    ['↳ 10', 'Tactile Depth', 'Shadows, paper warp, inner bevels. Feels touchable through the screen.'],
  ];
  return (
    <DCArtboard label="R&D — 2026 trends applied" width={420} height={1400}>
      <div style={{ background: st2.cream, ...st2paper, width: '100%', height: '100%', padding: '44px 36px', fontFamily: 'Poppins, sans-serif', color: st2.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: st2.inkSoft, borderBottom: `1px solid ${st2.ink}`, paddingBottom: 8, marginBottom: 18 }}>
          <span>RESEARCH · 010</span>
          <span>2026 / APPLIED</span>
        </div>

        <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 54, lineHeight: 0.88, letterSpacing: -2 }}>
          What got <span style={{ background: st2.marker, padding: '0 4px' }}>sharper</span><br/>for v2.
        </div>
        <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.5, color: st2.inkSoft, fontWeight: 300 }}>
          Ten 2026 moves pulled from Behance, Dribbble, Stills, Canva, Kittl and VanDusen's trend reports — weighted toward the ones that suit an AI instructor who wants to feel <b style={{ fontWeight: 600, color: st2.ink }}>human, not cute</b>.
        </div>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {trends.map(([n, t, d]) => (
            <div key={n} style={{ borderTop: `1px solid ${st2.rule}`, paddingTop: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: st2.cobalt }}>{n}</div>
                <div style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 15, letterSpacing: -0.3 }}>{t}</div>
              </div>
              <div style={{ fontSize: 12, color: st2.inkSoft, fontWeight: 300, lineHeight: 1.45, marginTop: 3 }}>{d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, padding: 12, background: st2.ink, color: st2.cream, fontFamily: '"JetBrains Mono", monospace', fontSize: 10, lineHeight: 1.6, letterSpacing: 0.5 }}>
          DROPPED FROM V1: busy polaroid clusters · excess Caveat · soft-only palette · generic iconography.
        </div>
      </div>
    </DCArtboard>
  );
}

// --- System card v2 ---
function ST2SystemCard() {
  return (
    <DCArtboard label="03 v2 — STUDIO · Design System · 2026" width={960} height={1400}>
      <div style={{ background: st2.cream, width: '100%', height: '100%', padding: '44px 52px', fontFamily: 'Poppins, sans-serif', color: st2.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, ...st2paper, pointerEvents: 'none' }} />

        {/* tech-spec header */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: st2.inkSoft, marginBottom: 20 }}>
          <span>studio / v2.0 · 2026</span>
          <BarcodeStrip />
          <span>ai.instructor_/_system</span>
        </div>

        {/* Hero character title */}
        <div style={{ position: 'relative', marginBottom: 28, minHeight: 280 }}>
          {/* gigantic S hero character */}
          <div style={{
            position: 'absolute', left: -20, top: -30,
            fontFamily: 'Poppins', fontWeight: 800, fontSize: 420, lineHeight: 0.8, letterSpacing: -20,
            color: st2.ink, zIndex: 1,
          }}>S</div>
          {/* glass block over S */}
          <div style={{ position: 'absolute', left: 140, top: 40, width: 320, height: 200, zIndex: 2 }}>
            <GlassBlock style={{ width: '100%', height: '100%', padding: 0 }}>
              <div style={{ padding: 22, position: 'relative', height: '100%', boxSizing: 'border-box' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 8 }}>VOLUME 02</div>
                <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 56, lineHeight: 0.88, letterSpacing: -2, color: st2.ink }}>
                  tu<span style={{ fontStyle: 'italic', fontFamily: 'DM Serif Display, serif', fontWeight: 400 }}>d</span>io
                </div>
                <div style={{ position: 'absolute', bottom: 16, left: 22, right: 22, fontSize: 12, color: st2.inkSoft, fontWeight: 300, lineHeight: 1.45 }}>
                  a collage brand for teaching AI to humans — refracted, printed, imperfect on purpose.
                </div>
              </div>
            </GlassBlock>
          </div>
          {/* small trinket right */}
          <div style={{ position: 'absolute', right: 0, top: 20, width: 130, zIndex: 3 }}>
            <div style={{
              aspectRatio: '1/1.2', background: `linear-gradient(135deg, ${st2.sage}, #6a7c68)`,
              backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.3), transparent), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 5px)`,
              filter: 'saturate(0.85) contrast(1.05)',
              transform: 'rotate(3deg)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.18)',
              position: 'relative',
            }}>
              <div style={{ position: 'absolute', bottom: 6, left: 8, fontFamily: '"JetBrains Mono", monospace', fontSize: 8, color: 'rgba(255,255,255,0.8)' }}>IMG.001 · desk</div>
              <Tape2 top={-8} left={35} width={55} rotate={-6} />
            </div>
          </div>
        </div>

        {/* Typography */}
        <div style={{ position: 'relative', marginBottom: 30 }}>
          <ST2Label n="A" label="TYPOGRAPHY" />
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 10, marginTop: 12 }}>
            <div style={{ background: '#fff', padding: 18, position: 'relative', gridRow: 'span 2' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 6 }}>DISPLAY · POPPINS 800</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 92, lineHeight: 0.85, letterSpacing: -4 }}>Aa<span style={{ color: st2.marker }}>&</span></div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 28, lineHeight: 0.95, letterSpacing: -1, marginTop: 10 }}>Teach AI like a person.</div>
              <div style={{ fontSize: 11, color: st2.inkSoft, marginTop: 10, fontWeight: 300 }}>96–240px, tracking −5%. Pair only with serif italic accents or handwriting (max one).</div>
            </div>
            <div style={{ background: '#fff', padding: 14 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 4 }}>SERIF ACCENT · DM SERIF DISPLAY ITALIC</div>
              <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 40, lineHeight: 1, color: st2.ink }}>learn.</div>
              <div style={{ fontSize: 11, color: st2.inkSoft, marginTop: 6, fontWeight: 300 }}>One italic word per piece. The "soft" moment.</div>
            </div>
            <div style={{ background: '#fff', padding: 14 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 4 }}>HANDWRITING · CAVEAT</div>
              <div style={{ fontFamily: '"Caveat", cursive', fontSize: 34, lineHeight: 0.95, color: st2.pop }}>one note only</div>
              <div style={{ fontSize: 11, color: st2.inkSoft, marginTop: 6, fontWeight: 300 }}>Never body. Never headline. A margin aside, like a teacher would.</div>
            </div>
            <div style={{ background: '#fff', padding: 14 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 4 }}>BODY · POPPINS 300/500</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 300, fontSize: 15, lineHeight: 1.5 }}>The machine didn't invent language. It <b style={{ fontWeight: 600 }}>compressed</b> ours.</div>
              <div style={{ fontSize: 11, color: st2.inkSoft, marginTop: 8, fontWeight: 300 }}>300 default, 500 for emphasis. 15–17px.</div>
            </div>
            <div style={{ background: '#fff', padding: 14 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 4 }}>SYSTEM · JETBRAINS MONO</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, letterSpacing: 0.5 }}>LSN_017/04.20.26</div>
              <div style={{ fontSize: 11, color: st2.inkSoft, marginTop: 8, fontWeight: 300 }}>Labels, codes, timestamps. Wayfinding.</div>
            </div>
          </div>
        </div>

        {/* Color */}
        <div style={{ position: 'relative', marginBottom: 30 }}>
          <ST2Label n="B" label="PALETTE · SHIFTED 2026" />
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {[
              [st2.cream, 'Cream', '#F6EDE0', 'dark'],
              [st2.creamDeep, 'Crust', '#ECDFC7', 'dark'],
              [st2.ink, 'Ink', '#1A1814', 'light'],
              [st2.marker, 'Flare', '#FF7A2C', 'light'],
              [st2.pop, 'Heat', '#E64866', 'light'],
              [st2.cobalt, 'Proof', '#2942FF', 'light'],
              [st2.sage, 'Sage', '#98A790', 'dark'],
            ].map(([c, n, h, m]) => (
              <div key={n} style={{ flex: 1 }}>
                <div style={{ background: c, height: 80, position: 'relative', border: m === 'dark' ? `1px solid ${st2.rule}` : 'none' }}>
                  <div style={{ position: 'absolute', bottom: 6, left: 6, fontFamily: '"JetBrains Mono", monospace', fontSize: 8, color: m === 'light' ? 'rgba(255,255,255,0.7)' : st2.inkSoft, letterSpacing: 0.5 }}>{h}</div>
                </div>
                <div style={{ marginTop: 6, fontFamily: 'Poppins', fontWeight: 600, fontSize: 13 }}>{n}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: st2.inkSoft, fontWeight: 300, lineHeight: 1.5 }}>
            <b style={{ fontWeight: 600, color: st2.ink }}>Rule:</b> Cream grounds. Ink anchors. <b style={{ color: st2.marker, fontWeight: 600 }}>Flare</b> highlights one phrase — the claim. <b style={{ color: st2.pop, fontWeight: 600 }}>Heat</b> = emotion (handwritten notes, stickers). <b style={{ color: st2.cobalt, fontWeight: 600 }}>Proof</b> = data, citations, stats. Never two hot accents in one frame.
          </div>
        </div>

        {/* Principles — redesigned */}
        <div style={{ position: 'relative' }}>
          <ST2Label n="C" label="PRINCIPLES · V2" />
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              ['01', 'Hero character', 'One oversized glyph or word per composition. Scale = the idea.'],
              ['02', 'Glass over collage', 'Translucent panels sit over photos. Depth without flatness.'],
              ['03', 'Halftone & print', 'Dot patterns, low-ink marks, scan bed grain. Honest imperfection.'],
              ['04', 'Restrained hand', 'One Caveat line. One serif italic. Never both, never three.'],
              ['05', 'Wayfinding meta', 'Index, date, barcode on every piece. Published, not posted.'],
              ['06', 'Cobalt proof', 'Data and citations in Proof blue. Keeps claims honest.'],
            ].map(([n, t, d]) => (
              <div key={n} style={{ background: '#fff', padding: 12, display: 'flex', gap: 10 }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: st2.cobalt, paddingTop: 3 }}>{n}</div>
                <div>
                  <div style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 14, letterSpacing: -0.2 }}>{t}</div>
                  <div style={{ fontSize: 11.5, color: st2.inkSoft, marginTop: 2, lineHeight: 1.45, fontWeight: 300 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* footer spec strip */}
        <div style={{ position: 'absolute', bottom: 16, left: 52, right: 52, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, borderTop: `1px solid ${st2.rule}`, paddingTop: 8 }}>
          <span>studio/v2.0</span>
          <span>● poppins · ● dm serif italic · ● caveat · ● jetbrains mono</span>
          <span>2026</span>
        </div>
      </div>
    </DCArtboard>
  );
}

function ST2Label({ n, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 26, height: 26, background: st2.ink, color: st2.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 700, fontSize: 13 }}>{n}</div>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, letterSpacing: 1.5, color: st2.ink }}>{label}</div>
      <div style={{ flex: 1, height: 1, background: st2.ink }} />
    </div>
  );
}

// --- LinkedIn post v2 ---
function ST2LinkedInPost() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <DCArtboard label="LinkedIn post v2 · 1080 × 1350" width={540} height={675}>
        <div style={{ background: st2.cream, width: '100%', height: '100%', padding: 0, fontFamily: 'Poppins, sans-serif', color: st2.ink, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, ...st2paper, pointerEvents: 'none' }} />

          {/* tech-spec meta */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, borderBottom: `1px solid ${st2.ink}`, zIndex: 10 }}>
            <span>LSN_042</span>
            <BarcodeStrip width={50} />
            <span>04.20.26</span>
          </div>

          {/* hero photo full-bleed */}
          <div style={{
            position: 'absolute', top: 38, left: 0, right: 0, height: 360,
            background: `linear-gradient(160deg, #8a6a48, #4a3d2c)`,
            backgroundImage: `linear-gradient(160deg, rgba(0,0,0,0.45), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)`,
            filter: 'contrast(1.05) saturate(0.88)',
            overflow: 'hidden',
          }}>
            {/* halftone overlay */}
            <div style={{ position: 'absolute', inset: 0, ...halftone, opacity: 0.12 }} />
            <div style={{ position: 'absolute', bottom: 8, left: 14, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, color: 'rgba(255,255,255,0.7)' }}>[ IMG · TEACHER AT WHITEBOARD · SCANNED ]</div>
          </div>

          {/* glass block with headline */}
          <div style={{ position: 'absolute', top: 170, left: 22, right: 22, zIndex: 5 }}>
            <GlassBlock style={{ padding: 22 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft, marginBottom: 10 }}>
                ON LEARNING FROM MACHINES —
              </div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 56, lineHeight: 0.86, letterSpacing: -2.5, color: st2.ink }}>
                AI didn't<br/>
                get <span style={{ background: st2.marker, padding: '0 6px', color: st2.ink }}>smarter.</span>
              </div>
              <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 34, lineHeight: 1, color: st2.ink, marginTop: 6 }}>
                we just noticed.
              </div>
            </GlassBlock>
          </div>

          {/* body block */}
          <div style={{ position: 'absolute', top: 430, left: 22, right: 22, zIndex: 5 }}>
            <div style={{ fontSize: 14, lineHeight: 1.55, color: st2.inkSoft, fontWeight: 300 }}>
              The capability curve bent <b style={{ color: st2.cobalt, fontWeight: 600 }}>3 years ago</b>. What bent <em>now</em> is the part where humans pay attention.
            </div>
            <div style={{
              marginTop: 14, display: 'flex', gap: 8,
              padding: 10, background: st2.ink, color: st2.cream,
              fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1, alignItems: 'center',
            }}>
              <span style={{ color: st2.cobalt }}>◆</span>
              <span>SOURCE: EPOCH AI, 2023–2026</span>
              <span style={{ marginLeft: 'auto', color: st2.cream, opacity: 0.6 }}>5/42</span>
            </div>
          </div>

          {/* handwritten one-liner */}
          <div style={{ position: 'absolute', top: 398, right: 30, fontFamily: '"Caveat", cursive', fontSize: 22, color: st2.pop, transform: 'rotate(-3deg)', zIndex: 6 }}>
            ← the real story
          </div>

          {/* footer */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 22px', borderTop: `1px solid ${st2.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: st2.creamDeep }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15 }}>Alex Rowe</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st2.inkSoft }}>
              STUDIO · ai.taught.slowly → swipe
            </div>
          </div>
        </div>
      </DCArtboard>

      <DCArtboard label="LinkedIn — feed view" width={540} height={520}>
        <ST2FeedMock />
      </DCArtboard>
    </div>
  );
}

function ST2FeedMock() {
  return (
    <div style={{ background: '#f3f2ef', width: '100%', height: '100%', padding: 20, fontFamily: '-apple-system, system-ui, sans-serif', fontSize: 13, color: '#000000e6' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: st2.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 800, color: st2.marker, fontSize: 20 }}>AR</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Alex Rowe</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>I teach AI like a person would · 42k followers</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 11, marginTop: 2 }}>2h · 🌐</div>
          </div>
        </div>
        <div style={{ lineHeight: 1.5, marginBottom: 12, fontSize: 14 }}>
          The AI didn't get smarter last month. You did. Or rather — you <i>started noticing</i>.<br/><br/>
          A lesson from a whiteboard, with receipts ↓
        </div>
        <div style={{ background: st2.cream, aspectRatio: '4/5', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, ...st2paper }} />
          <div style={{
            position: 'absolute', top: 20, left: 0, right: 0, height: 160,
            background: `linear-gradient(160deg, #8a6a48, #4a3d2c)`,
            backgroundImage: `linear-gradient(160deg, rgba(0,0,0,0.45), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)`,
          }}>
            <div style={{ position: 'absolute', inset: 0, ...halftone, opacity: 0.12 }} />
          </div>
          <div style={{ position: 'absolute', top: 90, left: 14, right: 14 }}>
            <GlassBlock style={{ padding: 14 }}>
              <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 34, lineHeight: 0.86, letterSpacing: -1.5, color: st2.ink }}>
                AI didn't<br/>get <span style={{ background: st2.marker, padding: '0 4px' }}>smarter.</span>
              </div>
              <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 22, color: st2.ink }}>we just noticed.</div>
            </GlassBlock>
          </div>
          <div style={{ position: 'absolute', bottom: 10, left: 10, right: 10, fontFamily: '"JetBrains Mono", monospace', fontSize: 8, color: st2.inkSoft, display: 'flex', justifyContent: 'space-between', letterSpacing: 1 }}>
            <span>LSN_042</span><span>STUDIO·V2</span><span>04.20.26</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>
          <span>👍❤️💡 4,128</span>
          <span style={{ marginLeft: 'auto' }}>389 comments</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StudioV2Concept });
