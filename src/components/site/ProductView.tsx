'use client';

import { useEffect, useRef } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from './Icon';
import { Logo } from './Logo';

// A product view built from real Accelerator components (shell bar, side
// navigation, cards, timeline, AI panel), not a screenshot and not grey
// placeholder bars. Purely illustrative, so it is hidden from assistive
// technology and takes no focus; the surrounding text carries the meaning.
// The view is laid out at 760px and scaled down (CSS zoom) to the width of
// its container, so the whole app always shows and nothing is cropped.
export type View = 'records' | 'sequence' | 'workspace';

const NAV: [IconName, string, View | null, number?][] = [
  ['workspace', 'Workspace', 'workspace'],
  ['contacts', 'Contacts', 'records'],
  ['accounts', 'Accounts', null],
  ['pipeline', 'Pipeline', null],
  ['sequences', 'Sequences', 'sequence'],
  ['tasks', 'Tasks', null, 5],
  ['reports', 'Reports', null],
];

const APP_WIDTH = 760;

export function ProductView({ view, className }: { view: View; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => el.style.setProperty('--fit', String(Math.min(1, el.clientWidth / APP_WIDTH)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="ws-fit">
    <div className={`ws-app${className ? ` ${className}` : ''}`} aria-hidden="true" inert>
      <div className="rv-shellbar ws-app__bar">
        <span className="rv-shellbar__brand">
          <Logo height={18} label={null} />
        </span>
        <div className="rv-shellbar__search ws-app__search">
          <div className="rv-input-group">
            <Icon name="search" size={16} />
            <input className="rv-input" type="search" placeholder="Search contacts, deals, sequences" tabIndex={-1} readOnly />
          </div>
        </div>
        <div className="rv-shellbar__actions">
          <span className="rv-avatar rv-avatar--s">AK</span>
        </div>
      </div>
      <div className="ws-app__body">
        <div className="rv-sidenav ws-app__nav">
          {NAV.map(([icon, label, v, n]) => (
            <span key={label} className="rv-navitem" aria-current={v === view ? 'page' : undefined}>
              <Icon name={icon} size={16} />
              {label}
              {n ? <span className="rv-count rv-count--neutral">{n}</span> : null}
            </span>
          ))}
        </div>
        <div className="ws-app__main">{view === 'records' ? <Records /> : view === 'sequence' ? <Sequence /> : <Workspace />}</div>
      </div>
    </div>
    </div>
  );
}

function Records() {
  return (
    <>
      <div className="ws-app__head">
        <span className="rv-avatar rv-avatar--l">PR</span>
        <div>
          <p className="ws-app__title">Priya Raman</p>
          <p className="ws-app__sub">Head of Procurement · Northwind Logistics</p>
        </div>
        <span className="rv-tag rv-tag--brand ws-app__push">Lead score 82</span>
      </div>
      <ol className="rv-timeline ws-app__timeline">
        <li className="rv-timeline__item">
          <span className="rv-timeline__marker rv-timeline__marker--brand"><Icon name="forms" size={16} /></span>
          <div className="rv-timeline__head"><strong>Filled in the pricing form</strong><span className="rv-timeline__time">09:12</span></div>
        </li>
        <li className="rv-timeline__item">
          <span className="rv-timeline__marker"><Icon name="accounts" size={16} /></span>
          <div className="rv-timeline__head"><strong>Matched to Northwind Logistics</strong><span className="rv-timeline__time">09:12</span></div>
        </li>
        <li className="rv-timeline__item">
          <span className="rv-timeline__marker"><Icon name="mail" size={16} /></span>
          <div className="rv-timeline__head"><strong>Opened the proposal twice</strong><span className="rv-timeline__time">Yesterday</span></div>
        </li>
      </ol>
    </>
  );
}

function Sequence() {
  const steps: [IconName, string, string, 'success' | 'info' | 'neutral'][] = [
    ['mail', 'Email: Thanks for your enquiry', 'Sent 09:14', 'success'],
    ['message', 'WhatsApp: Quick question', 'Sent 09:20', 'success'],
    ['calendar-check', 'Booking link', 'Meeting booked', 'info'],
    ['mail', 'Email: Proposal follow-up', 'Stopped: buyer replied', 'neutral'],
  ];
  return (
    <>
      <div className="ws-app__head">
        <div>
          <p className="ws-app__title">New enquiry follow-up</p>
          <p className="ws-app__sub">4 steps · Email and WhatsApp · Stops on reply</p>
        </div>
        <span className="rv-tag rv-tag--success ws-app__push"><Icon name="check" size={16} />Running</span>
      </div>
      <ol className="ws-app__steps">
        {steps.map(([icon, t, s, tone], i) => (
          <li key={t} className="rv-card ws-app__step">
            <span className="ws-app__step-n">{i + 1}</span>
            <Icon name={icon} size={16} />
            <span className="ws-app__step-t">{t}</span>
            <span className={`rv-tag rv-tag--s${tone === 'neutral' ? '' : ` rv-tag--${tone}`}`}>{s}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function Workspace() {
  const bars = [46, 52, 50, 61, 66, 78];
  return (
    <>
      <div className="ws-app__kpis">
        <div className="rv-card rv-kpi">
          <span className="rv-kpi__label">Open pipeline</span>
          <span className="rv-kpi__value">$1.42M</span>
          <span className="rv-kpi__delta rv-kpi__delta--up"><Icon name="arrow-up-right" size={16} />vs last quarter</span>
        </div>
        <div className="rv-card rv-kpi">
          <span className="rv-kpi__label">Win rate</span>
          <span className="rv-kpi__value">29%</span>
          <span className="rv-kpi__delta rv-kpi__delta--up"><Icon name="arrow-up-right" size={16} />3 pts</span>
        </div>
        <div className="rv-card rv-kpi ws-app__kpi3">
          <span className="rv-kpi__label">Deals at risk</span>
          <span className="rv-kpi__value">7</span>
          <span className="rv-kpi__delta rv-kpi__delta--down">2 new this week</span>
        </div>
      </div>
      <div className="ws-app__split">
        <div className="rv-card ws-app__chart">
          <p className="ws-app__chart-t">Closed revenue by month</p>
          <span className="ws-app__bars">
            {bars.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} data-last={i === bars.length - 1 || undefined} />
            ))}
          </span>
        </div>
        <div className="rv-ai-panel ws-app__ai">
          <div className="rv-ai-panel__head"><span className="rv-ai-mark"><Icon name="ai" size={16} /></span>Next best action</div>
          <div className="rv-ai-panel__body">
            <p><strong>Call Priya at Northwind before Thursday.</strong></p>
            <p>The renewal has had no reply in 9 days and procurement opened the proposal twice.</p>
          </div>
          <div className="rv-ai-panel__foot">
            <span className="rv-confidence"><span className="rv-confidence__bars"><i data-on="" /><i data-on="" /><i data-on="" /><i data-on="" /><i /></span>High confidence</span>
          </div>
        </div>
      </div>
    </>
  );
}
