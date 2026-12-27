// The deck's "two kinds of intelligence" diagram (slide 6): two overlapping
// squares, Subjective and Objective, whose overlap is Revenue. Built as a CSS
// grid so the text reflows instead of scaling. The outlines are decoration
// ([data-art]): they slide together once when scrolled into view, and the
// overlap deepens to brand green. The text never moves or hides.
export function TwoIntelligences() {
  return (
    <figure className="ws-twin" data-art="">
      <span className="ws-twin__box ws-twin__box--a" aria-hidden="true" />
      <span className="ws-twin__box ws-twin__box--b" aria-hidden="true" />
      <div className="ws-twin__kind ws-twin__kind--a">
        <h3 className="ws-twin__name">Subjective</h3>
        <p className="ws-small">Human. Instinct, experience, memory, emotion and context.</p>
      </div>
      <p className="ws-twin__overlap">Revenue</p>
      <div className="ws-twin__kind ws-twin__kind--b">
        <h3 className="ws-twin__name">Objective</h3>
        <p className="ws-small">Synthetic. Data, patterns, speed and scale.</p>
      </div>
    </figure>
  );
}
