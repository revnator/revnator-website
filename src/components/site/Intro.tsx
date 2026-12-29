import { ARROW, FRAME, LETTERS, VIEWBOX } from '@/design-system/logo'

// The intro: the logo builds itself, then the cover lifts away.
//   1. The R frame wipes up from its base.          0 to 200ms
//   2. The arrow climbs out of the bottom-right      100 to 400ms
//      corner along its own diagonal into place.
//   3. The letters lift in, 20ms apart.              280 to 600ms
//   4. The cover wipes upward to reveal the page.    600 to 820ms
//
// It runs once per browser session, only when the visit starts on the home
// page (other entry pages paint straight away), and never under reduced
// motion. A key press, click, touch or scroll attempt dismisses it at once.
// The page renders underneath and the sequence is CSS only, so it clears
// itself even if scripts fail. INTRO_SCRIPT runs in <head> and decides
// before first paint.
export const INTRO_SCRIPT = `document.documentElement.classList.add('js');try{var d=document.documentElement;if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('rv-intro')){d.classList.add('ws-intro');d.setAttribute('data-intro',String(Date.now()));sessionStorage.setItem('rv-intro','1');var ev=['keydown','pointerdown','wheel','touchstart'],end=function(){d.classList.remove('ws-intro');ev.forEach(function(n){removeEventListener(n,end,true)})};ev.forEach(function(n){addEventListener(n,end,{capture:true,passive:true})});setTimeout(end,1000)}}catch(e){}`

export function Intro() {
  const [w, h] = VIEWBOX.logo
  const s = VIEWBOX.symbol[0]
  return (
    <div className="ws-loader ws-field ws-field--cover" aria-hidden="true">
      <svg className="ws-loader__logo" viewBox={`0 0 ${w} ${h}`} focusable="false">
        <defs>
          <clipPath id="ws-intro-box">
            <rect width={s} height={s} />
          </clipPath>
        </defs>
        <path className="ws-loader__frame" d={FRAME} fill="var(--rv-brand-white)" fillRule="evenodd" />
        <g clipPath="url(#ws-intro-box)">
          <path
            className="ws-loader__arrow"
            d={ARROW}
            fill="var(--rv-brand-transformation)"
            fillRule="evenodd"
          />
        </g>
        {LETTERS.map((d, i) => (
          <path
            key={i}
            className="ws-loader__letter"
            d={d}
            fill="var(--rv-brand-white)"
            style={{ ['--i' as string]: i }}
          />
        ))}
      </svg>
    </div>
  )
}
