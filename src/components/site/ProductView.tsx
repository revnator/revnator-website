'use client';

import { useEffect, useRef, type ReactElement } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from './Icon';
import { Logo } from './Logo';

// A product view built from real Accelerator components (shell bar, side
// navigation, cards, timeline, AI panel), not a screenshot and not grey
// placeholder bars. Purely illustrative, so it is hidden from assistive
// technology and takes no focus; <Illustration> labels it as an illustration
// and carries the text alternative.
// The view is laid out at 960 x 600 (16:10, a laptop screen) and scaled down (CSS zoom) to the width of
// its container, so the whole app always shows and nothing is cropped.
export type View =
  | 'records'
  | 'account'
  | 'form'
  | 'sequence'
  | 'tasks'
  | 'calendar'
  | 'chat'
  | 'social'
  | 'pipeline'
  | 'workspace'
  | 'insight'
  | 'connections';

// Side navigation, and the views that highlight each item.
const NAV: [IconName, string, View[], number?][] = [
  ['workspace', 'Workspace', ['workspace', 'insight']],
  ['contacts', 'Contacts', ['records', 'form']],
  ['accounts', 'Accounts', ['account']],
  ['pipeline', 'Pipeline', ['pipeline']],
  ['sequences', 'Sequences', ['sequence', 'social']],
  ['calendar', 'Calendar', ['calendar']],
  ['tasks', 'Tasks', ['tasks'], 5],
  ['message', 'Chat', ['chat']],
  ['plug', 'Integrations', ['connections']],
];

const APP_WIDTH = 960;

export function ProductView({ view, className }: { view: View; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Round the scale down so the zoomed width never lands a fraction of a
    // pixel past the box, which clipped the screen's right border.
    const fit = () =>
      el.style.setProperty('--fit', String(Math.min(1, Math.floor((el.clientWidth / APP_WIDTH) * 1000) / 1000)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const Main = VIEWS[view];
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
            {NAV.map(([icon, label, views, n]) => (
              <span key={label} className="rv-navitem" aria-current={views.includes(view) ? 'page' : undefined}>
                <Icon name={icon} size={16} />
                {label}
                {n ? <span className="rv-count rv-count--neutral">{n}</span> : null}
              </span>
            ))}
          </div>
          <div className="ws-app__main">
            <Main />
          </div>
        </div>
      </div>
    </div>
  );
}

function Head({ title, sub, tag, tone = 'brand' }: { title: string; sub: string; tag?: string; tone?: 'brand' | 'success' | 'warning' }) {
  return (
    <div className="ws-app__head">
      <div>
        <p className="ws-app__title">{title}</p>
        <p className="ws-app__sub">{sub}</p>
      </div>
      {tag && <span className={`rv-tag rv-tag--${tone} ws-app__push`}>{tag}</span>}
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

function Account() {
  const people: [string, string, string][] = [
    ['PR', 'Priya Raman', 'Procurement · decision maker'],
    ['DM', 'Daniel Moss', 'Operations · champion'],
    ['LC', 'Lena Cho', 'Finance · approver'],
  ];
  return (
    <>
      <Head title="Northwind Logistics" sub="Logistics · 240 people · Renewal in 42 days" tag="Health 64 · Watch" tone="warning" />
      <div className="ws-app__split">
        <ul className="ws-app__list">
          {people.map(([i, n, r]) => (
            <li key={n} className="rv-card ws-app__row">
              <span className="rv-avatar rv-avatar--s">{i}</span>
              <span className="ws-app__step-t"><strong>{n}</strong><br />{r}</span>
            </li>
          ))}
        </ul>
        <div className="rv-card ws-app__chart">
          <p className="ws-app__chart-t">Risk signals</p>
          <p className="ws-app__sub">No reply from procurement in 9 days</p>
          <p className="ws-app__sub">Usage down 18% this month</p>
          <p className="ws-app__sub">Proposal opened twice, not signed</p>
        </div>
      </div>
    </>
  );
}

function Form() {
  return (
    <>
      <Head title="Pricing enquiry" sub="Website form · 3 fields · Starts New enquiry follow-up" tag="Live" tone="success" />
      <div className="ws-app__split">
        <div className="rv-card ws-app__chart">
          {['Work email', 'Company', 'Team size'].map((f) => (
            <div key={f} className="ws-app__field">
              <span className="ws-app__chart-t">{f}</span>
              <span className="ws-app__input" />
            </div>
          ))}
          <span className="rv-btn rv-btn--primary rv-btn--s ws-app__btn">Send</span>
        </div>
        <ol className="ws-app__steps">
          {[
            ['contacts', 'Creates the contact'],
            ['lead-score', 'Scores the lead'],
            ['user', 'Assigns an owner'],
            ['sequences', 'Starts the follow-up'],
          ].map(([icon, t], i) => (
            <li key={t} className="rv-card ws-app__step">
              <span className="ws-app__step-n">{i + 1}</span>
              <Icon name={icon as IconName} size={16} />
              <span className="ws-app__step-t">{t}</span>
            </li>
          ))}
        </ol>
      </div>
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

function Tasks() {
  const tasks: [IconName, string, string][] = [
    ['phone', 'Call Priya at Northwind about the renewal', 'Deal at risk'],
    ['mail', 'Send the revised quote to Acme Freight', 'Proposal opened'],
    ['calendar-check', 'Prepare for the 14:00 demo with Halden', 'Meeting today'],
    ['deal', 'Move Orbit Retail to negotiation', 'Buyer replied'],
  ];
  return (
    <>
      <Head title="Today" sub="5 tasks · Ranked by what moves revenue" />
      <ol className="ws-app__steps">
        {tasks.map(([icon, t, why], i) => (
          <li key={t} className="rv-card ws-app__step">
            <span className="ws-app__step-n">{i + 1}</span>
            <Icon name={icon} size={16} />
            <span className="ws-app__step-t">{t}</span>
            <span className="rv-tag rv-tag--s">{why}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function Calendar() {
  const slots = ['09:30', '10:00', '11:30', '14:00', '15:30', '16:00'];
  return (
    <>
      <Head title="Book a 30-minute demo" sub="Booking page · Your timezone · Lands on the deal" />
      <div className="ws-app__split">
        <div className="rv-card ws-app__chart">
          <p className="ws-app__chart-t">Thursday 14 January</p>
          <div className="ws-app__slots">
            {slots.map((s) => (
              <span key={s} className={`ws-app__slot${s === '14:00' ? ' ws-app__slot--on' : ''}`}>{s}</span>
            ))}
          </div>
        </div>
        <div className="rv-card ws-app__chart">
          <p className="ws-app__chart-t">Meeting prep</p>
          <p className="ws-app__sub">Halden Group · Deal: Annual plan</p>
          <p className="ws-app__sub">Last contact: replied to the WhatsApp step</p>
          <p className="ws-app__sub">Open question: onboarding timeline</p>
        </div>
      </div>
    </>
  );
}

function Chat() {
  const msgs: [string, string, string][] = [
    ['DM', 'Daniel', 'Northwind want the quote split by depot. Can we do that before Thursday?'],
    ['AK', 'Asha', 'Yes. I’ll update the price rules and send it from the deal.'],
    ['DM', 'Daniel', 'Thanks. Linked the thread to the renewal.'],
  ];
  return (
    <>
      <Head title="# northwind-renewal" sub="Linked to Northwind Logistics · Renewal deal" />
      <ul className="ws-app__list">
        {msgs.map(([i, n, t]) => (
          <li key={t} className="ws-app__row">
            <span className="rv-avatar rv-avatar--s">{i}</span>
            <span className="ws-app__step-t"><strong>{n}</strong><br />{t}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Social() {
  const posts: [string, string, string, 'success' | 'info' | 'neutral'][] = [
    ['Mon', 'LinkedIn: How lean teams run renewals', 'Published', 'success'],
    ['Wed', 'Instagram: Customer story, Halden Group', 'Scheduled', 'info'],
    ['Fri', 'LinkedIn: Pricing questions we hear most', 'Draft', 'neutral'],
  ];
  return (
    <>
      <Head title="Social calendar" sub="This week · 3 posts · Results tracked to contacts" />
      <ol className="ws-app__steps">
        {posts.map(([d, t, s, tone]) => (
          <li key={t} className="rv-card ws-app__step">
            <span className="ws-app__step-n ws-app__step-n--w">{d}</span>
            <Icon name="social" size={16} />
            <span className="ws-app__step-t">{t}</span>
            <span className={`rv-tag rv-tag--s${tone === 'neutral' ? '' : ` rv-tag--${tone}`}`}>{s}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function Pipeline() {
  const cols: [string, [string, string, boolean?][]][] = [
    ['Qualified', [['Orbit Retail', '$18k'], ['Kestrel Labs', '$9k']]],
    ['Proposal', [['Acme Freight', '$42k'], ['Northwind', '$64k', true]]],
    ['Negotiation', [['Halden Group', '$27k']]],
  ];
  return (
    <>
      <Head title="New business" sub="Pipeline · 5 open deals · Weighted $71k" />
      <div className="ws-app__board">
        {cols.map(([stage, deals]) => (
          <div key={stage} className="ws-app__col">
            <p className="ws-app__chart-t">{stage}</p>
            {deals.map(([n, v, risk]) => (
              <div key={n} className="rv-card ws-app__deal">
                <strong>{n}</strong>
                <span className="ws-app__sub">{v}</span>
                {risk && <span className="rv-tag rv-tag--s rv-tag--warning">At risk</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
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
        <NextAction />
      </div>
    </>
  );
}

function NextAction() {
  return (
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
  );
}

function Insight() {
  const deals: [string, string, string][] = [
    ['Northwind renewal', '41', 'No reply in 9 days'],
    ['Acme Freight', '68', 'Proposal opened 3 times'],
    ['Halden Group', '77', 'Meeting booked'],
  ];
  return (
    <>
      <Head title="Deals that need attention" sub="Scored this morning · Reasons on every score" />
      <div className="ws-app__split">
        <ul className="ws-app__list">
          {deals.map(([n, s, why]) => (
            <li key={n} className="rv-card ws-app__row">
              <span className="ws-app__step-n">{s}</span>
              <span className="ws-app__step-t"><strong>{n}</strong><br />{why}</span>
            </li>
          ))}
        </ul>
        <NextAction />
      </div>
    </>
  );
}

function Connections() {
  const apps: [IconName, string, string, boolean][] = [
    ['mail', 'Gmail', '3 inboxes', true],
    ['calendar', 'Google Calendar', 'Two-way', true],
    ['sync', 'HubSpot', 'Two-way sync', true],
    ['webhook', 'Webhooks', '2 endpoints', true],
    ['agent', 'MCP server', 'Read and act', false],
  ];
  return (
    <>
      <Head title="Integrations" sub="Connected systems · Same records everywhere" />
      <ul className="ws-app__list">
        {apps.map(([icon, n, s, on]) => (
          <li key={n} className="rv-card ws-app__row">
            <Icon name={icon} size={16} />
            <span className="ws-app__step-t"><strong>{n}</strong> · {s}</span>
            <span className={`rv-tag rv-tag--s${on ? ' rv-tag--success' : ''}`}>{on ? 'Connected' : 'Not set up'}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const VIEWS: Record<View, () => ReactElement> = {
  records: Records,
  account: Account,
  form: Form,
  sequence: Sequence,
  tasks: Tasks,
  calendar: Calendar,
  chat: Chat,
  social: Social,
  pipeline: Pipeline,
  workspace: Workspace,
  insight: Insight,
  connections: Connections,
};
