'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from '../Icon';
import { Logo } from '../Logo';

// The home hero explainer. The Revnator platform card sits in the centre with
// its four layers (intelligence, capabilities, the shared data model and
// workflow engine, integrations). The four team panels come into focus around
// it one chapter at a time, and the platform lights up as each team's work
// lands in it. Once something lights it stays lit, so the platform fills up.
//
// One timer value `t` (ms) drives everything. Each element's state is a
// threshold on `t` (see `at`), written to data attributes; CSS does the
// motion. Because the thresholds are on `t`, pausing freezes the story.
//
// Plays once and stops. Server render, no-JS and reduced motion show the
// finished state. Northwind Logistics and its figures are an example.
//
// To change the content, edit CHAPTERS, INTEGRATIONS and CAPABILITIES below.
// To change the pacing, edit STEP (ms per chapter) and the thresholds in T.

type Team = 'marketing' | 'sales' | 'operations' | 'leadership';

type Chapter = { name: string; caption: string };

const CHAPTERS: Chapter[] = [
  { name: 'Marketing', caption: 'Marketing brings in the lead. It lands in the data layer as one shared record, already scored.' },
  { name: 'Sales', caption: 'Sales works the same record. Orchestration runs the email and WhatsApp steps and books the meeting.' },
  { name: 'Operations', caption: 'Operations prices it by rule. The workflow engine applies the discount and records the approval.' },
  { name: 'Leadership', caption: 'Analytics reads the platform live, so the forecast moves the moment the deal does.' },
  { name: 'Intelligence', caption: 'Intelligence reads every layer and names the next step. Approved actions run on their own, and people review them.' },
];

const DONE_CAPTION = 'One platform under every revenue team: shared data, the work itself, and intelligence across all of it.';

type Panel = {
  team: Team;
  ch: number;
  name: string;
  icon: IconName;
  sub: string;
  row?: [string, string];
  live?: { name: string; tag: string; success?: boolean };
};

const PANELS: Panel[] = [
  {
    team: 'marketing', ch: 0, name: 'Marketing', icon: 'megaphone', sub: 'Campaigns',
    row: ['Logistics webinar', '214 form fills'],
    live: { name: 'Priya Raman, Northwind', tag: 'New lead' },
  },
  {
    team: 'sales', ch: 1, name: 'Sales', icon: 'pipeline', sub: 'Pipeline',
    row: ['Proposal stage', '12 deals'],
    live: { name: 'Northwind renewal', tag: '$48,000' },
  },
  {
    team: 'operations', ch: 2, name: 'Operations', icon: 'price-quote', sub: 'Price rules',
    row: ['Volume, 50+ seats', '12% off'],
    live: { name: 'Northwind quote', tag: 'Approved', success: true },
  },
  { team: 'leadership', ch: 3, name: 'Leadership', icon: 'forecast', sub: 'Q3 forecast' },
];

// Integrations light when the chapter's data reaches the platform.
const INTEGRATIONS: { name: string; icon: IconName; ch: number }[] = [
  { name: 'Forms', icon: 'forms', ch: 0 },
  { name: 'Social', icon: 'social', ch: 0 },
  { name: 'Email', icon: 'mail', ch: 1 },
  { name: 'WhatsApp', icon: 'messages', ch: 1 },
  { name: 'Calendar', icon: 'calendar', ch: 1 },
  { name: 'Your systems', icon: 'plug', ch: 2 },
];

const CAPABILITIES: { name: string; icon: IconName; event: string; ch: number }[] = [
  { name: 'Data', icon: 'database', event: 'Lead scored 82', ch: 0 },
  { name: 'Orchestration', icon: 'workflow', event: 'Meeting booked', ch: 1 },
  { name: 'Operations', icon: 'automation', event: 'Quote approved', ch: 2 },
  { name: 'Analytics', icon: 'chart-line', event: 'Forecast +$48k', ch: 3 },
];

const STEP = 3200; // ms per chapter; 5 chapters = 16s
const TICK = 100;
const END = CHAPTERS.length * STEP;
const INTEL = CHAPTERS.length - 1; // the intelligence chapter has no team panel

// Thresholds, in ms from the start of a chapter.
const T = {
  integration: 500, // the dot is nearly at the platform
  lit: 700, // the capability tile lights
  event: 900, // its event text fades in
  forecast: 1200, // leadership: the dot has carried the update out
  informs: 600,
  acts: 1400,
};

const on = (v: boolean) => (v ? '' : undefined);

export function PlatformStory() {
  // Server render and no-JS: the finished state.
  const [t, setT] = useState(END);
  const [playing, setPlaying] = useState(false);
  // Bumped on every jump so one-shot keyframes (dot, sweep) restart.
  const [run, setRun] = useState(0);
  const reduced = useRef(false);
  // The clock only runs while the figure is on screen and the tab is visible.
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // Before first paint, rewind so the finished state never flashes.
  useLayoutEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced.current) return;
    setT(0);
    // On first load, wait for the intro loader (html[data-intro], about
    // 1.5s). After a client-side navigation, start after 300ms.
    const d = document.documentElement;
    const stamp = Number(d.getAttribute('data-intro'));
    if (stamp && Date.now() - stamp > 4000) d.removeAttribute('data-intro');
    const wait = d.hasAttribute('data-intro') ? Math.max(300, 1500 - (Date.now() - stamp)) : 300;
    const id = window.setTimeout(() => setPlaying(true), wait);
    return () => window.clearTimeout(id);
  }, []);

  // Turning on reduced motion mid-story jumps to the finished state.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      reduced.current = mq.matches;
      if (mq.matches) {
        setPlaying(false);
        setT(END);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let onScreen = true;
    const update = () => setInView(onScreen && document.visibilityState === 'visible');
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // `t` follows the clock in 100ms steps, measured from when play started, so
  // late or throttled ticks never stretch the story.
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);
  useEffect(() => {
    if (!playing || !inView) return;
    const from = tRef.current;
    const start = performance.now();
    const id = window.setInterval(() => {
      const n = from + Math.floor((performance.now() - start) / TICK) * TICK;
      if (n >= END) {
        setT(END);
        setPlaying(false);
      } else {
        setT(n);
      }
    }, TICK);
    return () => window.clearInterval(id);
  }, [playing, run, inView]);

  const done = t >= END;
  const step = done ? INTEL : Math.floor(t / STEP);
  // Has chapter `ch` reached `ms`? Later chapters imply earlier ones.
  const at = (ch: number, ms = 0) => done || t >= ch * STEP + ms;
  const active = (ch: number) => !done && step === ch;
  const paused = !playing && !done;

  const jump = (i: number) => {
    setT(reduced.current ? (i + 1) * STEP - TICK : i * STEP);
    setRun((r) => r + 1);
    setPlaying(!reduced.current);
  };
  const toggle = () => {
    if (done) jump(0);
    else setPlaying((p) => !p);
  };
  const control: [IconName, string] = done ? ['rotate-ccw', 'Replay'] : playing ? ['pause', 'Pause'] : ['play', 'Play'];

  return (
    <figure
      ref={root}
      className="ws-pstory"
      data-step={done ? 'done' : step}
      data-done={on(done)}
      data-paused={on(paused)}
    >
      <div className="ws-pstory__stage" aria-hidden="true">
        {PANELS.map((p) => (
          <div
            key={p.team}
            className={`ws-pstory__panel ws-pstory__panel--${p.team}`}
            data-on={on(at(p.ch))}
            data-active={on(active(p.ch))}
          >
            <div className="ws-pstory__body">
              <div className="ws-pstory__head">
                <span className="ws-pstory__icon">
                  <Icon name={p.icon} size={16} />
                </span>
                <span className="ws-pstory__name">{p.name}</span>
                <span className="ws-pstory__sub">{p.sub}</span>
              </div>

              {p.team === 'leadership' ? (
                <>
                  <p className="ws-pstory__number" data-on={on(at(p.ch, T.forecast))}>
                    {at(p.ch, T.forecast) ? '$1.42M' : '$1.37M'}
                  </p>
                  <span className="ws-pstory__bars" data-on={on(at(p.ch, T.forecast))}>
                    <i /><i /><i /><i /><i />
                  </span>
                  <p className="ws-pstory__row">
                    <span>Target</span>
                    <span>$1.50M</span>
                  </p>
                </>
              ) : (
                <>
                  {p.row && (
                    <p className="ws-pstory__row">
                      <span>{p.row[0]}</span>
                      <span>{p.row[1]}</span>
                    </p>
                  )}
                  {p.live && (
                    <p className="ws-pstory__live">
                      <span className="ws-pstory__live-name">{p.live.name}</span>
                      <span className="ws-pstory__tag" data-success={on(Boolean(p.live.success))}>
                        {p.live.tag}
                      </span>
                    </p>
                  )}
                </>
              )}
            </div>
            <span className="ws-pstory__wire">
              {active(p.ch) && <i key={run} className="ws-pstory__dot" />}
            </span>
          </div>
        ))}

        {/* The platform: one card, four layers. */}
        <div className="ws-pstory__platform">
          <div className="ws-pstory__platform-head">
            <Logo kind="symbol" height={20} label={null} />
            <span className="ws-pstory__platform-name">Revnator platform</span>
            <span className="ws-pstory__platform-sub">One revenue platform, four layers</span>
          </div>

          <div
            className="ws-pstory__layer ws-pstory__layer--intel"
            data-on={on(at(INTEL))}
            data-active={on(active(INTEL))}
          >
            <p className="ws-pstory__layer-name">Intelligence</p>
            <div className="ws-pstory__intel">
              <div className="ws-pstory__cell">
                <span className="ws-pstory__mark ws-pstory__mark--ai">
                  <Icon name="ai" size={16} />
                </span>
                <span className="ws-pstory__cell-name">Informs</span>
                <span className="ws-pstory__cell-text" data-on={on(at(INTEL, T.informs))}>
                  Call Priya before Thursday. Procurement opened the proposal twice.
                </span>
              </div>
              <div className="ws-pstory__cell">
                <span className="ws-pstory__mark">
                  <Icon name="automation" size={16} />
                </span>
                <span className="ws-pstory__cell-name">Acts</span>
                <span className="ws-pstory__cell-text" data-on={on(at(INTEL, T.acts))}>
                  Meeting brief sent to the account team, by rule.
                </span>
              </div>
            </div>
            {active(INTEL) ? (
              <span key={run} className="ws-pstory__sweep" data-run="" />
            ) : (
              <span className="ws-pstory__sweep" />
            )}
          </div>

          <div className="ws-pstory__layer">
            <p className="ws-pstory__layer-name">Capabilities</p>
            <ul className="ws-pstory__caps">
              {CAPABILITIES.map((c) => (
                <li key={c.name} className="ws-pstory__cap" data-on={on(at(c.ch, T.lit))}>
                  <span className="ws-pstory__cap-name">
                    <Icon name={c.icon} size={16} />
                    {c.name}
                  </span>
                  <span className="ws-pstory__cap-event" data-on={on(at(c.ch, T.event))}>
                    {c.event}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ws-pstory__layer">
            <p className="ws-pstory__layer-name">Shared data model and workflow engine</p>
            <p className="ws-pstory__record">
              <Icon name="database" size={16} />
              <span className="ws-pstory__record-name">Northwind Logistics</span>
              <span className="ws-pstory__record-note">· one record</span>
            </p>
            <ul className="ws-pstory__chips">
              {PANELS.map((p) => (
                <li key={p.team} className="ws-pstory__chip" data-on={on(at(p.ch + 1))}>
                  <Icon name="check" size={16} />
                  {p.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="ws-pstory__layer">
            <p className="ws-pstory__layer-name">Integrations</p>
            <ul className="ws-pstory__ints">
              {INTEGRATIONS.map((x) => (
                <li key={x.name} className="ws-pstory__int" data-on={on(at(x.ch, T.integration))}>
                  <Icon name={x.icon} size={16} />
                  {x.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="ws-pstory__controls">
        <button type="button" className="ws-pstory__play" onClick={toggle}>
          <Icon name={control[0]} size={16} />
          {control[1]}
        </button>
        <ol className="ws-pstory__tabs" aria-label="Explainer chapters">
          {CHAPTERS.map((c, i) => {
            const p = Math.min(1, Math.max(0, (t - i * STEP) / STEP));
            return (
              <li key={c.name}>
                <button
                  type="button"
                  className="ws-pstory__tab"
                  aria-current={!done && i === step ? 'step' : undefined}
                  onClick={() => jump(i)}
                >
                  <span className="ws-pstory__tab-name">{c.name}</span>
                  <span className="ws-pstory__tab-bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${p})` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="ws-pstory__caption" aria-hidden="true">
        {done ? DONE_CAPTION : CHAPTERS[step].caption}
      </p>

      <figcaption className="rv-visually-hidden">
        How the Revnator platform works, following an example account, Northwind Logistics. The platform has four
        layers: integrations bring data in; a shared data model and workflow engine keep one record for every team;
        capabilities (data, orchestration, operations and analytics) do the work; and intelligence reads across all of
        it. {CHAPTERS.map((c) => `${c.name}: ${c.caption}`).join(' ')} {DONE_CAPTION}
      </figcaption>
    </figure>
  );
}
