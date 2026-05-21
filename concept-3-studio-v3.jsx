// Studio v3 — Personal layer
// Music · Tennis · Photography infused into the visual vocabulary.
// Same system, more soul.

const s3 = {
  cream: '#f6ede0',
  creamDeep: '#ecdfc7',
  ink: '#1a1814',
  inkSoft: '#5c554a',
  rule: '#c9bda4',
  flare: '#ff7a2c',
  heat: '#e64866',
  cobalt: '#2942ff',
  sage: '#98a790',
  courtClay: '#c15a36', // tennis clay
};

const s3paper = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='2' seed='9'/%3E%3CfeColorMatrix values='0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` };

// ─── Visual motif primitives ─────────────────────────────
function MotifStaff({ color = s3.ink, width = 120 }) {
  return (
    <svg width={width} height="24" viewBox="0 0 120 24" style={{ display: 'block' }}>
      {[4,9,14,19].map((y,i) => <line key={i} x1="0" y1={y} x2="120" y2={y} stroke={color} strokeWidth="0.6" opacity="0.5"/>)}
      <circle cx="14" cy="14" r="2.5" fill={color}/>
      <line x1="16.5" y1="14" x2="16.5" y2="3" stroke={color} strokeWidth="0.8"/>
      <circle cx="42" cy="9" r="2.5" fill={color}/>
      <line x1="44.5" y1="9" x2="44.5" y2="23" stroke={color} strokeWidth="0.8"/>
      <circle cx="70" cy="12" r="2.5" fill={color}/>
      <line x1="72.5" y1="12" x2="72.5" y2="2" stroke={color} strokeWidth="0.8"/>
      <circle cx="98" cy="7" r="2.5" fill={color}/>
      <line x1="100.5" y1="7" x2="100.5" y2="23" stroke={color} strokeWidth="0.8"/>
    </svg>
  );
}

function CourtMotif({ width = 140, color = s3.ink, clay = s3.courtClay }) {
  return (
    <svg width={width} height="90" viewBox="0 0 140 90" style={{ display: 'block' }}>
      <rect x="0" y="0" width="140" height="90" fill={clay}/>
      <rect x="10" y="8" width="120" height="74" fill="none" stroke="#fff" strokeWidth="1.5"/>
      <line x1="70" y1="8" x2="70" y2="82" stroke="#fff" strokeWidth="1"/>
      <line x1="10" y1="45" x2="130" y2="45" stroke={color} strokeWidth="0.8" strokeDasharray="3 3"/>
      <rect x="35" y="30" width="70" height="30" fill="none" stroke="#fff" strokeWidth="1"/>
      <circle cx="70" cy="45" r="3" fill="#fafa6a" stroke={color} strokeWidth="0.5"/>
    </svg>
  );
}

function ContactSheet({ width = 180 }) {
  return (
    <div style={{ width, background: s3.ink, padding: 6, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3 }}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} style={{
          aspectRatio: '4/3',
          background: `linear-gradient(${120 + i*20}deg, #8a7a5c, #3a2f20)`,
          backgroundImage: `linear-gradient(${120 + i*20}deg, rgba(0,0,0,0.4), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 4px)`,
          outline: i === 4 ? `2px solid ${s3.flare}` : 'none',
          position: 'relative',
        }}>
          {i === 4 && <div style={{ position: 'absolute', top: 2, right: 2, fontFamily: '"JetBrains Mono", monospace', fontSize: 7, color: s3.flare }}>✕</div>}
          <div style={{ position: 'absolute', bottom: 1, left: 2, fontFamily: '"JetBrains Mono", monospace', fontSize: 6, color: 'rgba(255,255,255,0.55)' }}>{i+1}</div>
        </div>
      ))}
    </div>
  );
}

function Scoreboard({ sets = [[6,4],[3,6],[7,5]] }) {
  return (
    <div style={{ background: s3.ink, color: s3.cream, fontFamily: '"JetBrains Mono", monospace', padding: '10px 14px', display: 'flex', gap: 20, alignItems: 'center', fontSize: 13, letterSpacing: 1 }}>
      <div style={{ color: s3.flare, fontSize: 10 }}>LIVE ●</div>
      <div>
        <div style={{ fontSize: 11, marginBottom: 4 }}>AI &nbsp; {sets.map(s => s[0]).join(' ')}</div>
        <div style={{ fontSize: 11 }}>YOU {sets.map(s => s[1]).join(' ')}</div>
      </div>
      <div style={{ fontSize: 9, color: s3.inkSoft, marginLeft: 'auto' }}>3h 42m · point-by-point</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────
function StudioV3Concept() {
  return (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      <PersonalLayerCard />
      <ManifestoCard />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <PostMusic />
        <PostTennis />
        <PostPhoto />
      </div>
    </div>
  );
}

// ── Personal Layer card ─────────────────────────────────
function PersonalLayerCard() {
  return (
    <DCArtboard label="Personal Layer — hobbies as vocabulary" width={560} height={1400}>
      <div style={{ background: s3.cream, ...s3paper, width: '100%', height: '100%', padding: '44px 40px', fontFamily: 'Poppins, sans-serif', color: s3.ink, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: s3.inkSoft, borderBottom: `1px solid ${s3.ink}`, paddingBottom: 8, marginBottom: 20 }}>
          <span>STUDIO / V3 · YOU</span>
          <span>LAYER 01</span>
        </div>

        <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 70, lineHeight: 0.86, letterSpacing: -3 }}>
          You are<br/>the <span style={{ background: s3.flare, padding: '0 6px' }}>instrument.</span>
        </div>
        <div style={{ marginTop: 14, fontSize: 14, lineHeight: 1.55, color: s3.inkSoft, fontWeight: 300 }}>
          The fastest way to stop sounding like every other AI instructor is to sound like <em style={{ fontFamily: '"DM Serif Display", serif' }}>you</em>. Your three hobbies each give us a visual language and a metaphor. Rotate them — never mix two in one frame.
        </div>

        {/* Music */}
        <div style={{ marginTop: 30, padding: 16, background: '#fff', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>01 · Music</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.cobalt }}>→ RHYTHM / PRACTICE</div>
          </div>
          <MotifStaff width={260} />
          <div style={{ fontSize: 12, color: s3.inkSoft, marginTop: 8, fontWeight: 300, lineHeight: 1.5 }}>
            <b style={{ color: s3.ink, fontWeight: 600 }}>Vocabulary:</b> 5-line staff, chord diagrams, vinyl, cassette, BPM readouts, lyric fragments, tracklists.<br/>
            <b style={{ color: s3.ink, fontWeight: 600 }}>Metaphor:</b> <em style={{ fontFamily: '"DM Serif Display", serif' }}>AI is an instrument. You still have to practice.</em>
          </div>
        </div>

        {/* Tennis */}
        <div style={{ marginTop: 14, padding: 16, background: '#fff', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>02 · Tennis</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.cobalt }}>→ RALLY / PATIENCE</div>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <CourtMotif width={120}/>
            <div style={{ fontSize: 12, color: s3.inkSoft, fontWeight: 300, lineHeight: 1.5 }}>
              <b style={{ color: s3.ink, fontWeight: 600 }}>Vocabulary:</b> court lines, scoreboards, 40-love, clay terracotta, replay diagrams.<br/>
              <b style={{ color: s3.ink, fontWeight: 600 }}>Metaphor:</b> <em style={{ fontFamily: '"DM Serif Display", serif' }}>Learning AI is a long rally, not an ace.</em>
            </div>
          </div>
        </div>

        {/* Photography */}
        <div style={{ marginTop: 14, padding: 16, background: '#fff', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>03 · Photo / Video</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.cobalt }}>→ FRAME / INTENTION</div>
          </div>
          <div style={{ display: 'flex', gap: 14 }}>
            <ContactSheet width={130}/>
            <div style={{ fontSize: 12, color: s3.inkSoft, fontWeight: 300, lineHeight: 1.5, flex: 1 }}>
              <b style={{ color: s3.ink, fontWeight: 600 }}>Vocabulary:</b> contact sheets, 35mm film strips, f-stop readouts, focus marks, red wax-pencil.<br/>
              <b style={{ color: s3.ink, fontWeight: 600 }}>Metaphor:</b> <em style={{ fontFamily: '"DM Serif Display", serif' }}>Every prompt is a frame you chose. Someone chose it.</em>
            </div>
          </div>
        </div>

        {/* Voice rules */}
        <div style={{ marginTop: 22, padding: 14, background: s3.ink, color: s3.cream }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, marginBottom: 8, color: s3.flare }}>VOICE · HOW TO SOUND LIKE YOU</div>
          <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 12.5, lineHeight: 1.6, fontWeight: 300 }}>
            <li>Every post has <b style={{ fontWeight: 600 }}>one feeling</b> — not a take.</li>
            <li>Start in a real place (court, bedroom studio, darkroom).</li>
            <li>One metaphor per post. Don't mix music + tennis in the same frame.</li>
            <li>End on a question, not an answer.</li>
            <li>Permission to be quiet: a whole post can be one photo + one line.</li>
          </ul>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Manifesto card ──────────────────────────────────────
function ManifestoCard() {
  return (
    <DCArtboard label="Manifesto · emotional north star" width={520} height={1400}>
      <div style={{ background: s3.ink, width: '100%', height: '100%', padding: '44px 40px', fontFamily: 'Poppins, sans-serif', color: s3.cream, position: 'relative', overflow: 'hidden' }}>
        {/* halftone dots */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(circle at 1px 1px, rgba(246,237,224,0.08) 1px, transparent 1.2px)`, backgroundSize: '6px 6px', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 10, letterSpacing: 1.5, color: s3.flare, borderBottom: `1px solid ${s3.flare}`, paddingBottom: 8, marginBottom: 28 }}>
          <span>MANIFESTO · 001</span>
          <span>ALEX · 2026</span>
        </div>

        <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 36, lineHeight: 1.1, color: s3.cream, marginBottom: 10 }}>
          I teach AI the way I learned everything else —
        </div>

        <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 76, lineHeight: 0.88, letterSpacing: -3, marginTop: 4 }}>
          <span style={{ background: s3.flare, color: s3.ink, padding: '0 6px' }}>slowly,</span><br/>
          off-key,<br/>
          out of frame,<br/>
          losing the<br/>
          first set.
        </div>

        <div style={{ marginTop: 30, fontSize: 15, lineHeight: 1.6, color: 'rgba(246,237,224,0.82)', fontWeight: 300 }}>
          Nobody becomes fluent in a language by hearing it from a god. You become fluent by <b style={{ color: s3.cream, fontWeight: 600 }}>mis-playing it in public</b>, in front of people who are also mis-playing it, until one day the chord lands, or the ball clears the net, or the light is finally right.
        </div>

        <div style={{ marginTop: 20, fontSize: 15, lineHeight: 1.6, color: 'rgba(246,237,224,0.82)', fontWeight: 300 }}>
          That's the classroom I want to run.
        </div>

        {/* pull quote */}
        <div style={{ marginTop: 30, padding: 20, borderLeft: `3px solid ${s3.flare}` }}>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 22, lineHeight: 1.3, color: s3.cream }}>
            "The model already knows the answer. The teacher is the one who knows <u style={{ textDecorationColor: s3.flare }}>which question</u> is worth asking today."
          </div>
          <div style={{ fontFamily: '"Caveat", cursive', fontSize: 22, color: s3.flare, marginTop: 10 }}>— alex, between sets</div>
        </div>

        <div style={{ position: 'absolute', bottom: 30, left: 40, right: 40, display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: 'rgba(246,237,224,0.5)', borderTop: `1px solid rgba(246,237,224,0.2)`, paddingTop: 10 }}>
          <span>STUDIO/V3</span>
          <span>● music ● tennis ● photo</span>
          <span>LAYER 02</span>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Post 1: Music ───────────────────────────────────────
function PostMusic() {
  return (
    <DCArtboard label="LinkedIn · Music · 1080 × 1350" width={540} height={675}>
      <div style={{ background: s3.cream, ...s3paper, width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s3.ink }}>
        {/* tech-spec header */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 20px', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft, borderBottom: `1px solid ${s3.ink}` }}>
          <span>SIDE A · TRK 04</span>
          <span>◆ MUSIC</span>
          <span>03:42</span>
        </div>

        {/* staff across */}
        <div style={{ position: 'absolute', top: 46, left: 20, right: 20 }}>
          <MotifStaff width={500}/>
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', top: 86, left: 20, right: 20 }}>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 22, color: s3.inkSoft, marginBottom: 4 }}>My piano teacher told me —</div>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 64, lineHeight: 0.86, letterSpacing: -2.5 }}>
            you don't<br/>
            <span style={{ background: s3.flare, padding: '0 6px' }}>practice</span> to<br/>
            sound <span style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontWeight: 400 }}>good.</span>
          </div>
          <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 28, lineHeight: 0.95, letterSpacing: -1, marginTop: 10 }}>
            you practice so the <span style={{ color: s3.cobalt }}>song</span><br/>can sound like <span style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontWeight: 400 }}>you.</span>
          </div>
        </div>

        {/* vinyl / photo element */}
        <div style={{ position: 'absolute', bottom: 110, right: 20, width: 150, height: 150 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, #2a2520, #0d0a07)`, position: 'relative', boxShadow: '0 6px 18px rgba(0,0,0,0.3)' }}>
            {[...Array(6)].map((_,i) => <div key={i} style={{ position: 'absolute', inset: 8 + i*6, borderRadius: '50%', border: '0.5px solid rgba(255,255,255,0.08)' }} />)}
            <div style={{ position: 'absolute', inset: '38%', borderRadius: '50%', background: s3.flare, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 800, fontSize: 11, color: s3.ink, textAlign: 'center', lineHeight: 1 }}>SIDE<br/>A</div>
          </div>
        </div>

        {/* caveat margin note */}
        <div style={{ position: 'absolute', bottom: 170, right: 170, fontFamily: '"Caveat", cursive', fontSize: 22, color: s3.heat, transform: 'rotate(-4deg)' }}>
          same with AI →
        </div>

        {/* body */}
        <div style={{ position: 'absolute', bottom: 50, left: 20, width: 300, fontSize: 13, lineHeight: 1.55, color: s3.inkSoft, fontWeight: 300 }}>
          The model is a piano. It can play anything. The <b style={{ color: s3.ink, fontWeight: 600 }}>song</b> is still yours to write.
        </div>

        {/* footer */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 20px', borderTop: `1px solid ${s3.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: s3.creamDeep, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft }}>
          <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, letterSpacing: 0, color: s3.ink }}>Alex Rowe</span>
          <span>STUDIO · FIELD NOTES FROM PRACTICE ROOMS</span>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Post 2: Tennis ──────────────────────────────────────
function PostTennis() {
  return (
    <DCArtboard label="LinkedIn · Tennis · 1080 × 1350" width={540} height={675}>
      <div style={{ background: s3.cream, ...s3paper, width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s3.ink }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 20px', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft, borderBottom: `1px solid ${s3.ink}` }}>
          <span>SET 3 · GAME 11</span>
          <span>◆ TENNIS</span>
          <span>3h 42m</span>
        </div>

        {/* scoreboard */}
        <div style={{ position: 'absolute', top: 42, left: 20, right: 20 }}>
          <Scoreboard/>
        </div>

        {/* court image full */}
        <div style={{ position: 'absolute', top: 108, left: 20, right: 20, height: 230 }}>
          <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 500 230" preserveAspectRatio="none" style={{ display: 'block' }}>
              <rect x="0" y="0" width="500" height="230" fill={s3.courtClay}/>
              <rect x="30" y="20" width="440" height="190" fill="none" stroke="#fff" strokeWidth="2"/>
              <line x1="250" y1="20" x2="250" y2="210" stroke="#fff" strokeWidth="1.5"/>
              <line x1="30" y1="115" x2="470" y2="115" stroke={s3.ink} strokeWidth="1" strokeDasharray="4 4"/>
              <rect x="120" y="75" width="260" height="80" fill="none" stroke="#fff" strokeWidth="1.5"/>
              {/* rally dots */}
              {[[120,60],[300,160],[150,90],[380,130],[200,80],[340,170],[180,170],[360,90]].map(([x,y],i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="4" fill="#fafa6a" stroke={s3.ink} strokeWidth="0.5"/>
                  <text x={x+6} y={y+3} fontFamily="JetBrains Mono, monospace" fontSize="8" fill={s3.ink}>{i+1}</text>
                </g>
              ))}
            </svg>
            {/* halftone over */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 1.2px)`, backgroundSize: '5px 5px', pointerEvents: 'none' }} />
          </div>
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', top: 348, left: 20, right: 20 }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 56, lineHeight: 0.86, letterSpacing: -2 }}>
            I lost the<br/>
            <span style={{ background: s3.flare, padding: '0 6px' }}>first set.</span>
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 32, lineHeight: 1, color: s3.ink, marginTop: 8 }}>
            then I learned my opponent.
          </div>
        </div>

        <div style={{ position: 'absolute', top: 498, right: 30, fontFamily: '"Caveat", cursive', fontSize: 22, color: s3.heat, transform: 'rotate(-3deg)' }}>
          AI is the same game ↑
        </div>

        <div style={{ position: 'absolute', bottom: 52, left: 20, right: 20, fontSize: 13, lineHeight: 1.55, color: s3.inkSoft, fontWeight: 300 }}>
          Point 1 with a new tool: <b style={{ color: s3.ink, fontWeight: 600 }}>you will lose.</b> Point 30: you're rallying. Patience is a <span style={{ color: s3.cobalt, fontWeight: 600 }}>skill</span>, not a personality trait.
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 20px', borderTop: `1px solid ${s3.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: s3.creamDeep, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft }}>
          <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, letterSpacing: 0, color: s3.ink }}>Alex Rowe</span>
          <span>STUDIO · LOVE–LOVE, START AGAIN</span>
        </div>
      </div>
    </DCArtboard>
  );
}

// ── Post 3: Photography ─────────────────────────────────
function PostPhoto() {
  return (
    <DCArtboard label="LinkedIn · Photography · 1080 × 1350" width={540} height={675}>
      <div style={{ background: s3.cream, ...s3paper, width: '100%', height: '100%', position: 'relative', overflow: 'hidden', fontFamily: 'Poppins, sans-serif', color: s3.ink }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 20px', display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft, borderBottom: `1px solid ${s3.ink}` }}>
          <span>ROLL 14 · FRAME 05</span>
          <span>◆ KODAK PORTRA 400 · f/2.8</span>
          <span>04.20.26</span>
        </div>

        {/* contact sheet hero */}
        <div style={{ position: 'absolute', top: 44, left: 20, right: 20, background: s3.ink, padding: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 3 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{
                aspectRatio: '3/4',
                background: `linear-gradient(${120 + i*18}deg, #7a6a52, #2a2218)`,
                backgroundImage: `linear-gradient(${120 + i*18}deg, rgba(0,0,0,0.4), rgba(0,0,0,0.1)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 4px)`,
                outline: i === 4 ? `2px solid ${s3.flare}` : 'none',
                position: 'relative',
              }}>
                {i === 4 && (
                  <>
                    <div style={{ position: 'absolute', top: 2, right: 3, fontFamily: '"Caveat", cursive', fontSize: 14, color: s3.flare, lineHeight: 1 }}>✓</div>
                  </>
                )}
                <div style={{ position: 'absolute', bottom: 1, left: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 6, color: 'rgba(255,255,255,0.5)' }}>{(i+1).toString().padStart(2,'0')}</div>
              </div>
            ))}
          </div>
        </div>

        {/* red wax note */}
        <div style={{ position: 'absolute', top: 150, right: 40, fontFamily: '"Caveat", cursive', fontSize: 28, color: s3.flare, transform: 'rotate(-6deg)', fontWeight: 700 }}>
          ← this one.
        </div>

        {/* headline */}
        <div style={{ position: 'absolute', top: 270, left: 20, right: 20 }}>
          <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 56, lineHeight: 0.86, letterSpacing: -2 }}>
            36 frames.<br/>
            <span style={{ background: s3.flare, padding: '0 6px' }}>one</span> photograph.
          </div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontStyle: 'italic', fontSize: 26, lineHeight: 1.1, color: s3.ink, marginTop: 10 }}>
            the other 35 were still worth it.
          </div>
        </div>

        {/* body */}
        <div style={{ position: 'absolute', bottom: 120, left: 20, right: 20, fontSize: 14, lineHeight: 1.55, color: s3.inkSoft, fontWeight: 300 }}>
          Every prompt you write is a <b style={{ color: s3.ink, fontWeight: 600 }}>frame</b> you chose. A composition. A decision about what stays in, what crops out, what gets lit. <em style={{ fontFamily: '"DM Serif Display", serif' }}>AI doesn't see. You do.</em>
        </div>

        {/* exposure strip */}
        <div style={{ position: 'absolute', bottom: 52, left: 20, right: 20, display: 'flex', gap: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1, color: s3.inkSoft }}>
          <span style={{ color: s3.cobalt }}>◆ f/2.8</span>
          <span>· 1/125</span>
          <span>· ISO 400</span>
          <span style={{ marginLeft: 'auto' }}>HALF A ROLL LEFT</span>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 20px', borderTop: `1px solid ${s3.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: s3.creamDeep, fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: 1.5, color: s3.inkSoft }}>
          <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, letterSpacing: 0, color: s3.ink }}>Alex Rowe</span>
          <span>STUDIO · DEVELOPED BY HAND</span>
        </div>
      </div>
    </DCArtboard>
  );
}

Object.assign(window, { StudioV3Concept });
