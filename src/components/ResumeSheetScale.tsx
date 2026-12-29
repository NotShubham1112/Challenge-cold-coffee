import { useEffect, useRef, useState, type ReactNode } from 'react'

const SHEET_WIDTH = 794

/**
 * Scales the A4 preview sheet to fit the preview stage without changing its
 * document dimensions. On narrow mobile screens the sheet keeps its true size
 * and scrolls inside the stage so the text stays readable.
 */
export default function ResumeSheetScale({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState<number | undefined>(undefined)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const update = () => {
      const available = outer.clientWidth
      const next = available < 480 ? 1 : Math.min(1, available / SHEET_WIDTH)
      setScale(next)
      setHeight(inner.offsetHeight * next)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(outer)
    observer.observe(inner)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div ref={outerRef} className="resume-scaler" style={{ height }}>
      <div ref={innerRef} className="resume-scaler-inner" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
