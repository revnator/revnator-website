'use client'
import { Highlight, themes } from 'prism-react-renderer'
import React from 'react'
import { CopyButton } from './CopyButton'

type Props = {
  code: string
  language?: string
}

// Light code surface on the sunken Stone neutral, matching `.ws-prose pre`.
// The GitHub light theme keeps token colours above 4.5:1 on that surface.
export const Code: React.FC<Props> = ({ code, language = '' }) => {
  if (!code) return null

  return (
    <Highlight code={code} language={language} theme={themes.github}>
      {({ getLineProps, getTokenProps, tokens }) => (
        <div className="ws-code">
          <CopyButton code={code} />
          <pre className="ws-code__pre">
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ className: 'ws-code__line', line })}>
                <span className="ws-code__n" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        </div>
      )}
    </Highlight>
  )
}
