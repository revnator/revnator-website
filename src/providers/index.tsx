import React from 'react'

import { HeaderThemeProvider } from './HeaderTheme'

// ThemeProvider is no longer mounted: it switched data-theme to dark from the
// system preference, and the v2 design is light only.
export const Providers: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return <HeaderThemeProvider>{children}</HeaderThemeProvider>
}
