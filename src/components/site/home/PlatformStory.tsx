'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from '../Icon';
import { Logo } from '../Logo';

// The home hero story. The Revnator platform sits in the middle as the stack
// from the deck's architecture slide: intelligence and autonomy on top, the
// four core capabilities (data, operations, whiteboard, analytics), the shared
// data model and workflow engine, and integration at the base. With
// intelligence on top, all six capabilities appear. The four
// teams that make revenue sit around it.
//
// Chapter by chapter, one team's work travels into the platform and lights
// the layer that handles it (Leadership's forecast reads back out of
// Analytics). The last chapter is Intelligence: agents read every layer,
// name the next step, and approved actions run on their own.
//
// Plays once and stops (the design system rules out loops). The tabs pause,
// replay or jump to a chapter. Without JavaScript, and under reduced motion,
// the finished state shows and nothing moves on its own. Styles:
// sections.css "Platform story".

const CHAPTER = 3200; // ms per chapter
const TICK = 100;

type Team = {
  key: string;
  name: string;
  icon: IconName;
  panel: string;
  row: [string, string];
  live: [string, string, 'brand' | 'info' | 'success'];
};

const TEAMS: Team[] = [
  { key: 'marketing', name: 'Marketing', icon: 'megaphone', panel: 'Campaigns', row: ['Logistics webinar', '214 form fills'], live: ['Priya Raman, Northwind', 'New lead', 'brand'] },
  { key: 'sales', name: 'Sales', icon: 'deal', panel: 'Pipeline', row: ['Proposal stage', '12 deals'], live: ['Northwind renewal', '$48,000', 'info'] },
  { key: 'operations', name: 'Operations', icon: 'price-quote', panel: 'Price rules', row: ['Volume, 50+ seats', '12% off'], live: ['Northwind quote', 'Approved', 'success'] },
  { key: 'leadership', name: 'Leadership', icon: 'leaderboard', panel: 'Q3 forecast', row: ['Target', '$1.50M'] , live: ['Forecast', '$1.42M', 'brand'] },
];

// The four capabilities, in the order their chapter lights them.
type Capability = { name: string; icon: IconName; by: number; event: string };
const CAPS: Capability[] = [
  { name: 'Data', icon: 'database', by: 0, event: 'Lead scored 82' },
  { name: 'Operations', icon: 'workflow', by: 1, event: 'Meeting booked' },
  { name: 'Whiteboard', icon: 'component', by: 2, event: 'Approval rule ran' },
  { name: 'Analytics', icon: 'chart-columns', by: 3, event: 'Forecast +$48k' },
];

const SOURCES: [IconName, string, number][] = [
  ['forms', 'Forms', 0],
  ['social', 'Social', 0],
  ['mail', 'Email', 1],
  ['message', 'WhatsApp', 1],
  ['calendar', 'Calendar', 1],
  ['api', 'Your systems', 2],
];

const CHAPTERS = [
  { name: 'Marketing', caption: 'Marketing brings in the lead. It lands in the data layer as one shared record, already scored.' },
  { name: 'Sales', caption: 'Sales works the same record. Operations runs the email and WhatsApp steps and books the meeting.' },
  { name: 'Operations', caption: 'Operations prices it by rule. An approval rule built in Whiteboard applies the discount and records the sign-off.' },
  { name: 'Leadership', caption: 'Analytics reads the platform live, so the forecast moves the moment the deal does.' },
  { name: 'Intelligence', caption: 'Intelligence reads every layer and names the next step. Approved actions run on their own, and people review them.' },
];

const AI = CHAPTERS.length - 1;
const END = CHAPTERS.length * CHAPTER;
const DONE_CAPTION = 'One platform under every revenue team: shared data, the work itself, and intelligence across all of it.';

export function PlatformStory() {
  // Server render and no-JS: the finished story.
  const [t, setT] = useState(END);
  const [playing, setPlaying] = useState(false);
  const reduced = useRef(false);

  // Before first paint, rewind to the start so the finished state never flashes.
  useLayoutEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced.current) return;
    setT(0);
    // On first load, wait for the intro loader (html[data-intro]). Long after
    // the intro (a client-side navigation), start straight away.
    const d = document.documentElement;
    const stamp = Number(d.getAttribute('data-intro'));
    if (stamp && Date.now() - stamp > 4000) d.removeAttribute('data-intro');
    const wait = d.hasAttribute('data-intro') ? Math.max(0, 1300 - (Date.now() - stamp)) : 300;
    const id = window.setTimeout(() => setPlaying(true), wait);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setT((v) => {
        const n = v + TICK;
        if (n >= END) {
          setPlaying(false);
          return END;
        }
        return n;
      });
    }, TICK);
    return () => window.clearInterval(id);
  }, [playing]);

  const done = t >= END;
  const step = done ? CHAPTERS.length : Math.floor(t / CHAPTER);
  const jump = (i: number) => {
    setT(reduced.current ? (i + 1) * CHAPTER - TICK : i * CHAPTER);
    setPlaying(!reduced.current);
  };
  const toggle = () => {
    if (done) jump(0);
    else setPlaying((p) => !p);
  };
  const control: [IconName, string] = done ? ['rotate-ccw', 'Replay'] : playing ? ['pause', 'Pause'] : ['play', 'Play'];
  const forecastIn = step >= 3;
  const aiOn = step >= AI;
  const lit = (by: number) => by <= step || undefined;
  const now = (by: number) => by === step || undefined;

  return (
    <figure className="ws-story" data-done={done || undefined} data-step={step} aria-labelledby="story-caption-full">
      <div className="ws-story__stage">
        {TEAMS.map((team, i) => (
          <div key={team.key} className={`ws-story__panel ws-story__panel--${team.key}`} data-active={now(i)} data-on={lit(i)} aria-hidden="true">
            <span className="ws-story__wire" data-out={team.key === 'leadership' || undefined}>
              <i />
            </span>
            <div className="ws-story__panel-head">
              <span className="ws-story__panel-icon">
                <Icon name={team.icon} size={16} />
              </span>
              <span className="ws-story__panel-name">{team.name}</span>
              <span className="ws-story__panel-sub">{team.panel}</span>
            </div>
            {team.key === 'leadership' ? (
              <div className="ws-story__forecast">
                <span className="ws-story__fvalue">
                  <span data-show={!forecastIn || undefined}>$1.37M</span>
                  <span data-show={forecastIn || undefined}>$1.42M</span>
                </span>
                <span className="ws-story__fbars" data-grow={forecastIn || undefined}>
                  {[48, 56, 62, 70, 80].map((h, b) => (
                    <i key={b} style={{ ['--h' as string]: `${h}%` }} />
                  ))}
                </span>
                <span className="ws-story__row">
                  <span>{team.row[0]}</span>
                  <span>{team.row[1]}</span>
                </span>
              </div>
            ) : (
              <>
                <span className="ws-story__row">
                  <span>{team.row[0]}</span>
                  <span>{team.row[1]}</span>
                </span>
                <span className="ws-story__live">
                  <span>{team.live[0]}</span>
                  <span className={`rv-tag rv-tag--s rv-tag--${team.live[2]}`}>{team.live[1]}</span>
                </span>
              </>
            )}
          </div>
        ))}

        {/* The platform: the architecture stack, top to bottom. */}
        <div className="ws-story__platform" aria-hidden="true">
          <div className="ws-story__platform-head">
            <Logo kind="symbol" height={24} label={null} />
            <span className="ws-story__platform-name">Revnator platform</span>
            <span className="ws-story__platform-sub">One revenue platform, four layers</span>
          </div>

          <div className="ws-story__layer ws-story__layer--ai" data-on={aiOn || undefined}>
            <p className="ws-story__layer-label">Intelligence</p>
            <div className="ws-story__ai-row">
              <div className="ws-story__ai-cell">
                <span className="ws-story__ai-kind">
                  <span className="rv-ai-mark">
                    <Icon name="ai" size={16} />
                  </span>
                  Informs
                </span>
                <span className="ws-story__ai-text">Call Priya before Thursday. Procurement opened the proposal twice.</span>
              </div>
              <div className="ws-story__ai-cell">
                <span className="ws-story__ai-kind">
                  <span className="rv-ai-mark">
                    <Icon name="automation" size={16} />
                  </span>
                  Acts
                </span>
                <span className="ws-story__ai-text">Meeting brief sent to the account team, by rule.</span>
              </div>
            </div>
            <span className="ws-story__sweep" />
          </div>

          <div className="ws-story__layer">
            <p className="ws-story__layer-label">Core capabilities</p>
            <ul className="ws-story__caps">
              {CAPS.map((c) => (
                <li key={c.name} className="ws-story__cap" data-on={lit(c.by)} data-active={now(c.by)}>
                  <span className="ws-story__cap-head">
                    <Icon name={c.icon} size={16} />
                    {c.name}
                  </span>
                  <span className="ws-story__cap-event">{c.event}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ws-story__layer">
            <p className="ws-story__layer-label">Shared data model and workflow engine</p>
            <div className="ws-story__core">
              <span className="ws-story__core-record">
                <Icon name="accounts" size={16} />
                <span>
                  <strong>Northwind Logistics</strong> · one record
                </span>
              </span>
              <ul className="ws-story__chips">
                {TEAMS.map((team, i) => (
                  <li key={team.key} className={`rv-tag rv-tag--s${i <= step ? ' rv-tag--brand' : ''}`} data-on={lit(i)}>
                    <Icon name={i <= step ? 'check' : team.icon} size={16} />
                    {team.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ws-story__layer">
            <p className="ws-story__layer-label">Integration</p>
            <ul className="ws-story__sources">
              {SOURCES.map(([icon, name, by]) => (
                <li key={name} data-on={lit(by)}>
                  <Icon name={icon} size={16} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="ws-story__controls">
        <button type="button" className="ws-story__play" onClick={toggle}>
          <Icon name={control[0]} size={16} />
          {control[1]}
        </button>
        <ol className="ws-story__tabs" aria-label="Story chapters">
          {CHAPTERS.map((c, i) => {
            const p = Math.min(1, Math.max(0, (t - i * CHAPTER) / CHAPTER));
            return (
              <li key={c.name}>
                <button type="button" className="ws-story__tab" aria-current={i === step ? 'step' : undefined} onClick={() => jump(i)}>
                  <span className="ws-story__tab-name">{c.name}</span>
                  <span className="ws-story__tab-bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${p})` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="ws-story__caption" aria-hidden="true">
        {done ? DONE_CAPTION : CHAPTERS[step].caption}
      </p>

      <figcaption id="story-caption-full" className="rv-visually-hidden">
        How the Revnator platform works. It has four layers: integration brings data in; a shared data model and workflow engine hold one record
        for every customer; data, operations, whiteboard and analytics run the work; intelligence reads across all of it and acts within your
        rules. {CHAPTERS.map((x) => x.caption).join(' ')} {DONE_CAPTION}
      </figcaption>
    </figure>
  );
}
