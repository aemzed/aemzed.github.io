import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BOXES, CERTS, EDUCATION, JOBS, PROJECTS, SKILLS } from './data';
import { INTRO, SAMPLES, answer, paint, type Row } from './terminal';

const EMAIL = 'adityazunaidi115@gmail.com';
const NAV = [['work', 'Projects'], ['code', 'Code'], ['experience', 'Experience'], ['skills', 'Skills'], ['certifications', 'Certifications'], ['contact', 'Contact']];
const APBS_SYSTEMS = ['TPS', 'PTOS-M', 'PTOS-PK', 'PKK', 'TTL'];

type Pick = (lang: string) => void;
type Theme = 'light' | 'dark';

function Box({ x, y, fill, name, ribs, lang, pick }: (typeof BOXES)[number] & { pick: Pick }) {
  const ink = fill === 'var(--box-white)' || fill === '#9DB2BC' ? '#10222E' : '#FFFFFF';
  const body = (
    <>
      <rect x={x} y={y} width="180" height="58" style={{ fill }} />
      <path d={Array.from({ length: ribs }, (_, i) => `M${x + 170 - i * 9} ${y + 8}v42`).join('')} stroke={ink} strokeOpacity="0.28" strokeWidth="2.5" />
      <path d={`M${x} ${y + 1.5}h180M${x} ${y + 56.5}h180`} stroke="#10222E" strokeOpacity="0.35" strokeWidth="3" />
      <text x={x + 13} y={y + 37} fill={ink}>{name}</text>
    </>
  );
  if (!lang) return body;
  return <a href="#code" className="box" aria-label={`${name}: open the code sample`} onClick={() => pick(lang)}>{body}</a>;
}

function Yard({ pick }: { pick: Pick }) {
  return (
    <svg className="yard" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" role="group"
      aria-label="Container yard where each container carries a technology Aditya works with. Language containers open a code sample.">
      {BOXES.map((b) => <Box key={`${b.x},${b.y}`} {...b} pick={pick} />)}
      <g className="hoist">
        <rect x="634" y="48" width="80" height="16" style={{ fill: 'var(--rig)' }} />
        <path d="M648 64V132M700 64V132" style={{ stroke: 'var(--rig)' }} strokeWidth="3" />
        <rect x="594" y="130" width="160" height="10" style={{ fill: 'var(--rig)' }} />
        <Box x={584} y={140} fill="#B93C0A" name="Flutter" ribs={7} lang="dart" pick={pick} />
      </g>
      <g fill="#B93C0A">
        <rect x="552" y="30" width="20" height="342" /><rect x="776" y="30" width="20" height="342" />
        <rect x="528" y="24" width="292" height="24" />
        <rect x="544" y="372" width="36" height="12" /><rect x="768" y="372" width="36" height="12" />
      </g>
      <rect y="384" width="1440" height="16" style={{ fill: 'var(--quay)' }} />
    </svg>
  );
}

function Code({ lang, pick, setTheme }: { lang: string; pick: Pick; setTheme: (t: Theme) => void }) {
  const now = SAMPLES.find((s) => s.id === lang)!;
  const [shown, setShown] = useState(Infinity);
  const [log, setLog] = useState<Row[]>(INTRO);
  const [input, setInput] = useState('');
  const screen = useRef<HTMLDivElement>(null);
  const first = useRef(lang);

  // Type the sample out when the language changes, but not on page load.
  useEffect(() => {
    if (first.current === lang) return;
    first.current = '';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const size = now.code.length;
    let n = 0;
    setShown(0);
    const timer = setInterval(() => {
      n += Math.ceil(size / 45);
      if (n >= size) { clearInterval(timer); n = Infinity; }
      setShown(n);
    }, 24);
    return () => { clearInterval(timer); setShown(Infinity); };
  }, [lang, now]);

  useEffect(() => {
    // Keep the latest command at the top so long answers read from their start.
    const el = screen.current;
    const row = [...(el?.querySelectorAll('.cmd') ?? [])].pop();
    if (el && row) el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - 12;
  }, [log]);

  const print = (cmd: string, lines: string[]) =>
    setLog((l) => [...l, ['c', cmd] as Row, ...lines.map((t): Row => ['o', t])].slice(-120));

  const enter = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setInput('');
    if (cmd.toLowerCase() === 'clear') return setLog(INTRO);
    const theme = cmd.toLowerCase().match(/^theme\s+(dark|light)$/);
    if (theme) {
      setTheme(theme[1] as Theme);
      return print(cmd, [`Switched to ${theme[1]} mode`]);
    }
    const run = cmd.toLowerCase().match(/^run(?:\s+(.*))?$/);
    if (!run) return print(cmd, answer(cmd));
    const s = SAMPLES.find((x) => x.id === (run[1] || lang) || x.name.toLowerCase() === run[1]);
    if (!s) return print(cmd, [`No sample for "${run[1]}". Try: run sql`]);
    pick(s.id);
    print(`run ${s.name.toLowerCase()}`, s.out);
  };

  return (
    <section id="code" className="dark">
      <div className="wrap stack-32">
        <div className="code-head">
          <h2>Pick a language, run the code</h2>
          <p>Short samples written for this page, based on the kind of problems I work on. Their output is prepared in advance.</p>
        </div>
        <div role="group" aria-label="Languages" className="tabs">
          {SAMPLES.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === lang} onClick={() => pick(s.id)}>{s.name}</button>
          ))}
        </div>
        <div className="panes">
          <div className="editor">
            <div className="editor-bar">
              <p>{now.file}</p>
              <button type="button" onClick={() => enter('run')}>Run</button>
            </div>
            <div className="source" role="region" tabIndex={0} aria-label={`${now.name} sample`}>
              {now.code.slice(0, shown).split('\n').map((line, i) => (
                <div key={i}>{paint(line).map((tok, j) => <span key={j} style={{ color: tok.c }}>{tok.t}</span>)}</div>
              ))}
            </div>
          </div>
          <div className="terminal">
            <div className="screen" ref={screen} role="log" tabIndex={0} aria-label="Terminal output">
              {log.map(([kind, text], i) => <div key={i} className={kind === 'c' ? 'cmd' : undefined}>{kind === 'c' ? `> ${text}` : text}</div>)}
            </div>
            <div className="quick">
              {['help', 'projects', 'check CSQU3054383', 'clear'].map((q) => <button key={q} type="button" onClick={() => enter(q)}>{q}</button>)}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); enter(input); }}>
              <input aria-label="Command" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type help"
                autoComplete="off" autoCapitalize="off" spellCheck={false} />
              <button type="submit">Enter</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id}><div className="wrap stack"><h2>{title}</h2>{children}</div></section>;
}

export default function App() {
  const [lang, setLang] = useState('csharp');
  // index.html picks the initial theme before first paint
  const [theme, show] = useState(document.documentElement.dataset.theme as Theme);
  const setTheme = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('portfolio-theme', t); } catch { /* private mode */ }
    show(t);
  };
  const other = theme === 'dark' ? 'light' : 'dark';
  return (
    <>
      <header className="top">
        <div className="wrap">
          <p>Aditya Zunaidi</p>
          <nav aria-label="Main">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <button type="button" aria-label={`Switch to ${other} mode`} onClick={() => setTheme(other)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === 'dark'
                ? <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5v2.5M2 12h2.5M19.5 12h2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>
                : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />}
            </svg>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>Aditya Maulana Zunaidi</h1>
            <div className="hero-side">
              <p className="lead">Software engineer in Surabaya. I build web and mobile systems for ports, manufacturers and startups, and connect legacy systems to modern ones.</p>
              <div className="actions">
                <a className="btn solid" href={`mailto:${EMAIL}`}>Email me</a>
                <a className="btn" href="/Aditya_Maulana_Zunaidi_Resume.pdf" download>Download CV</a>
                <a className="btn" href="#work">See my work</a>
              </div>
              <p className="muted">Pick a language container below to open its code.</p>
            </div>
          </div>
          <Yard pick={setLang} />
        </section>

        <section>
          <div className="wrap intro">
            <p className="statement">My favorite language is TypeScript. My deepest experience is in .NET.</p>
            <div>
              <p>I started working in 2021 with HR and attendance automation, moved on to startup POS and CRM products, and now build port infrastructure.</p>
              <p>Most of that work has been in places where a bug has a real cost: port operations, fuel logistics, enterprise HR. Production stability and clean documentation are part of the job.</p>
            </div>
          </div>
        </section>

        <Code lang={lang} pick={setLang} setTheme={setTheme} />

        <Section id="work" title="Projects">
          <div className="orgs">
            {PROJECTS.map((g, i) => (
              <div className="org" key={g.org}>
                <div className="org-head"><h3>{g.org}</h3><p className="muted">{g.when}</p></div>
                {i === 0 && (
                  <article className="featured">
                    <div>
                      <h4>APBS Reborn</h4>
                      <p>Vessel permit requests for the port, rebuilt from the legacy APBS application and connected to five other port systems.</p>
                      <p className="tech">ASP.NET Core 8</p>
                    </div>
                    <div>
                      <p>Connected systems</p>
                      <ul>{APBS_SYSTEMS.map((s) => <li key={s}>{s}</li>)}</ul>
                    </div>
                  </article>
                )}
                <div className="grid">
                  {g.items.map((p) => (
                    <article key={p.name}><h4>{p.name}</h4><p>{p.what}</p><p className="tech">{p.stack}</p></article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div>
            {JOBS.map((j) => (
              <article className="job" key={j.org}>
                <div><h3>{j.role}</h3><p className="strong">{j.org}</p><p className="muted">{j.when}</p></div>
                <div><p>{j.what}</p><ul>{j.points.map((t) => <li key={t}>{t}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl>{SKILLS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </Section>

        <Section id="education" title="Education">
          <div className="schools">
            {EDUCATION.map((e) => <article key={e.title}><h3>{e.title}</h3><p className="strong">{e.school}</p><p>{e.project}</p></article>)}
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          {CERTS.map((g) => (
            <div className="certs" key={g.group}>
              <h3>{g.group}</h3>
              <ul>{g.items.map((c) => <li key={c.url}><a href={c.url}><span>{c.name}</span><span>{c.when}</span></a></li>)}</ul>
            </div>
          ))}
        </Section>
      </main>
      <footer id="contact" className="dark">
        <div className="wrap stack-32">
          <h2>Have a system to build or connect?</h2>
          <div className="actions">
            <a className="btn solid" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="btn" href="tel:+6285931504125">+62 859 3150 4125</a>
          </div>
          <p>Surabaya, Indonesia</p>
        </div>
      </footer>
    </>
  );
}
