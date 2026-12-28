'use client';

import { type CSSProperties, type ReactElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { IconName } from '@/design-system/icons';
import type { BlockText } from '@/lib/v2/blockText';
import { Icon } from '../Icon';
import { Logo } from '../Logo';

type StoryText = BlockText['story'];

// The home hero explainer. One stage, and the same pieces move between
// scenes: the gold Revenue box, four team cards and the Revnator platform.
// Revenue starts alone, the teams scatter around it with four numbers, they
// dock onto one platform, the work flows up through the platform's layers
// (the six capabilities), and Revenue opens into its three outcomes.
//
// One clock `t` (ms) drives everything. Every state below is derived from
// it and written to data attributes; CSS does all the motion (transform and
// opacity). The clock runs on requestAnimationFrame but React only renders
// when a derived step changes (scene, phase, Revenue's arrival), about 15
// times in the whole story. The tab bars fill by CSS animation. The story
// plays once and stops on the finished state; the tabs and Replay rerun it.
//
// Server render, no-JS and reduced motion show the finished state.
// Northwind Logistics and its figures are an example.
//
// To change pacing: edit SCENE_MS (the loop length is their sum) and the
// PHASES thresholds (ms into the capabilities scene). The tab names,
// captions, outcomes and labels come from the Hero block's "Animation text"
// group (`text`, defaults in src/lib/v2/blockText.ts). The sample account,
// names and figures (TEAMS, BLOCKS, INTEGRATIONS, $1.42M) stay here. Delays
// inside a scene (event text, outcome stagger) are CSS transition delays in
// sections.css.

// Scene lengths in ms: Revenue, Scattered, One platform, Capabilities, Amplified.
const SCENE_MS = [2400, 3800, 4200, 8400, 6400];

const STARTS = SCENE_MS.map((_, i) => SCENE_MS.slice(0, i).reduce((n, ms) => n + ms, 0));
const TOTAL = SCENE_MS.reduce((n, ms) => n + ms, 0); // 25.2s
const LAST = SCENE_MS.length - 1;
const CAPS = 3; // the scene in which the platform layers build up
const REV_IN = 300; // Revenue arrives this many ms into the first scene

// Phases of the capabilities scene, in ms from its start. `phase` is how
// many have passed: 1 stack opens, 2 Integration, 3 shared record,
// 4 Data, 5 Operations, 6 Whiteboard, 7 Analytics, 8 Intelligence.
const PHASES = [500, 1200, 2100, 3000, 4100, 5200, 6200, 7200];
const FULL = PHASES.length;
// Which piece carries the square mark at each phase.
const PHASE_MARK = ['platform', 'platform', 'int', 'rec', 'c0', 'c1', 'c2', 'c3', 'intel'];

type Team = { id: string; name: string; icon: IconName; tool: string; label: string; value: string; unsure?: boolean };

const TEAMS: Team[] = [
  { id: 'marketing', name: 'Marketing', icon: 'megaphone', tool: 'Marketing automation', label: 'Pipeline sourced', value: '$2.1M' },
  { id: 'sales', name: 'Sales', icon: 'pipeline', tool: 'CRM', label: 'Forecast', value: '$1.8M' },
  { id: 'operations', name: 'Operations', icon: 'grid', tool: 'Spreadsheets', label: 'Booked', value: '$1.6M' },
  { id: 'leadership', name: 'Leadership', icon: 'kpi', tool: 'Board deck', label: 'Q3 revenue', value: 'Which one?', unsure: true },
];

// The capability blocks, left to right. Block k lights at phase 4 + k.
const BLOCKS: { name: string; icon: IconName; event: string; steps?: IconName[] }[] = [
  { name: 'Data', icon: 'database', event: 'Lead scored 82' },
  { name: 'Operations', icon: 'workflow', event: 'Meeting booked', steps: ['mail', 'messages', 'calendar'] },
  { name: 'Whiteboard', icon: 'component', event: 'Custom approval passed' },
  { name: 'Analytics', icon: 'chart-columns', event: 'Forecast +$48k' },
];

// What the Integration capability connects (seed/v2/modules.ts). Each one
// lights when the work first uses it.
const INTEGRATIONS: { name: string; icon: IconName; phase: number }[] = [
  { name: 'Gmail', icon: 'mail', phase: 2 },
  { name: 'Outlook', icon: 'mail', phase: 2 },
  { name: 'Enrichment', icon: 'database', phase: 4 },
  { name: 'Google Calendar', icon: 'calendar', phase: 5 },
  { name: 'API', icon: 'webhook', phase: 6 },
  { name: 'CRM sync', icon: 'sync', phase: 7 },
];

const OUTCOME_ICONS: IconName[] = ['automation', 'accelerate', 'ai-insight'];

const outcomesOf = (text: StoryText): { word: string; icon: IconName; text: string }[] => [
  { word: text.outcome1Word, icon: OUTCOME_ICONS[0], text: text.outcome1Text },
  { word: text.outcome2Word, icon: OUTCOME_ICONS[1], text: text.outcome2Text },
  { word: text.outcome3Word, icon: OUTCOME_ICONS[2], text: text.outcome3Text },
];

const scenesOf = (text: StoryText): { name: string; ms: number; caption: string }[] => {
  const names = [text.scene1Name, text.scene2Name, text.scene3Name, text.scene4Name, text.scene5Name];
  const captions = [text.scene1Caption, text.scene2Caption, text.scene3Caption, text.scene4Caption, text.scene5Caption];
  return SCENE_MS.map((ms, i) => ({ ms, name: names[i], caption: captions[i] }));
};

const on = (v: boolean): '' | undefined => (v ? '' : undefined);
const vars = (v: Record<string, number | string>): CSSProperties => v as CSSProperties;

type Step = { scene: number; ms: number; phase: number };

function stepAt(t: number): Step {
  let scene = 0;
  for (let i = LAST; i >= 0; i--) {
    if (t >= STARTS[i]) {
      scene = i;
      break;
    }
  }
  const ms = t - STARTS[scene];
  const phase = scene > CAPS ? FULL : scene < CAPS ? 0 : PHASES.filter((p) => ms >= p).length;
  return { scene, ms, phase };
}

// Two clock values with the same key render the same frame (the tab bars
// aside, which CSS fills), so React only renders when the key changes.
const keyAt = (t: number): string => {
  const s = stepAt(t);
  return `${s.scene}.${s.phase}.${s.scene === 0 && s.ms >= REV_IN ? 1 : 0}.${t >= TOTAL ? 1 : 0}`;
};

function Packets({ show }: { show: boolean }): ReactElement | null {
  if (!show) return null;
  return (
    <>
      {[0, 1, 2].map((k) => (
        <i key={k} className="ws-pstory__pk" style={vars({ '--k': k })} />
      ))}
    </>
  );
}

function RevenueBody({ scene, text }: { scene: number; text: StoryText }): ReactElement {
  return (
    <>
      <p className="ws-pstory__rev-name">{text.revenue}</p>
      <p className="ws-pstory__rev-notes">
        <span data-show={on(scene === 0)}>{text.revenueNote1}</span>
        <span data-show={on(scene === 1)}>{text.revenueNote2}</span>
        <span data-show={on(scene === 2 || scene === 3)}>
          {text.revenueNote3} <b>$1.42M</b>
        </span>
      </p>
      <ul className="ws-pstory__outcomes">
        {outcomesOf(text).map((o, k) => (
          <li key={k} className="ws-pstory__outcome" style={vars({ '--k': k })}>
            <Icon name={o.icon} size={16} className="ws-pstory__outcome-icon" />
            <span className="ws-pstory__outcome-word">{o.word}</span>
            <span className="ws-pstory__outcome-text">{o.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PlatformStory({ text }: { text: StoryText }): ReactElement {
  const SCENES = scenesOf(text);
  // Server render and no-JS: the finished state.
  const [done, setDone] = useState(true);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Bumped on every jump so the clock and the tab bar restart from the new `t`.
  const [run, setRun] = useState(0);
  const [inView, setInView] = useState(true);
  // False under reduced motion: tabs show a scene's end state, bars are static.
  const [motion, setMotion] = useState(false);
  // Stage width in px, for the Revenue box's scale in the first two scenes.
  const [sw, setSw] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  // The precise clock; `t` is only updated when its key changes.
  const clock = useRef(0);

  // Before first paint, rewind so the finished state never flashes.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setMotion(true);
    setDone(false);
    setT(0);
    clock.current = 0;
    // On first load, wait for the intro loader (html[data-intro], about
    // 800ms). After a client-side navigation, start after 300ms.
    const d = document.documentElement;
    const stamp = Number(d.getAttribute('data-intro'));
    if (stamp && Date.now() - stamp > 4000) d.removeAttribute('data-intro');
    const wait = d.hasAttribute('data-intro') ? Math.max(300, 800 - (Date.now() - stamp)) : 300;
    const id = window.setTimeout(() => setPlaying(true), wait);
    return () => window.clearTimeout(id);
  }, []);

  // Turning on reduced motion mid-story jumps to the finished state.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (): void => {
      setMotion(!mq.matches);
      if (mq.matches) {
        setPlaying(false);
        setDone(true);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // The clock only runs while the figure is on screen and the tab is visible.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let onScreen = true;
    const update = (): void => setInView(onScreen && document.visibilityState === 'visible');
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

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSw(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The clock is measured from when play (re)started, so late or throttled
  // frames never stretch the story. At the end it stops on the finished state.
  useEffect(() => {
    if (!playing || !inView) return;
    const from = clock.current;
    const start = performance.now();
    let key = keyAt(from);
    let frame = 0;
    const tick = (now: number): void => {
      const next = Math.min(TOTAL, from + now - start);
      clock.current = next;
      if (next >= TOTAL) {
        setT(TOTAL);
        setDone(true);
        setPlaying(false);
        return;
      }
      const k = keyAt(next);
      if (k !== key) {
        key = k;
        setT(next);
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, run, inView]);

  // Everything below is derived from `t`.
  const { scene, ms, phase } = done ? { scene: LAST, ms: SCENES[LAST].ms, phase: FULL } : stepAt(t);
  const joined = scene >= 2;
  const paused = !done && (!playing || !inView);
  // Platform and capability blocks carry the Lagoon current square. The gold
  // Revenue box and the team cards carry their own squares (owner decision,
  // 28 December 2026), set in sections.css.
  const mark = scene === 2 ? 'platform' : scene === CAPS ? PHASE_MARK[phase] : '';
  const deal = Math.min(3, Math.max(0, phase - 4));
  const feeding = !done && (scene === 2 || scene === CAPS);
  const out = !done && scene === LAST;

  const jump = (i: number): void => {
    setDone(false);
    // No motion: show the scene's end state.
    const to = motion ? STARTS[i] : STARTS[i] + SCENES[i].ms - 1;
    clock.current = to;
    setT(to);
    setPlaying(motion);
    setRun((r) => r + 1);
  };
  const toggle = (): void => {
    if (done) jump(0);
    else setPlaying((p) => !p);
  };
  const control: [IconName, string] = done ? ['play', text.replay] : playing ? ['pause', text.pause] : ['play', text.play];
  const stageVars = sw ? vars({ '--sw': sw }) : undefined;

  return (
    <figure
      ref={root}
      className="ws-pstory"
      data-scene={scene}
      data-joined={on(joined)}
      data-done={on(done)}
      data-paused={on(paused)}
    >
      <div ref={stage} className="ws-pstory__stage" style={stageVars} aria-hidden="true">
        {TEAMS.map((tm, i) => (
          <div key={tm.id} className={`ws-pstory__team ws-pstory__team--${tm.id}`} style={vars({ '--i': i })}>
            <div className="ws-pstory__team-head">
              <Icon name={tm.icon} size={16} className="ws-pstory__icon" />
              <span className="ws-pstory__team-text">
                <span className="ws-pstory__team-name">{tm.name}</span>
                <span className="ws-pstory__swap ws-pstory__team-tool">
                  <span data-show={on(!joined)}>{tm.tool}</span>
                  <span data-show={on(joined)}>{text.onRevnator}</span>
                </span>
              </span>
            </div>
            <p className="ws-pstory__team-row">
              <span className="ws-pstory__swap">
                <span data-show={on(!joined)}>{tm.label}</span>
                <span data-show={on(joined)}>Q3 revenue</span>
              </span>
              <span className="ws-pstory__swap ws-pstory__val">
                <span data-show={on(!joined)} data-unsure={on(Boolean(tm.unsure))}>
                  {tm.value}
                </span>
                <span data-show={on(joined)}>$1.42M</span>
              </span>
            </p>
          </div>
        ))}

        {/* Desktop: one wire per docked card. Phones and tablets: one feeder. */}
        {TEAMS.map((tm, i) => (
          <span key={tm.id} className="ws-pstory__wire" style={vars({ '--i': i })}>
            <Packets show={feeding} />
          </span>
        ))}
        <span className="ws-pstory__feed">
          <Packets show={feeding} />
        </span>

        <div
          className="ws-pstory__platform"
          data-on={on(joined)}
          data-open={on(phase >= 1)}
          data-active={on(mark === 'platform')}
        >
          <div className="ws-pstory__platform-head">
            <Logo kind="symbol" height={20} label={null} />
            <span className="ws-pstory__platform-name">{text.platformName}</span>
            <span className="ws-pstory__platform-sub">{text.platformSub}</span>
          </div>

          <div className="ws-pstory__stack" style={vars({ '--p': Math.max(0, (phase - 1) / 7) })}>
            <span className="ws-pstory__spine">
              <i className="ws-pstory__spine-fill" />
            </span>

            <div
              className="ws-pstory__layer ws-pstory__layer--intel"
              data-on={on(phase >= 8)}
              data-active={on(mark === 'intel')}
            >
              <div className="ws-pstory__layer-in">
                <p className="ws-pstory__layer-name">{text.layerIntelligence}</p>
                <div className="ws-pstory__intel">
                  <div className="ws-pstory__cell">
                    <span className="rv-tag rv-tag--ai rv-tag--s ws-pstory__cell-name">
                      <Icon name="ai" size={16} />
                      {text.informs}
                    </span>
                    <span className="ws-pstory__cell-text">Call Maya before Thursday.</span>
                  </div>
                  <div className="ws-pstory__cell">
                    <span className="rv-tag rv-tag--ai rv-tag--s ws-pstory__cell-name">
                      <Icon name="ai" size={16} />
                      {text.acts}
                    </span>
                    <span className="ws-pstory__cell-text">Meeting brief sent, by rule.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ws-pstory__layer" data-on={on(phase >= 4)}>
              <div className="ws-pstory__layer-in">
                <p className="ws-pstory__layer-name">{text.layerCapabilities}</p>
                <div className="ws-pstory__caps-wrap">
                  <ul className="ws-pstory__caps">
                    {BLOCKS.map((b, k) => (
                      <li
                        key={b.name}
                        className="ws-pstory__cap"
                        data-on={on(phase >= 4 + k)}
                        data-active={on(mark === `c${k}`)}
                        data-steps={on(Boolean(b.steps))}
                      >
                        <span className="ws-pstory__cap-name">
                          <Icon name={b.icon} size={16} />
                          {b.name}
                        </span>
                        {b.steps && (
                          <span className="ws-pstory__steps">
                            {b.steps.map((s) => (
                              <i key={s}>
                                <Icon name={s} size={16} />
                              </i>
                            ))}
                          </span>
                        )}
                        <span className="ws-pstory__cap-event">{b.event}</span>
                      </li>
                    ))}
                  </ul>
                  {[1, 2, 3].map((a) => (
                    <span key={a} className="ws-pstory__arrow" style={vars({ '--a': a })} data-on={on(phase >= 4 + a)}>
                      <Icon name="arrow-right" size={16} />
                    </span>
                  ))}
                </div>
                <div className="ws-pstory__track" style={vars({ '--k': deal })}>
                  <i className="ws-pstory__track-fill" />
                  <span className="ws-pstory__ride">
                    <span className="ws-pstory__deal">
                      <Icon name="deal" size={16} />
                      Northwind deal
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="ws-pstory__layer" data-on={on(phase >= 3)} data-active={on(mark === 'rec')}>
              <div className="ws-pstory__layer-in">
                <p className="ws-pstory__layer-name">{text.layerRecord}</p>
                <p className="ws-pstory__record">
                  <Icon name="accounts" size={16} />
                  <span>Northwind Logistics</span>
                  <span className="ws-pstory__record-note">· one record</span>
                </p>
                <ul className="ws-pstory__tags">
                  {TEAMS.map((tm) => (
                    <li key={tm.id} className="rv-tag rv-tag--brand rv-tag--s">
                      <Icon name="check" size={16} />
                      {tm.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ws-pstory__layer" data-on={on(phase >= 2)} data-active={on(mark === 'int')}>
              <div className="ws-pstory__layer-in">
                <p className="ws-pstory__layer-name">{text.layerIntegration}</p>
                <ul className="ws-pstory__ints">
                  {INTEGRATIONS.map((x) => (
                    <li key={x.name} className="ws-pstory__int" data-on={on(phase >= x.phase)}>
                      <Icon name={x.icon} size={16} />
                      {x.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ws-pstory__hub">
              <Logo kind="symbol" height={88} label={null} />
              <p className="ws-pstory__hub-name">{text.hubName}</p>
              <p className="ws-pstory__hub-text">{text.hubText}</p>
            </div>
          </div>
        </div>

        <span className="ws-pstory__out">
          <Packets show={out} />
        </span>

        <div
          className="ws-pstory__rev"
          data-on={on(scene > 0 || ms >= REV_IN)}
          data-open={on(scene === LAST)}
        >
          <RevenueBody scene={scene} text={text} />
        </div>
        {/* Phones and tablets: holds Revenue's tallest size so nothing below jumps. */}
        <div className="ws-pstory__rev ws-pstory__rev--ghost" data-open="">
          <RevenueBody scene={LAST} text={text} />
        </div>
      </div>

      <div className="ws-pstory__controls">
        <button type="button" className="ws-pstory__play" onClick={toggle}>
          <Icon name={control[0]} size={16} />
          {control[1]}
        </button>
        <ol className="ws-pstory__tabs" aria-label="Explainer scenes">
          {SCENES.map((s, i) => {
            // The current tab's bar fills by CSS animation over the scene's
            // length (paused with the story); the others are full or empty.
            const filling = motion && !done && i === scene;
            const p = done || i < scene ? 1 : i > scene ? 0 : ms / s.ms;
            const bar = filling ? vars({ '--d': `${s.ms}ms` }) : vars({ '--p': Math.min(1, p) });
            return (
              <li key={s.name}>
                <button
                  type="button"
                  className="ws-pstory__tab"
                  aria-current={i === scene ? 'step' : undefined}
                  onClick={() => jump(i)}
                >
                  <span className="ws-pstory__tab-name">{s.name}</span>
                  <span className="ws-pstory__tab-bar" aria-hidden="true">
                    <i key={filling ? `run-${run}` : 'still'} data-fill={on(filling)} style={bar} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="ws-pstory__caption" aria-hidden="true">
        {done ? text.doneCaption : SCENES[scene].caption}
      </p>

      <figcaption className="rv-visually-hidden">
        How Revnator works, following an example account, Northwind Logistics.{' '}
        {SCENES.map((s) => s.caption).join(' ')} The platform has four layers. Integration connects Gmail, Outlook, Google
        Calendar, enrichment providers, your CRM and your own systems through the API and webhooks. A shared data model and workflow engine keep one record
        for every team. The capabilities do the work: Data scores the lead, Operations runs the follow-up and books the
        meeting, Whiteboard adds your own approval step, and Analytics updates the forecast. Intelligence reads every layer,
        informs people and acts within your rules. {text.doneCaption}
      </figcaption>
    </figure>
  );
}
