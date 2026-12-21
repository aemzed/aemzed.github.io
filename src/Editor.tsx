import { useEffect, useRef, useState } from 'react';
import * as m from 'motion/react-m';
import { reveal } from './reveal';
import { INTRO, SAMPLES, answer, paint, type Row } from './terminal';

export type Theme = 'light' | 'dark';
type Props = { lang: string; pick: (lang: string) => void; setTheme: (t: Theme) => void };

const ICON: Record<string, string> = {
  csharp: '#B7A0F0', typescript: '#8CC8EC', javascript: '#F2D38B', php: '#B5BCF2', dart: '#7FD6D0', java: '#F5B98F', sql: '#A9D8A0',
};
const FileName = ({ id, file }: { id: string; file: string }) => (
  <><i style={{ color: ICON[id] }} aria-hidden="true">{file.split('.').pop()}</i>{file}</>
);

export function Editor({ lang, pick, setTheme }: Props) {
  const now = SAMPLES.find((s) => s.id === lang)!;
  const [tabs, setTabs] = useState([lang]);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [shown, setShown] = useState(Infinity);
  const [caret, setCaret] = useState(0);
  const [log, setLog] = useState<Row[]>(INTRO);
  const [input, setInput] = useState('');
  const screen = useRef<HTMLDivElement>(null);
  const first = useRef(lang);

  const isEdited = (id: string) => edits[id] !== undefined && edits[id] !== SAMPLES.find((s) => s.id === id)!.code;
  const text = (edits[lang] ?? now.code).slice(0, shown);
  const before = text.slice(0, caret).split('\n');

  // Open a tab and type the sample out when the file changes, but not on page load.
  useEffect(() => {
    setCaret(0);
    setTabs((t) => (t.includes(lang) ? t : [...t, lang]));
    if (first.current === lang) return;
    first.current = '';
    if (isEdited(lang) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const size = now.code.length;
    let n = 0;
    setShown(0);
    const timer = setInterval(() => {
      n += Math.ceil(size / 45);
      if (n >= size) { clearInterval(timer); n = Infinity; }
      setShown(n);
    }, 24);
    return () => { clearInterval(timer); setShown(Infinity); };
  }, [lang]);

  useEffect(() => {
    // Keep the latest command at the top so long answers read from their start.
    const el = screen.current;
    const row = [...(el?.querySelectorAll('.cmd') ?? [])].pop();
    if (el && row) el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - 12;
  }, [log]);

  const close = (id: string) => {
    const rest = tabs.filter((t) => t !== id);
    setTabs(rest);
    if (id === lang) pick(rest[rest.length - 1]);
  };

  const print = (cmd: string, lines: string[]) =>
    setLog((l) => [...l, ['c', cmd] as Row, ...lines.map((t): Row => ['o', t])].slice(-120));

  const enter = (raw: string) => {
    const cmd = raw.trim();
    const low = cmd.toLowerCase();
    if (!cmd) return;
    setInput('');
    if (low === 'clear') return setLog(INTRO);
    if (low === 'reset') {
      setEdits(({ [lang]: _, ...rest }) => rest);
      return print(cmd, [`${now.file} restored`]);
    }
    const theme = low.match(/^theme\s+(dark|light)$/);
    if (theme) {
      setTheme(theme[1] as Theme);
      return print(cmd, [`Switched to ${theme[1]} mode`]);
    }
    const run = low.match(/^run(?:\s+(.*))?$/);
    if (!run) return print(cmd, answer(cmd));
    const s = SAMPLES.find((x) => x.id === (run[1] || lang) || x.name.toLowerCase() === run[1]);
    if (!s) return print(cmd, [`No sample for "${run[1]}". Try: run sql`]);
    pick(s.id);
    // ponytail: outputs are canned, so an edited file can't be run; needs a real sandbox per language
    print(`run ${s.name.toLowerCase()}`, isEdited(s.id)
      ? [`${s.file} was edited. Only the original has an output here.`, 'Type reset to restore it.']
      : s.out);
  };

  return (
    <section id="code" className="dark">
      <div className="wrap stack-32">
        <div className="code-head">
          <h2>Pick a language, run the code</h2>
          <p>Short samples written for this page, based on the projects and work in my CV. Edit them freely. The output is prepared in advance for the original code.</p>
        </div>
        <m.div className="ide" {...reveal()}>
          <div className="files" role="group" aria-label="Files">
            <p>Explorer</p>
            {SAMPLES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === lang} aria-label={`${s.file}, ${s.name}`} onClick={() => pick(s.id)}>
                <FileName {...s} />
              </button>
            ))}
          </div>
          <div className="work">
            <div className="tabbar">
              <div className="tabs">
                {tabs.map((id) => SAMPLES.find((s) => s.id === id)!).map((s) => (
                  <div key={s.id} className={s.id === lang ? 'tab on' : 'tab'}>
                    <button type="button" aria-current={s.id === lang} onClick={() => pick(s.id)}>
                      <FileName {...s} />{isEdited(s.id) && <b role="img" aria-label="edited">●</b>}
                    </button>
                    {tabs.length > 1 && <button type="button" className="close" aria-label={`Close ${s.file}`} onClick={() => close(s.id)}>×</button>}
                  </div>
                ))}
              </div>
              <button type="button" className="run" onClick={() => enter('run')}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>Run
              </button>
            </div>
            <div className="source">
              <div className="gutter" aria-hidden="true">
                {text.split('\n').map((_, i) => <div key={i} className={i === before.length - 1 ? 'here' : undefined}>{i + 1}</div>)}
              </div>
              {/* a transparent textarea over the painted code: native editing, undo and selection */}
              <div className="layers">
                <div className="painted" aria-hidden="true">
                  {text.split('\n').map((line, i) => (
                    <div key={i}>{paint(line).map((tok, j) => <span key={j} style={{ color: tok.c }}>{tok.t}</span>)}</div>
                  ))}
                </div>
                <textarea key={lang} aria-label={`${now.file} code`} value={text} readOnly={shown !== Infinity} wrap="off"
                  spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off"
                  onChange={(e) => { setEdits({ ...edits, [lang]: e.target.value }); setCaret(e.target.selectionStart); }}
                  onSelect={(e) => setCaret(e.currentTarget.selectionStart)} />
              </div>
            </div>
            <div className="terminal">
              <p>Terminal</p>
              <div className="screen" ref={screen} role="log" tabIndex={0} aria-label="Terminal output">
                {log.map(([kind, t], i) => <div key={i} className={kind === 'c' ? 'cmd' : undefined}>{kind === 'c' ? `$ ${t}` : t}</div>)}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); enter(input); }}>
                <span aria-hidden="true">$</span>
                <input aria-label="Command" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type help, then Enter"
                  enterKeyHint="go" autoComplete="off" autoCapitalize="off" spellCheck={false} />
              </form>
              <div className="quick">
                {['help', 'experience', 'projects', 'skills', 'check CSQU3054383', 'clear'].map((q) => <button key={q} type="button" onClick={() => enter(q)}>{q}</button>)}
              </div>
            </div>
          </div>
          <div className="status">
            <span>Ln {before.length}, Col {before[before.length - 1].length + 1}</span>
            <span>UTF-8</span>
            <span>{now.name}</span>
          </div>
        </m.div>
      </div>
    </section>
  );
}
