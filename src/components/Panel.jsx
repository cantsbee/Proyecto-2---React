import { memo } from 'react'

function PanelComponent({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export const Panel = memo(PanelComponent)
