import { useEffect, useRef } from 'react'
import './snowfall.scss'
import { attachSnow } from '../../utils/snow-webgl'

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const cleanup = attachSnow(canvas)

    return () => cleanup?.()
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="snowfall"
      aria-hidden="true"
    />
  )
}
