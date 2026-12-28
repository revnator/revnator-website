import { SignupForm } from '@/components/site/forms/SignupForm'
import { getSiteEmails, getSiteText } from '@/lib/v2/site'

// Early-access sign-up. The form text comes from Settings → Site settings →
// Forms; the copy beside it moves to a page in Pages in a later step.
export default async function GetStartedPage() {
  const [{ forms }, emails] = await Promise.all([getSiteText(), getSiteEmails()])
  return (
    <div className="ws-section">
      <div className="ws-wrap ws-split">
        <div className="ws-head">
          <p className="ws-eyebrow">Early access</p>
          <h1 className="ws-h1">Sign up for the beta</h1>
          <p className="ws-lead">
            Revnator is in early access. We bring on new teams every week, set up the workspace with you, and email
            your login when it is ready.
          </p>
          <ol className="ws-contact__steps">
            <li>
              <span>1</span>Sign up with your work email
            </li>
            <li>
              <span>2</span>A 30-minute call to map your revenue process
            </li>
            <li>
              <span>3</span>Your workspace, set up with your own data
            </li>
          </ol>
        </div>
        <div className="ws-contact__form">
          <SignupForm text={forms} salesEmail={emails.contact} />
        </div>
      </div>
    </div>
  )
}
