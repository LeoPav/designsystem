// Concept 3 — STUDIO
// Tactile maximalism. Polaroid photos, masking tape, highlighter, collage.
// The creator studio aesthetic — warm, human, a little messy.

const st = {
  cream: '#faf3e3',
  creamDeep: '#f2e6c5',
  ink: '#222019',
  inkSoft: '#5c554a',
  tape: 'rgba(235, 220, 160, 0.75)',
  marker: '#ff9b42',        // marker/highlighter orange
  pop: '#e84a73',           // hot pink sticker accent
  sage: '#9cb09b',          // soft sage balance
};

function StudioConcept() {
  return (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <STSystemCard />
      <STLinkedInPost />
    </div>
  );
}

function Tape({ top, left, right, width = 90, rotate = -3, color = st.tape }) {
  return (
    <div style={{
      position: 'absolute', top, left, right, width, height: 22,
      background: color,
      boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 2,
      backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0 3px, transparent 3px 6px)',
    }} />
  );
}

function Polaroid({ tint = '#7a6a52', label, children, rotate = 0, width = 220, style = {} }) {
  return (
    <div style={{
      position: 'relative', width,
      background: '#fff', padding: '10px 10px 34px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.18), 0 1px 2px rgba(0,0,0,0.1)',
      transform: `rotate(${rotate}deg)`,
      fontFamily: 'Poppins, sans-serif',
      ...style,
    }}>
      <div style={{
        aspectRatio: '1/1',
        background: `linear-gradient(135deg, ${tint}, ${tint}aa)`,
        backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.35), rgba(0,0,0,0.05)), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 4px)`,
        position: 'relative',
      }}>
        {children}
      </div>
      <div style={{ position: 'absolute', bottom: 10, left: 12, right: 12, fontFamily: '"Caveat", "Comic Sans MS", cursive', fontSize: 14, color: st.ink }}>
        {label}
      </div>
    </div>
  );
}

function STSystemCard() {
  return (
    <DCArtboard label="03 — STUDIO · Design System" width={900} height={1400}>
      <div style={{ background: st.cream, width: '100%', height: '100%', padding: '48px 52px', fontFamily: 'Poppins, sans-serif', color: st.ink, position: 'relative', overflow: 'hidden' }}>
        {/* subtle paper grain */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.85' numOctaves='2' seed='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.25 0 0 0 0 0.15 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }} />

        {/* header */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
          <div style={{ fontFamily: '"Caveat", cursive', fontSize: 24, color: st.inkSoft, transform: 'rotate(-1deg)' }}>concept nº 3 —</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: st.inkSoft }}>STUDIO / v1</div>
        </div>

        {/* title with collage */}
        <div style={{ position: 'relative', marginBottom: 40, minHeight: 200 }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 140, lineHeight: 0.85, letterSpacing: -5 }}>
            Stu<span style={{ background: st.marker, padding: '0 8px', boxDecorationBreak: 'clone' }}>dio.</span>
          </div>
          <div style={{
            position: 'absolute', top: 6, right: 20, width: 120,
            background: '#fff', padding: '8px 8px 22px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            transform: 'rotate(5deg)',
          }}>
            <div style={{ aspectRatio: '1/1', background: `linear-gradient(135deg, ${st.sage}, #6a8070)`,
              backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0)), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 4px)`,
            }} />
            <div style={{ position: 'absolute', bottom: 4, left: 8, fontFamily: '"Caveat", cursive', fontSize: 12, color: st.ink }}>me, thinking</div>
            <Tape top={-10} left={40} width={40} rotate={-10} />
          </div>
          <div style={{ marginTop: 16, fontSize: 17, lineHeight: 1.55, fontWeight: 300, color: st.inkSoft, maxWidth: 560 }}>
            A collage of real photos, real handwriting, real opinions. Poppins does the heavy lifting, <span style={{ fontFamily: '"Caveat", cursive', color: st.pop, fontSize: 22 }}>Caveat does the feelings.</span>
          </div>
        </div>

        {/* Typography */}
        <div style={{ position: 'relative', marginBottom: 36 }}>
          <STLabel n="A">typography</STLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            <div style={{ background: '#fff', padding: 18, position: 'relative' }}>
              <Tape top={-10} left={14} width={70} rotate={-5} />
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st.inkSoft, marginBottom: 6 }}>DISPLAY</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 48, lineHeight: 0.9, letterSpacing: -1.5 }}>Poppins, loud.</div>
              <div style={{ fontSize: 12, color: st.inkSoft, marginTop: 8 }}>700 / 800 · -5% tracking · hit hard.</div>
            </div>
            <div style={{ background: '#fff', padding: 18, position: 'relative' }}>
              <Tape top={-10} right={14} width={70} rotate={4} />
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st.inkSoft, marginBottom: 6 }}>ACCENT</div>
              <div style={{ fontFamily: '"Caveat", cursive', fontSize: 48, lineHeight: 0.9, color: st.pop }}>this is the feeling</div>
              <div style={{ fontSize: 12, color: st.inkSoft, marginTop: 8 }}>Caveat · margin notes, jokes, arrows.</div>
            </div>
            <div style={{ background: '#fff', padding: 18 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st.inkSoft, marginBottom: 6 }}>BODY</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 300, fontSize: 18, lineHeight: 1.4 }}>The machine learned everything we ever wrote. It also learned our mistakes.</div>
              <div style={{ fontSize: 12, color: st.inkSoft, marginTop: 8 }}>Poppins 300 · 16-18px · line 1.5.</div>
            </div>
            <div style={{ background: '#fff', padding: 18 }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st.inkSoft, marginBottom: 6 }}>METADATA</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, letterSpacing: 0.5 }}>LESSON_017 · 04.20.26</div>
              <div style={{ fontSize: 12, color: st.inkSoft, marginTop: 8 }}>JetBrains Mono · labels, codes, timestamps.</div>
            </div>
          </div>
          <div style={{ marginTop: 14, fontSize: 12, color: st.inkSoft, fontWeight: 300, display: 'flex', gap: 8 }}>
            <b style={{ fontWeight: 600, color: st.ink }}>Rule:</b> Poppins is the voice. Caveat is the soul. One Caveat per composition — highlight, joke, or margin aside. Never body copy.
          </div>
        </div>

        {/* Color */}
        <div style={{ position: 'relative', marginBottom: 36 }}>
          <STLabel n="B">palette</STLabel>
          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            {[
              [st.cream, 'Cream', '#FAF3E3', 'dark'],
              [st.creamDeep, 'Crust', '#F2E6C5', 'dark'],
              [st.ink, 'Ink', '#222019', 'light'],
              [st.marker, 'Marker', '#FF9B42', 'dark'],
              [st.pop, 'Pop', '#E84A73', 'light'],
              [st.sage, 'Sage', '#9CB09B', 'dark'],
            ].map(([c, n, h, m]) => (
              <div key={n} style={{ flex: 1 }}>
                <div style={{ background: c, height: 88, border: m === 'dark' ? '1px solid #e0d8c2' : 'none' }} />
                <div style={{ marginTop: 6, fontFamily: 'Poppins', fontWeight: 600, fontSize: 14 }}>{n}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, color: st.inkSoft }}>{h}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: st.inkSoft, fontWeight: 300 }}>
            <b style={{ fontWeight: 600, color: st.ink }}>Rule:</b> Cream grounds, Ink anchors. Marker highlights one phrase per piece. Pop is reserved for emotion (quotes, stickers). Sage balances green undertones in real photos.
          </div>
        </div>

        {/* Principles */}
        <div style={{ position: 'relative' }}>
          <STLabel n="C">principles</STLabel>
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              ['01', 'Everything is a collage', 'Layer photos, tape, text, handwriting. Nothing is flat.'],
              ['02', 'Real photos, polaroid-framed', 'White border, soft tint, tape in one corner.'],
              ['03', 'Highlight one word', 'Marker orange under a single phrase — the thesis.'],
              ['04', 'Slightly wonky', '±3° rotation on frames, tape, and labels. Never zero.'],
            ].map(([n, t, d]) => (
              <div key={n} style={{ background: '#fff', padding: 16, position: 'relative' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                  <div style={{ fontFamily: '"Caveat", cursive', fontSize: 28, color: st.pop, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 18, letterSpacing: -0.5 }}>{t}</div>
                </div>
                <div style={{ fontSize: 13, color: st.inkSoft, marginTop: 6, lineHeight: 1.45, fontWeight: 300 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DCArtboard>
  );
}

function STLabel({ n, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ fontFamily: '"Caveat", cursive', fontSize: 26, color: st.pop, lineHeight: 1 }}>{n}.</div>
      <div style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 18, letterSpacing: -0.3, textTransform: 'lowercase' }}>{children}</div>
      <div style={{ flex: 1, height: 2, background: st.ink, marginLeft: 4 }} />
    </div>
  );
}

function STLinkedInPost() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <DCArtboard label="LinkedIn post · 1080 × 1350" width={540} height={675}>
        <div style={{ background: st.cream, width: '100%', height: '100%', padding: '36px 32px', fontFamily: 'Poppins, sans-serif', color: st.ink, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.85' numOctaves='2' seed='3'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.25 0 0 0 0 0.15 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }} />

          {/* meta */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: st.inkSoft, marginBottom: 14 }}>
            <span>LESSON_017</span>
            <span>04.20.26</span>
          </div>

          {/* headline */}
          <div style={{ position: 'relative', fontFamily: 'Poppins', fontWeight: 700, fontSize: 56, lineHeight: 0.92, letterSpacing: -2, marginBottom: 22 }}>
            AI learned<br/>
            from <span style={{ background: st.marker, padding: '0 6px', boxDecorationBreak: 'clone' }}>everyone</span><br/>
            who ever <span style={{ fontFamily: '"Caveat", cursive', fontWeight: 400, fontSize: 68, color: st.pop }}>typed.</span>
          </div>

          {/* polaroid cluster */}
          <div style={{ position: 'relative', height: 220, marginBottom: 16 }}>
            <div style={{ position: 'absolute', top: 8, left: 12 }}>
              <Polaroid tint="#8a6a48" label="mum's recipes, 2003" rotate={-5} width={168}>
                <Tape top={-10} left={50} width={60} rotate={-8} />
              </Polaroid>
            </div>
            <div style={{ position: 'absolute', top: 18, left: 172 }}>
              <Polaroid tint="#6a7a8a" label="my first forum post" rotate={4} width={168}>
                <Tape top={-10} right={40} width={60} rotate={6} />
              </Polaroid>
            </div>
            <div style={{ position: 'absolute', top: 0, left: 330 }}>
              <Polaroid tint="#8a7a62" label="your tweet, 2019" rotate={-2} width={160}>
                <Tape top={-10} left={50} width={60} rotate={-3} />
              </Polaroid>
            </div>
            {/* margin note */}
            <div style={{ position: 'absolute', bottom: -6, left: 40, fontFamily: '"Caveat", cursive', fontSize: 22, color: st.ink, transform: 'rotate(-2deg)' }}>
              ← yes, really. all of it.
            </div>
          </div>

          {/* footer */}
          <div style={{ position: 'absolute', bottom: 24, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `1.5px solid ${st.ink}`, paddingTop: 10 }}>
            <div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 16 }}>Alex Rowe</div>
              <div style={{ fontSize: 11, color: st.inkSoft }}>AI, explained like a person would.</div>
            </div>
            <div style={{ fontFamily: '"Caveat", cursive', fontSize: 22, color: st.pop, transform: 'rotate(-3deg)' }}>
              keep scrolling →
            </div>
          </div>
        </div>
      </DCArtboard>

      <DCArtboard label="LinkedIn — feed view" width={540} height={520}>
        <STFeedMock />
      </DCArtboard>
    </div>
  );
}

function STFeedMock() {
  return (
    <div style={{ background: '#f3f2ef', width: '100%', height: '100%', padding: 20, fontFamily: '-apple-system, system-ui, sans-serif', fontSize: 13, color: '#000000e6' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: st.marker, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Caveat", cursive', color: st.ink, fontSize: 26 }}>A</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Alex Rowe</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>AI explained like a human would · 42k followers</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 11, marginTop: 2 }}>2h · 🌐</div>
          </div>
        </div>
        <div style={{ lineHeight: 1.5, marginBottom: 12, fontSize: 14 }}>
          People ask me where AI's "intelligence" comes from.<br/><br/>
          Short answer: <b>from you.</b> And your mum. And that guy who posted about sourdough in 2011.<br/><br/>
          Here's the receipt ↓
        </div>
        <div style={{ background: st.cream, aspectRatio: '4/5', position: 'relative', overflow: 'hidden', padding: 18, color: st.ink }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 36, lineHeight: 0.92, letterSpacing: -1.2 }}>
            AI learned<br/>from <span style={{ background: st.marker, padding: '0 4px' }}>everyone</span><br/>who ever <span style={{ fontFamily: '"Caveat", cursive', fontWeight: 400, fontSize: 42, color: st.pop }}>typed.</span>
          </div>
          <div style={{ position: 'absolute', bottom: 16, right: 16, fontFamily: '"Caveat", cursive', fontSize: 18, color: st.ink, transform: 'rotate(-3deg)' }}>
            yes, really.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>
          <span>👍❤️💡 3,412</span>
          <span style={{ marginLeft: 'auto' }}>412 comments</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StudioConcept });
