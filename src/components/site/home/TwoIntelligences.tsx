import { BLOCK_TEXT, type BlockText } from '@/lib/v2/blockText'

// The deck's "two kinds of intelligence" diagram (slide 6): two overlapping
// squares, Subjective and Objective, whose overlap is Revenue. Built as a CSS
// grid so the text reflows instead of scaling. The outlines are decoration
// ([data-art]): they slide together once when scrolled into view, and the
// overlap deepens to brand green. The text never moves or hides.
// The words come from the Statement block's "Diagram text" group.
export function TwoIntelligences({ text = BLOCK_TEXT.twin }: { text?: BlockText['twin'] }) {
  return (
    <figure className="ws-twin" data-art="">
      <span className="ws-twin__box ws-twin__box--a" aria-hidden="true" />
      <span className="ws-twin__box ws-twin__box--b" aria-hidden="true" />
      <div className="ws-twin__kind ws-twin__kind--a">
        <h3 className="ws-twin__name">{text.subjective}</h3>
        <p className="ws-small">{text.subjectiveText}</p>
      </div>
      <p className="ws-twin__overlap">{text.overlap}</p>
      <div className="ws-twin__kind ws-twin__kind--b">
        <h3 className="ws-twin__name">{text.objective}</h3>
        <p className="ws-small">{text.objectiveText}</p>
      </div>
    </figure>
  )
}
