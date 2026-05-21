// Concept 2 — SIGNAL
// Bold minimalism. Poppins at extreme scale. Monochrome + one electric accent.
// Vibe: Swiss poster meets AI research lab.

const sg = {
  bg: '#f7f6f3',        // cool off-white, Cloud-Dancer-adjacent
  ink: '#0d0d0e',
  inkSoft: '#6a6a6e',
  rule: '#d8d6d0',
  accent: '#ff3b1f',    // electric signal red (one of two accents allowed)
  accentAlt: '#1f3bff', // deep signal blue (rare, for data/proof)
};

function SignalConcept() {
  return (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <SGSystemCard />
      <SGLinkedInPost />
    </div>
  );
}

function SGSystemCard() {
  return (
    <DCArtboard label="02 — SIGNAL · Design System" width={900} height={1400}>
      <div style={{ background: sg.bg, width: '100%', height: '100%', padding: '56px 56px', fontFamily: 'Poppins, sans-serif', color: sg.ink, position: 'relative', overflow: 'hidden' }}>
        {/* grid overlay */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `linear-gradient(${sg.rule} 1px, transparent 1px)`,
          backgroundSize: '100% 40px', opacity: 0.35 }} />

        {/* header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: sg.inkSoft, marginBottom: 32, position: 'relative' }}>
          <span>concept.02 / signal</span>
          <span>● ai.instructor // v1</span>
        </div>

        {/* giant title */}
        <div style={{ position: 'relative', marginBottom: 36 }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 220, lineHeight: 0.82, letterSpacing: -8, color: sg.ink }}>
            SIG<span style={{ color: sg.accent }}>—</span><br/>NAL.
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: 28, maxWidth: 260, fontSize: 13, lineHeight: 1.5, color: sg.inkSoft, fontWeight: 300 }}>
            Cut through the noise. Poppins at maximum volume, monochrome discipline, one sharp accent. For teaching AI with <b style={{ color: sg.ink, fontWeight: 600 }}>precision and confidence</b>.
          </div>
        </div>

        {/* Typography block */}
        <div style={{ position: 'relative', borderTop: `1px solid ${sg.ink}`, paddingTop: 20, marginBottom: 36 }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: sg.inkSoft }}>A / TYPE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: sg.inkSoft }}>poppins is the whole family</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, marginBottom: 12 }}>
            {[
              ['800', 'Display', 'Aa', 72],
              ['600', 'Subhead', 'Aa', 44],
              ['400', 'Body', 'Aa', 32],
              ['300', 'Long-form', 'Aa', 32],
              ['500', 'Label', 'AA', 24],
              ['mono', 'System', '01', 24],
            ].map(([w, role, sample, size]) => (
              <div key={role} style={{ border: `1px solid ${sg.rule}`, padding: 14, background: '#fff' }}>
                <div style={{
                  fontFamily: w === 'mono' ? '"JetBrains Mono", monospace' : 'Poppins',
                  fontWeight: w === 'mono' ? 500 : Number(w),
                  fontSize: size, lineHeight: 1, letterSpacing: w === '800' ? -2 : -0.5,
                  textTransform: role === 'Label' ? 'uppercase' : 'none',
                }}>{sample}</div>
                <div style={{ marginTop: 10, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1, textTransform: 'uppercase', color: sg.inkSoft }}>
                  {w} · {role}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: sg.inkSoft, fontWeight: 300 }}>
            <b style={{ fontWeight: 600, color: sg.ink }}>Rule:</b> Display only at 96px+. Never pair two weights closer than 200 apart. JetBrains Mono for metadata, code, numbers.
          </div>
        </div>

        {/* Color */}
        <div style={{ position: 'relative', marginBottom: 36 }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: sg.inkSoft, marginBottom: 14 }}>B / COLOUR</div>
          <div style={{ display: 'flex', gap: 0, border: `1px solid ${sg.ink}` }}>
            {[
              [sg.bg, 'PAPER', '#F7F6F3', 'dark'],
              ['#ffffff', 'WHITE', '#FFFFFF', 'dark'],
              [sg.rule, 'RULE', '#D8D6D0', 'dark'],
              [sg.inkSoft, 'SOFT', '#6A6A6E', 'light'],
              [sg.ink, 'INK', '#0D0D0E', 'light'],
              [sg.accent, 'SIGNAL', '#FF3B1F', 'light'],
              [sg.accentAlt, 'PROOF', '#1F3BFF', 'light'],
            ].map(([c, n, h, mode]) => (
              <div key={n} style={{ flex: 1, background: c, padding: '60px 10px 10px', color: mode === 'light' ? '#fff' : sg.ink, borderRight: `1px solid ${sg.ink}`, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1 }}>
                <div style={{ fontWeight: 600 }}>{n}</div>
                <div style={{ opacity: 0.7 }}>{h}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: sg.inkSoft, fontWeight: 300 }}>
            <b style={{ fontWeight: 600, color: sg.ink }}>Rule:</b> 95% monochrome. Signal (red) = call-outs, single words, hot claims. Proof (blue) = data, charts, citations. Never mix both in one frame.
          </div>
        </div>

        {/* Principles */}
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: sg.inkSoft, marginBottom: 14 }}>C / PRINCIPLES</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, border: `1px solid ${sg.ink}`, background: sg.ink }}>
            {[
              ['01', 'Say one thing', 'Every post, one claim, loud.'],
              ['02', 'Scale is the design', 'If it fits the viewport comfortably, it is too small.'],
              ['03', 'Real photos', 'Candid, desaturated, off-centre. No stock. No generated.'],
              ['04', 'Numbers are a font', 'Stats in JetBrains Mono, never in prose.'],
            ].map(([n, t, d]) => (
              <div key={n} style={{ background: sg.bg, padding: 20 }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: sg.accent, marginBottom: 8 }}>{n}</div>
                <div style={{ fontWeight: 600, fontSize: 20, letterSpacing: -0.5 }}>{t}</div>
                <div style={{ fontSize: 13, color: sg.inkSoft, marginTop: 4, lineHeight: 1.45, fontWeight: 300 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DCArtboard>
  );
}

function SGLinkedInPost() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <DCArtboard label="LinkedIn post · 1080 × 1350" width={540} height={675}>
        <div style={{ background: sg.bg, width: '100%', height: '100%', padding: '40px 40px', fontFamily: 'Poppins, sans-serif', color: sg.ink, position: 'relative', overflow: 'hidden' }}>
          {/* meta */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: sg.inkSoft, paddingBottom: 10, borderBottom: `1px solid ${sg.ink}`, marginBottom: 28 }}>
            <span>POST · 017</span>
            <span>AI / INSTRUCTOR</span>
            <span>2026</span>
          </div>

          {/* giant stat */}
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 240, lineHeight: 0.82, letterSpacing: -10, marginBottom: 0 }}>
            73<span style={{ color: sg.accent }}>%</span>
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, letterSpacing: 1, color: sg.inkSoft, marginTop: 4, marginBottom: 26 }}>
            of my students think AI "understands" them.
          </div>

          {/* headline */}
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 42, lineHeight: 0.95, letterSpacing: -1.5, marginBottom: 18 }}>
            It doesn't.<br/>
            And that's <span style={{ color: sg.accent }}>good news.</span>
          </div>

          {/* body */}
          <div style={{ fontSize: 15, lineHeight: 1.5, color: sg.inkSoft, fontWeight: 300, marginBottom: 28 }}>
            If it understood, you couldn't learn from it. Understanding is the part <b style={{ color: sg.ink, fontWeight: 500 }}>you</b> bring.
          </div>

          {/* photo strip */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 0 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                flex: 1, height: 96,
                background: `linear-gradient(${120 + i*30}deg, #2a2a2e, #6a6a6e)`,
                backgroundImage: `linear-gradient(${120 + i*30}deg, rgba(0,0,0,0.5), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.02) 0 2px, transparent 2px 6px)`,
                filter: 'grayscale(1) contrast(1.1)',
                position: 'relative',
              }}>
                <div style={{ position: 'absolute', bottom: 4, left: 6, fontFamily: '"JetBrains Mono", monospace', fontSize: 8, color: 'rgba(255,255,255,0.7)' }}>
                  IMG_00{i+1}
                </div>
              </div>
            ))}
          </div>

          {/* footer */}
          <div style={{ position: 'absolute', bottom: 24, left: 40, right: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: sg.inkSoft, letterSpacing: 1 }}>
            <span>@ALEXROWE</span>
            <span>→ SWIPE FOR THE 27%</span>
          </div>
        </div>
      </DCArtboard>

      <DCArtboard label="LinkedIn — feed view" width={540} height={520}>
        <SGFeedMock />
      </DCArtboard>
    </div>
  );
}

function SGFeedMock() {
  return (
    <div style={{ background: '#f3f2ef', width: '100%', height: '100%', padding: 20, fontFamily: '-apple-system, system-ui, sans-serif', fontSize: 13, color: '#000000e6' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: sg.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 800, color: sg.accent, fontSize: 20 }}>AR</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Alex Rowe</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>I teach AI like a human would · 42k followers</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 11, marginTop: 2 }}>2h · 🌐</div>
          </div>
        </div>
        <div style={{ lineHeight: 1.5, marginBottom: 12, fontSize: 14 }}>
          73% of my students think AI understands them.<br/><br/>
          Spoiler: it doesn't. And that's the best thing about it. Here's why ↓
        </div>
        <div style={{ background: sg.bg, aspectRatio: '4/5', position: 'relative', overflow: 'hidden', padding: 24, color: sg.ink }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 160, lineHeight: 0.82, letterSpacing: -6 }}>
            73<span style={{ color: sg.accent }}>%</span>
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1, color: sg.inkSoft, marginTop: 2 }}>
            OF MY STUDENTS THINK AI "UNDERSTANDS" THEM.
          </div>
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 28, lineHeight: 0.95, letterSpacing: -1, marginTop: 22 }}>
            It doesn't.<br/>
            And that's <span style={{ color: sg.accent }}>good news.</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>
          <span>👍❤️💡 2,901</span>
          <span style={{ marginLeft: 'auto' }}>248 comments</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SignalConcept });
