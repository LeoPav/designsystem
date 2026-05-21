// Concept 1 — FIELD NOTES
// Editorial, analog, warm. Like a beloved professor's zine.

const fn = {
  paper: '#f4efe6',
  paperDeep: '#ebe3d3',
  ink: '#1a1814',
  inkSoft: '#4a4339',
  rule: '#c9bfa8',
  accent: '#d84a1f',      // vermillion — the one hot moment
  accentInk: '#7a2a11',
  highlight: '#f0d878',
};

// Grainy paper texture via SVG noise
const paperBg = {
  background: fn.paper,
  backgroundImage:
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0 0.07 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
};

function FieldNotesConcept() {
  return (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <FNSystemCard />
      <FNLinkedInPost />
    </div>
  );
}

function FNSystemCard() {
  return (
    <DCArtboard label="01 — FIELD NOTES · Design System" width={900} height={1400}>
      <div style={{ ...paperBg, width: '100%', height: '100%', padding: '56px 64px', fontFamily: 'Poppins, sans-serif', color: fn.ink, position: 'relative', overflow: 'hidden' }}>
        {/* margin rule like notebook paper */}
        <div style={{ position: 'absolute', left: 64, top: 0, bottom: 0, width: 1, background: fn.accent, opacity: 0.3 }} />

        {/* header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: `1px solid ${fn.rule}`, paddingBottom: 16, marginBottom: 40 }}>
          <div style={{ fontFamily: '"DM Serif Display", Georgia, serif', fontSize: 13, letterSpacing: 1.5, textTransform: 'uppercase', color: fn.inkSoft }}>Concept №1</div>
          <div style={{ fontSize: 11, fontFamily: '"JetBrains Mono", monospace', color: fn.inkSoft, letterSpacing: 0.5 }}>fld.01 / ai.instructor</div>
        </div>

        {/* title */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: '"DM Serif Display", Georgia, serif', fontSize: 92, lineHeight: 0.9, letterSpacing: -2, color: fn.ink }}>
            Field<br/>
            <em style={{ fontStyle: 'italic', color: fn.accent }}>Notes.</em>
          </div>
          <div style={{ marginTop: 20, fontSize: 17, lineHeight: 1.5, color: fn.inkSoft, maxWidth: 540, fontWeight: 300 }}>
            AI taught like a craft. Warm paper, real ink, a teacher's margin notes.
            For the people who miss the <span style={{ color: fn.accent, fontWeight: 500 }}>human hand</span> behind the machine.
          </div>
        </div>

        {/* Typography */}
        <div style={{ marginBottom: 40 }}>
          <FNSectionLabel>A. Typography</FNSectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 16 }}>
            <div style={{ borderTop: `1px solid ${fn.rule}`, paddingTop: 12 }}>
              <div style={{ fontSize: 10, fontFamily: '"JetBrains Mono", monospace', color: fn.inkSoft, letterSpacing: 1, marginBottom: 8 }}>DISPLAY · DM SERIF DISPLAY</div>
              <div style={{ fontFamily: '"DM Serif Display", Georgia, serif', fontSize: 56, lineHeight: 1, letterSpacing: -1.5 }}>Teach like you mean it.</div>
              <div style={{ fontSize: 12, color: fn.inkSoft, marginTop: 8 }}>Headlines only. Italic for emphasis.</div>
            </div>
            <div style={{ borderTop: `1px solid ${fn.rule}`, paddingTop: 12 }}>
              <div style={{ fontSize: 10, fontFamily: '"JetBrains Mono", monospace', color: fn.inkSoft, letterSpacing: 1, marginBottom: 8 }}>BODY · POPPINS</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 300, fontSize: 22, lineHeight: 1.35 }}>The model isn't magic — it's maths with a good memory.</div>
              <div style={{ fontSize: 12, color: fn.inkSoft, marginTop: 8 }}>Poppins 300 / 500 / 600. Never 700+.</div>
            </div>
          </div>
          <div style={{ marginTop: 20, padding: 12, background: fn.paperDeep, fontSize: 12, fontFamily: '"JetBrains Mono", monospace', color: fn.inkSoft, lineHeight: 1.7 }}>
            RULES ─ H1: Serif, 72–96px, letter-spacing -2. ⋅ H2: Poppins 600, 28–36px. ⋅ Body: Poppins 300, 17px, line 1.55. ⋅ Meta: JetBrains Mono, 11px, uppercase.
          </div>
        </div>

        {/* Color */}
        <div style={{ marginBottom: 40 }}>
          <FNSectionLabel>B. Colour</FNSectionLabel>
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <FNSwatch color={fn.paper} name="Paper" code="#F4EFE6" dark />
            <FNSwatch color={fn.paperDeep} name="Deep" code="#EBE3D3" dark />
            <FNSwatch color={fn.ink} name="Ink" code="#1A1814" />
            <FNSwatch color={fn.accent} name="Vermillion" code="#D84A1F" />
            <FNSwatch color={fn.highlight} name="Highlight" code="#F0D878" dark />
          </div>
          <div style={{ marginTop: 16, fontSize: 14, fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', color: fn.inkSoft }}>
            One hot accent. Use it like a red pen — sparingly, with intent.
          </div>
        </div>

        {/* Principles */}
        <div>
          <FNSectionLabel>C. Principles</FNSectionLabel>
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {[
              ['01', 'Real photos', 'Scanned, grainy, a little over-exposed. Never generated.'],
              ['02', 'Margin voice', 'Annotate like a teacher. Small notes. Arrows. Underlines.'],
              ['03', 'One accent', 'Vermillion is a red pen. Headlines, one word, or nothing.'],
              ['04', 'Imperfect edges', 'Torn paper, half-crossed words, slight rotation.'],
            ].map(([n, t, d]) => (
              <div key={n} style={{ display: 'flex', gap: 12 }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: fn.accent, paddingTop: 3 }}>{n}</div>
                <div>
                  <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 20, lineHeight: 1.1 }}>{t}</div>
                  <div style={{ fontSize: 13, color: fn.inkSoft, marginTop: 4, lineHeight: 1.5, fontWeight: 300 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DCArtboard>
  );
}

function FNSectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: fn.inkSoft }}>{children}</div>
      <div style={{ flex: 1, height: 1, background: fn.rule }} />
    </div>
  );
}

function FNSwatch({ color, name, code, dark }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ background: color, height: 92, border: dark ? `1px solid ${fn.rule}` : 'none' }} />
      <div style={{ marginTop: 8, fontFamily: '"DM Serif Display", serif', fontSize: 16 }}>{name}</div>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: fn.inkSoft, letterSpacing: 0.5 }}>{code}</div>
    </div>
  );
}

// LinkedIn post — single 1080x1350 image
function FNLinkedInPost() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <DCArtboard label="LinkedIn post · 1080 × 1350" width={540} height={675}>
        <div style={{ ...paperBg, width: '100%', height: '100%', padding: '44px 48px', fontFamily: 'Poppins, sans-serif', color: fn.ink, position: 'relative', overflow: 'hidden' }}>
          {/* torn edge top */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: `repeating-linear-gradient(90deg, ${fn.paper} 0 8px, transparent 8px 14px)` }} />

          {/* meta header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: fn.inkSoft, borderBottom: `1px solid ${fn.rule}`, paddingBottom: 10, marginBottom: 28 }}>
            <span>№ 042 · Lesson from today</span>
            <span style={{ color: fn.accent }}>● LIVE</span>
          </div>

          {/* headline */}
          <div style={{ fontFamily: '"DM Serif Display", Georgia, serif', fontSize: 56, lineHeight: 0.95, letterSpacing: -1.2, marginBottom: 20 }}>
            Your AI<br/>
            doesn't <em style={{ fontStyle: 'italic', color: fn.accent }}>think.</em><br/>
            <span style={{ fontSize: 36, color: fn.inkSoft }}>It <u style={{ textDecorationColor: fn.accent, textDecorationThickness: 2 }}>remembers</u>.</span>
          </div>

          {/* photo placeholder with caption */}
          <div style={{ position: 'relative', marginBottom: 20, transform: 'rotate(-1deg)' }}>
            <div style={{
              height: 180,
              background: `linear-gradient(135deg, #8a7a62, #4a4339)`,
              backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 4px)`,
              display: 'flex', alignItems: 'flex-end', padding: 16,
              boxShadow: `8px 8px 0 ${fn.ink}`,
            }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, color: 'rgba(255,255,255,0.85)', letterSpacing: 1 }}>
                [ photo: whiteboard, student's notebook, mug of tea ]
              </div>
            </div>
            <div style={{ position: 'absolute', right: -8, top: -8, fontFamily: '"Caveat", cursive', fontSize: 22, color: fn.accent, transform: 'rotate(6deg)' }}>
              ← real life
            </div>
          </div>

          {/* body */}
          <div style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 300, color: fn.inkSoft, marginBottom: 16 }}>
            Every student asks me: <span style={{ color: fn.ink, fontWeight: 500 }}>"is it sentient?"</span> No. It's maths with a very good memory of <em>what humans wrote</em>. Once you see that, everything else clicks.
          </div>

          {/* footer */}
          <div style={{ position: 'absolute', bottom: 36, left: 48, right: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `1px solid ${fn.rule}`, paddingTop: 12 }}>
            <div>
              <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>Alex Rowe</div>
              <div style={{ fontSize: 11, color: fn.inkSoft }}>AI, taught slowly.</div>
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: fn.inkSoft }}>
              ↳ swipe for the proof
            </div>
          </div>
        </div>
      </DCArtboard>

      <DCArtboard label="LinkedIn — feed view" width={540} height={520}>
        <FNFeedMock />
      </DCArtboard>
    </div>
  );
}

function FNFeedMock() {
  return (
    <div style={{ background: '#f3f2ef', width: '100%', height: '100%', padding: 20, fontFamily: '-apple-system, system-ui, sans-serif', fontSize: 13, color: '#000000e6' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: fn.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"DM Serif Display", serif', color: fn.paper, fontSize: 22 }}>A</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Alex Rowe</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>Teaching AI to humans · 42k followers</div>
            <div style={{ color: 'rgba(0,0,0,0.6)', fontSize: 11, marginTop: 2 }}>2h · 🌐</div>
          </div>
        </div>
        <div style={{ lineHeight: 1.5, marginBottom: 12, fontSize: 14 }}>
          A student asked me yesterday if ChatGPT is alive.<br/><br/>
          I poured her another coffee and said: <i>let me show you the inside of the machine.</i><br/><br/>
          Here's what I drew for her. ↓
        </div>
        <div style={{ ...paperBg, aspectRatio: '4/5', position: 'relative', overflow: 'hidden', padding: 24, color: fn.ink }}>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 32, lineHeight: 0.95, letterSpacing: -0.5 }}>
            Your AI doesn't <em style={{ color: fn.accent }}>think.</em>
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 22, color: fn.inkSoft, marginTop: 6 }}>It <u style={{ textDecorationColor: fn.accent }}>remembers</u>.</div>
          <div style={{ position: 'absolute', bottom: 16, left: 24, right: 24, fontFamily: '"JetBrains Mono", monospace', fontSize: 8, letterSpacing: 1, color: fn.inkSoft, textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
            <span>Field Notes № 042</span><span>alex rowe</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'rgba(0,0,0,0.6)', fontSize: 12 }}>
          <span>👍❤️💡 1,284</span>
          <span style={{ marginLeft: 'auto' }}>137 comments</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FieldNotesConcept });
