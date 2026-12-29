'use client';

import { useEffect, useRef } from 'react';
import type { IconName } from '@/design-system/icons';
import type { BlockText } from '@/lib/v2/blockText';
import { Icon } from '../Icon';

export type HowStep = { n: string; title: string; text: string; tags: { label: string; href: string }[] };
type HowText = BlockText['howDiagram'];

// How it works: three stage cards, stacked.
//   01 Connect      sources come in and become one scored record
//   02 Orchestrate  the work runs from that record
//   03 Accelerate   results come back out as a forecast and a next step
// Each card is text on the left and the stage's diagram on the right, on the
// illustration stage used behind every product screen.
//
// Wide, tall screens: the cards are sticky, so each one slides up over the
// one before it as you scroll, leaving a strip of the earlier cards showing.
// That is plain position: sticky, no scroll handler. Each diagram plays once
// when its card comes into view. The text never moves or hides; only the
// diagrams (role="img" with a text alternative each) animate. Without
// JavaScript or under reduced motion, the finished state shows.
// Styles: sections.css "How it works".

const STAGE_ICONS: IconName[] = ['plug', 'workflow', 'forecast'];

const SOURCES: [IconName, string][] = [
  ['forms', 'Forms'],
  ['mail', 'Email'],
  ['message', 'WhatsApp'],
  ['calendar', 'Calendar'],
  ['file-text', 'CSV import'],
  ['sync', 'Your CRM'],
];

const WORK: [IconName, string, string, 'success' | 'info' | 'brand'][] = [
  ['mail', 'Thank-you email', 'Sent', 'success'],
  ['message', 'WhatsApp check-in', 'Replied', 'success'],
  ['calendar-check', 'Meeting, Thu 10:00', 'Booked', 'info'],
  ['price-quote', 'Quote, 12% off', 'Approved', 'brand'],
];

// The words in the drawings (step badge, panel titles, stage names) come from
// the block's "Drawing text" group. The sample record, figures and the
// suggestion text below stay here.

// Text alternatives for the three diagrams. Each stage is role="img", so its
// drawn contents are presentational and these are read instead.
const STAGE_DESCRIPTIONS = [
  'Diagram: form fills, email, WhatsApp, calendar, CSV imports and your CRM are matched, merged and scored into one record, Priya Raman at Northwind Logistics, lead score 82.',
  'Diagram: from that record, the follow-up email is sent, the WhatsApp message gets a reply, a meeting is booked for Thursday, a 12% quote is approved, and the deal moves to the proposal stage.',
  'Diagram: the forecast rises from $1.37M to $1.42M, and intelligence suggests calling Priya before Thursday and sends the meeting brief by rule.',
];

// The three stage marks, joined by wires, shown above the section heading.
export function HowMarks() {
  return (
    <p className="ws-how__marks" aria-hidden="true">
      {STAGE_ICONS.map((icon) => (
        <span key={icon} className="ws-how__mark">
          <Icon name={icon} size={24} />
        </span>
      ))}
    </p>
  );
}

export function HowItWorks({ steps, text }: { steps: HowStep[]; text: HowText }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = [...el.querySelectorAll<HTMLElement>('.ws-how__card')];
    let io: IntersectionObserver | undefined;

    const setup = () => {
      io?.disconnect();
      if (reduce.matches) {
        // Reduced motion (also when switched on mid-visit): the static, complete state.
        el.removeAttribute('data-anim');
        cards.forEach((c) => c.setAttribute('data-on', ''));
        return;
      }
      el.setAttribute('data-anim', '');
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.setAttribute('data-on', '');
            io?.unobserve(e.target);
          }
        },
        { threshold: 0.45 },
      );
      cards.forEach((c) => {
        if (!c.hasAttribute('data-on')) io?.observe(c);
      });
    };

    // Sticky cards always count as "in view", so the browser never scrolls to
    // a focused link that a later card covers (WCAG 2.4.11). When focus lands
    // under another card, scroll the page back to where that card sits in the
    // flow: there it is stuck at its own top and the next card is still below.
    const onFocus = (e: FocusEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const card = target.closest<HTMLElement>('.ws-how__card');
      if (!card || getComputedStyle(card).position !== 'sticky') return;
      const r = target.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (hit && card.contains(hit)) return;
      const list = card.parentElement;
      if (!list) return;
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      let natural = list.getBoundingClientRect().top + window.scrollY;
      for (const c of cards) {
        if (c === card) break;
        natural += c.offsetHeight + gap;
      }
      const stuckAt = parseFloat(getComputedStyle(card).top) || 0;
      // Instant, not smooth: focus has already moved, so the page should be
      // there at once (html has scroll-behavior: smooth).
      window.scrollTo({ top: natural - stuckAt, behavior: 'instant' });
    };

    setup();
    reduce.addEventListener('change', setup);
    el.addEventListener('focusin', onFocus);
    return () => {
      reduce.removeEventListener('change', setup);
      el.removeEventListener('focusin', onFocus);
      io?.disconnect();
    };
  }, []);

  return (
    <div className="ws-how" ref={root}>
      <ol className="ws-how__stack">
        {steps.slice(0, 3).map((s, i) => (
          <li key={s.n} className="ws-how__card" style={{ ['--i' as string]: i }}>
            <div className="ws-how__head">
              <p className="ws-how__badge">
                <span className="ws-how__badge-icon" aria-hidden="true">
                  <Icon name={STAGE_ICONS[i]} size={16} />
                </span>
                {text.step.replace('{n}', s.n)}
              </p>
              <h3 className="ws-how__title">{s.title}</h3>
              <p className="ws-body">{s.text}</p>
              {s.tags.length > 0 && (
                <p className="ws-how__mods">
                  {s.tags.map((m) => (
                    <a key={m.href} className="rv-tag rv-tag--brand" href={m.href}>
                      {m.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
            <div className="ws-how__stage ws-illo__stage" role="img" aria-label={STAGE_DESCRIPTIONS[i]}>
              {i === 0 && <ConnectArt text={text} />}
              {i === 1 && <OrchestrateArt text={text} />}
              {i === 2 && <AccelerateArt text={text} />}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Panel({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="ws-how__panel">
      <p className="ws-how__panel-head">
        <Icon name={icon} size={16} />
        {title}
      </p>
      {children}
    </div>
  );
}

function ConnectArt({ text }: { text: HowText }) {
  return (
    <Panel icon="plug" title={text.sourcesTitle}>
      <ul className="ws-how__sources">
        {SOURCES.map(([icon, name], k) => (
          <li key={name} style={{ ['--k' as string]: k }}>
            <Icon name={icon} size={16} />
            {name}
          </li>
        ))}
      </ul>
      <p className="ws-how__join">
        <span />
        {text.join}
        <span />
      </p>
      <div className="ws-how__record">
        <span className="rv-avatar rv-avatar--s">PR</span>
        <span className="ws-how__who">
          <strong>Priya Raman</strong>
          <span>Northwind Logistics</span>
        </span>
        <span className="ws-how__one">{text.oneRecord}</span>
      </div>
      <div className="ws-how__score">
        <span>{text.leadScore}</span>
        <span className="ws-how__score-track">
          <i />
        </span>
        <strong>82</strong>
      </div>
    </Panel>
  );
}

function OrchestrateArt({ text }: { text: HowText }) {
  const stages = [text.stage1, text.stage2, text.stage3, text.stage4];
  return (
    <Panel icon="workflow" title={text.workTitle}>
      <ol className="ws-how__work">
        {WORK.map(([icon, item, status, tone], k) => (
          <li key={item} style={{ ['--k' as string]: k }}>
            <span className="ws-how__work-icon">
              <Icon name={icon} size={16} />
            </span>
            <span className="ws-how__work-text">{item}</span>
            <span className="ws-how__swap">
              <span className="rv-tag rv-tag--s">{text.queued}</span>
              <span className={`rv-tag rv-tag--s rv-tag--${tone}`}>{status}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="ws-how__stages">
        {stages.map((s, k) => (
          <span key={k}>
            <b>{s}</b>
          </span>
        ))}
        <i className="ws-how__deal" />
        <em className="ws-how__stage-note">{text.stageNote}</em>
      </div>
    </Panel>
  );
}

function AccelerateArt({ text }: { text: HowText }) {
  return (
    <Panel icon="forecast" title={text.forecastTitle}>
      <div className="ws-how__kpi">
        <span className="ws-how__kpi-value">
          <span>$1.37M</span>
          <span>$1.42M</span>
        </span>
        <span className="ws-how__kpi-delta">
          <Icon name="trend-up" size={16} />
          +$48k from Northwind
        </span>
      </div>
      <span className="ws-how__bars">
        {[44, 52, 58, 64, 72, 86].map((h, k) => (
          <i key={k} style={{ ['--h' as string]: `${h}%`, ['--k' as string]: k }} />
        ))}
      </span>
      <div className="ws-how__ai">
        <p className="ws-how__ai-kind">
          <span className="rv-ai-mark">
            <Icon name="ai" size={16} />
          </span>
          {text.nextAction}
        </p>
        <p className="ws-how__ai-text">Call Priya before Thursday. Procurement opened the proposal twice.</p>
        <p className="ws-how__ai-act">
          <Icon name="check" size={16} />
          Meeting brief sent, by rule
        </p>
      </div>
    </Panel>
  );
}
