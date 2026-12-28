'use client';

import { useEffect, useRef } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from '../Icon';

export type HowStep = { n: string; title: string; text: string; tags: { label: string; href: string }[] };

// How it works: one diagram in three stages, read left to right.
//   01 Connect      sources come in and become one scored record
//   02 Orchestrate  the work runs from that record
//   03 Accelerate   results come back out as a forecast and a next step
// A wire carries the record from each stage into the next.
//
// Wide, tall screens: the section pins while you scroll through it, and the
// scroll position (--p, 0 to 3) fills each stage's bar and lights the stage.
// Elsewhere each stage lights once as it scrolls into view. The text never
// moves or hides; only the diagram (aria-hidden, described in the
// figcaption) animates. Without JavaScript or under reduced motion, the
// finished state shows. Styles: sections.css "How it works".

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

const STAGES = ['Lead', 'Qualified', 'Proposal', 'Won'];
const PINNED = '(min-width: 64rem) and (min-height: 47.5rem)';

export function HowItWorks({ steps }: { steps: HowStep[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cols = [...el.querySelectorAll<HTMLElement>('.ws-how__col')];
    const light = (p: number) => {
      el.style.setProperty('--p', p.toFixed(3));
      const now = p >= 3 ? -1 : Math.min(2, Math.floor(p));
      cols.forEach((c, i) => {
        c.toggleAttribute('data-on', p > i + 0.04);
        c.toggleAttribute('data-now', i === now);
        c.classList.toggle('ws-current', i === Math.max(0, Math.min(2, Math.floor(p))));
      });
    };

    const mq = window.matchMedia(PINNED);
    let cleanup = () => {};
    const setup = () => {
      cleanup();
      cleanup = () => {};
      if (reduce.matches) {
        // Reduced motion (also when switched on mid-visit): the static, complete state.
        el.removeAttribute('data-anim');
        el.removeAttribute('data-pin');
        el.style.removeProperty('--p');
        cols.forEach((c) => {
          c.setAttribute('data-on', '');
          c.removeAttribute('data-now');
          c.classList.remove('ws-current');
        });
        return;
      }
      el.setAttribute('data-anim', '');
      if (mq.matches) {
        // Pinned: progress follows the scroll position through the track.
        el.setAttribute('data-pin', '');
        let raf = 0;
        const read = () => {
          raf = 0;
          const r = el.getBoundingClientRect();
          const vh = window.innerHeight;
          const span = r.height - vh * 0.5;
          light(Math.max(0, Math.min(3, ((vh * 0.5 - r.top) / span) * 3.15)));
        };
        const onScroll = () => {
          if (!raf) raf = requestAnimationFrame(read);
        };
        read();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        cleanup = () => {
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onScroll);
          cancelAnimationFrame(raf);
        };
      } else {
        // Not pinned: each stage plays once when it comes into view.
        el.removeAttribute('data-pin');
        el.style.setProperty('--p', '0');
        cols.forEach((c) => c.classList.remove('ws-current'));
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              const c = e.target as HTMLElement;
              c.setAttribute('data-on', '');
              c.setAttribute('data-full', '');
              io.unobserve(c);
            }
          },
          { threshold: 0.35 },
        );
        cols.forEach((c) => {
          c.removeAttribute('data-on');
          c.removeAttribute('data-now');
          io.observe(c);
        });
        cleanup = () => io.disconnect();
      }
    };
    setup();
    mq.addEventListener('change', setup);
    reduce.addEventListener('change', setup);
    return () => {
      mq.removeEventListener('change', setup);
      reduce.removeEventListener('change', setup);
      cleanup();
    };
  }, []);

  return (
    <figure className="ws-how" ref={root} aria-labelledby="how-caption">
      <div className="ws-how__pin">
        <ol className="ws-how__cols">
          {steps.slice(0, 3).map((s, i) => (
            <li key={s.n} className={`ws-how__col ws-how__col--${i}${i === 0 ? ' ws-current' : ''}`} style={{ ['--i' as string]: i }}>
              <span className="ws-how__bar" aria-hidden="true">
                <i />
              </span>
              <div className="ws-how__head">
                <p className="ws-how__n">{s.n}</p>
                <h3 className="ws-h3">{s.title}</h3>
                <p className="ws-body">{s.text}</p>
                <p className="ws-how__mods">
                  {s.tags.map((m) => (
                    <a key={m.href} className="rv-tag rv-tag--brand" href={m.href}>
                      {m.label}
                    </a>
                  ))}
                </p>
              </div>
              <div className="ws-how__art" aria-hidden="true">
                {i === 0 && <ConnectArt />}
                {i === 1 && <OrchestrateArt />}
                {i === 2 && <AccelerateArt />}
                {i < 2 && (
                  <span className="ws-how__wire">
                    <i />
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption id="how-caption" className="rv-visually-hidden">
        How Revnator works, in three stages. Connect: form fills, email, WhatsApp, calendar, CSV imports and your CRM come in and are matched,
        merged and scored into one record, here Priya Raman at Northwind Logistics with a lead score of 82. Orchestrate: the work runs from that
        record. The follow-up email is sent, the WhatsApp message gets a reply, a meeting is booked for Thursday and a 12% quote is approved, and the
        deal moves to the proposal stage. Accelerate: the forecast rises from $1.37M to $1.42M, and intelligence names the next step, to call Priya
        before Thursday, and sends the meeting brief by rule.
      </figcaption>
    </figure>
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

function ConnectArt() {
  return (
    <Panel icon="plug" title="Sources">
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
        Matched, merged and scored
        <span />
      </p>
      <div className="ws-how__record">
        <span className="rv-avatar rv-avatar--s">PR</span>
        <span className="ws-how__who">
          <strong>Priya Raman</strong>
          <span>Northwind Logistics</span>
        </span>
        <span className="ws-how__one">1 record</span>
      </div>
      <div className="ws-how__score">
        <span>Lead score</span>
        <span className="ws-how__score-track">
          <i />
        </span>
        <strong>82</strong>
      </div>
    </Panel>
  );
}

function OrchestrateArt() {
  return (
    <Panel icon="workflow" title="New enquiry follow-up">
      <ol className="ws-how__work">
        {WORK.map(([icon, text, status, tone], k) => (
          <li key={text} style={{ ['--k' as string]: k }}>
            <span className="ws-how__work-icon">
              <Icon name={icon} size={16} />
            </span>
            <span className="ws-how__work-text">{text}</span>
            <span className="ws-how__swap">
              <span className="rv-tag rv-tag--s">Queued</span>
              <span className={`rv-tag rv-tag--s rv-tag--${tone}`}>{status}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="ws-how__stages">
        {STAGES.map((s) => (
          <span key={s}>
            <b>{s}</b>
          </span>
        ))}
        <i className="ws-how__deal" />
        <em className="ws-how__stage-note">Deal moved from Lead to Proposal</em>
      </div>
    </Panel>
  );
}

function AccelerateArt() {
  return (
    <Panel icon="forecast" title="Q3 forecast">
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
          Next best action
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
