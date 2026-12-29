import type { Field, Tab } from 'payload'

import { SITE_TEXT } from '@/lib/v2/siteText'
import { blockTextFields } from '@/blocks/v2/config'

// The Closing, Forms and Error pages tabs of Settings → Site settings. Every
// field is optional: an empty field shows the wording in its placeholder,
// which is what the site uses (src/lib/v2/siteText.ts).

const text = (name: string, fallback: string, label?: string, description?: string): Field => ({
  name,
  type: 'text',
  ...(label ? { label } : {}),
  admin: { placeholder: fallback, ...(description ? { description } : {}) },
})

const area = (name: string, fallback: string, label?: string, description?: string): Field => ({
  name,
  type: 'textarea',
  ...(label ? { label } : {}),
  admin: { placeholder: fallback, rows: 2, ...(description ? { description } : {}) },
})

const textList = (name: string, label: string, fallback: string[], description: string): Field => ({
  name,
  type: 'array',
  label,
  labels: { singular: 'Item', plural: 'Items' },
  admin: { description: `${description} Empty: ${fallback.join(', ')}.`, initCollapsed: true },
  fields: [{ name: 'text', type: 'text', required: true }],
})

const EMAIL_NOTE = '{email} becomes the email address.'
const TITLE_NOTE = '{title} becomes the resource title.'
const PRIVACY_NOTE = 'Followed by the privacy policy link.'

const f = SITE_TEXT.forms
const nf = SITE_TEXT.errors.notFound
const er = SITE_TEXT.errors.error

export const closingTab: Tab = {
  label: 'Closing',
  description:
    'The closing section at the end of capability, module, solution, use case and customer story pages, where the page does not set its own. Its buttons are the two buttons in Settings → Header.',
  fields: [
    {
      name: 'closing',
      type: 'group',
      label: 'Default closing',
      fields: [
        text('title', SITE_TEXT.closing.title, 'Heading'),
        area('lead', SITE_TEXT.closing.lead, 'Text'),
        textList('steps', 'Numbered steps', SITE_TEXT.closing.steps, 'The early-access steps beside the heading.'),
      ],
    },
  ],
}

export const formsTab: Tab = {
  label: 'Forms',
  description: 'Text in the contact, resource download and beta sign-up forms.',
  fields: [
    {
      name: 'formText',
      type: 'group',
      label: false,
      fields: [
        {
          name: 'labels',
          type: 'group',
          label: 'Field labels (all forms)',
          admin: { hideGutter: true },
          fields: [
            {
              type: 'row',
              fields: [
                text('name', f.labels.name, 'Name'),
                text('firstName', f.labels.firstName, 'First name'),
                text('lastName', f.labels.lastName, 'Last name'),
              ],
            },
            {
              type: 'row',
              fields: [
                text('email', f.labels.email, 'Email'),
                text('company', f.labels.company, 'Company'),
                text('team', f.labels.team, 'Team'),
              ],
            },
            {
              type: 'row',
              fields: [
                text('teamSize', f.labels.teamSize, 'Team size'),
                text('choose', f.labels.choose, 'Empty choice', 'The first option in a dropdown.'),
                text('optional', f.labels.optional, 'Optional marker'),
              ],
            },
          ],
        },
        {
          name: 'messages',
          type: 'group',
          label: 'Messages (all forms)',
          admin: { hideGutter: true },
          fields: [
            {
              type: 'row',
              fields: [
                text('nameRequired', f.messages.nameRequired, 'Name missing'),
                text('firstNameRequired', f.messages.firstNameRequired, 'First name missing'),
              ],
            },
            {
              type: 'row',
              fields: [
                text('emailRequired', f.messages.emailRequired, 'Email missing'),
                text('emailInvalid', f.messages.emailInvalid, 'Email not valid'),
              ],
            },
            {
              type: 'row',
              fields: [
                text('sending', f.messages.sending, 'Button while sending'),
                text('privacyLinkLabel', f.messages.privacyLinkLabel, 'Privacy link text'),
                text('privacyHref', f.messages.privacyHref, 'Privacy link'),
              ],
            },
          ],
        },
        {
          name: 'contact',
          type: 'group',
          label: 'Contact form',
          admin: { hideGutter: true },
          fields: [
            text('intentLegend', f.contact.intentLegend, 'Choice question'),
            {
              type: 'row',
              fields: [
                text('intentDemo', f.contact.intentDemo, 'First choice'),
                text('intentQuestion', f.contact.intentQuestion, 'Second choice'),
              ],
            },
            text('messageLabel', f.contact.messageLabel, 'Message label'),
            textList('teams', 'Team options', f.contact.teams, 'The choices under the team label.'),
            text('submit', f.contact.submit, 'Button'),
            area('error', f.contact.error, 'Sending failed', EMAIL_NOTE),
            area('privacyNote', f.contact.privacyNote, 'Privacy note', PRIVACY_NOTE),
            text('successTitle', f.contact.successTitle, 'Sent: heading'),
            area('successText', f.contact.successText, 'Sent: text'),
          ],
        },
        {
          name: 'resource',
          type: 'group',
          label: 'Resource download form',
          admin: {
            hideGutter: true,
            description: 'The heading and button come from each resource type.',
          },
          fields: [
            textList('teamSizes', 'Team size options', f.resource.teamSizes, 'The choices under the team size label.'),
            area('error', f.resource.error, 'Sending failed'),
            area('privacyNote', f.resource.privacyNote, 'Privacy note', PRIVACY_NOTE),
            text('successTitle', f.resource.successTitle, 'Sent: heading'),
            area('successFile', f.resource.successFile, 'Sent: with a download', TITLE_NOTE),
            text('openLabel', f.resource.openLabel, 'Download button'),
            area('successEmail', f.resource.successEmail, 'Sent: sent by email', TITLE_NOTE),
          ],
        },
        {
          name: 'signup',
          type: 'group',
          label: 'Beta sign-up form (/get-started)',
          admin: { hideGutter: true },
          fields: [
            {
              type: 'row',
              fields: [text('heading', f.signup.heading, 'Heading'), text('submit', f.signup.submit, 'Button')],
            },
            area('error', f.signup.error, 'Sending failed', EMAIL_NOTE),
            area('privacyNote', f.signup.privacyNote, 'Privacy note', PRIVACY_NOTE),
            text('successTitle', f.signup.successTitle, 'Sent: heading'),
            area('successText', f.signup.successText, 'Sent: text', '{email} becomes the address the visitor entered.'),
            {
              type: 'row',
              fields: [
                text('nextLabel', f.signup.nextLabel, 'Sent: link text'),
                text('nextHref', f.signup.nextHref, 'Sent: link'),
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const errorPagesTab: Tab = {
  label: 'Error pages',
  fields: [
    {
      name: 'notFound',
      type: 'group',
      label: 'Page not found (404)',
      fields: [
        text('code', nf.code, 'Label above the heading'),
        text('title', nf.title, 'Heading'),
        area('lead', nf.lead, 'Text'),
        {
          type: 'row',
          fields: [text('buttonLabel', nf.buttonLabel, 'Button'), text('buttonHref', nf.buttonHref, 'Button link')],
        },
        {
          name: 'links',
          type: 'array',
          label: 'Popular pages',
          labels: { singular: 'Page', plural: 'Pages' },
          admin: {
            description: `Empty: ${nf.links.map((l) => l.label).join(', ')}.`,
            initCollapsed: true,
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'href', type: 'text', required: true, label: 'Link' },
              ],
            },
            { name: 'text', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'errorPage',
      type: 'group',
      label: 'Something went wrong',
      admin: {
        description:
          'Shown when a page fails to load. The email is the support email in the Contact Info tab.',
      },
      fields: [
        text('eyebrow', er.eyebrow, 'Label above the heading'),
        text('title', er.title, 'Heading'),
        area('lead', er.lead, 'Text', EMAIL_NOTE),
        {
          type: 'row',
          fields: [text('retryLabel', er.retryLabel, 'Retry button'), text('homeLabel', er.homeLabel, 'Home button')],
        },
      ],
    },
  ],
}


export const diagramsTab: Tab = {
  label: 'Diagrams',
  description:
    'The revenue flow diagram on every module page. Which steps a module highlights is set on each module (Explainer and screens). Leave a field empty to use the wording shown in grey.',
  fields: [
    {
      name: 'revenueFlow',
      type: 'group',
      label: 'Revenue flow',
      fields: blockTextFields('revenueFlow'),
    },
  ],
}
