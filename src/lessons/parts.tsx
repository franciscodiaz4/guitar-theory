import type { ReactNode } from 'react'

export const Demo = ({ children }: { children: ReactNode }) => <div className="demo">{children}</div>
export const TryIt = ({ children }: { children: ReactNode }) => (
  <aside className="try"><h3>Try it on guitar</h3><p>{children}</p></aside>
)
