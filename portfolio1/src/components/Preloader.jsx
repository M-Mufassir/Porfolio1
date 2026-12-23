import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'

const CRITICAL_ASSETS = [
  '/images/mufassir-logo.webp',
  '/images/mufassir-cutout.webp',
  '/images/projects/software/study-universe-sl.webp',
  '/images/projects/software/m4r-constructions.webp',
  '/images/projects/software/saz-suisse.webp',
  '/images/projects/software/zahara-flora.webp',
  '/images/projects/software/bun-shop-website.webp',
  '/images/projects/software/darrine-mortier.webp',
  '/images/projects/software/isfar-anwardeen.webp',
  '/images/projects/software/travel-ready-tours.webp',
  '/images/projects/AVR-Assembly/image-1.png',
  '/images/projects/esp32-cam-car/image.png',
  '/images/projects/PID/PID-1.png',
  '/images/projects/Surveillance-System/image.png',
]

function preloadAndDecodeImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve)
      } else {
        resolve()
      }
    }
    img.onerror = resolve
    img.src = src
  })
}

/**
 * Modern Non-Blocking Background Preloader & Asset Cache Warmer:
 * - Renders behind the curtain while pre-decoding hero, logo & project thumbnails
 * - Waits for document.fonts.ready so SplitText & headlines never reflow mid-animation
 * - Uses a fast-path if already cached in sessionStorage, plus a hard safety timeout
 */
export function Preloader({ onReady }) {
  const [visible, setVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [progress, setProgress] = useState(8)
  const [stageText, setStageText] = useState('INITIALIZING CORE SYSTEMS')

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      onReady?.()
      return undefined
    }

    let cancelled = false
    const alreadyWarmed = sessionStorage.getItem('portfolio-assets-warmed') === '1'

    const totalTasks = CRITICAL_ASSETS.length + 1 // +1 for fonts
    let completed = 0

    const bumpProgress = (label) => {
      if (cancelled) return
      completed += 1
      const pct = Math.min(96, Math.round((completed / totalTasks) * 92) + 8)
      setProgress((prev) => Math.max(prev, pct))
      if (label) setStageText(label)
    }

    const warmFonts = (document.fonts ? document.fonts.ready : Promise.resolve())
      .catch(() => {})
      .finally(() => bumpProgress('TYPOGRAPHY & LAYOUT READY'))

    const warmImages = Promise.all(
      CRITICAL_ASSETS.map((src, idx) =>
        preloadAndDecodeImage(src).then(() => {
          if (idx === 1) bumpProgress('CACHING HERO & STAGE FX')
          else if (idx === 6) bumpProgress('PRE-DECODING LIVE PREVIEWS')
          else bumpProgress()
        })
      )
    )

    const minDisplayMs = alreadyWarmed ? 380 : 850
    const maxTimeoutMs = 2600

    const minDelay = new Promise((r) => window.setTimeout(r, minDisplayMs))
    const hardCap = new Promise((r) => window.setTimeout(r, maxTimeoutMs))

    Promise.race([
      Promise.all([warmFonts, warmImages, minDelay]),
      Promise.all([minDelay, hardCap]),
    ]).then(() => {
      if (cancelled) return
      sessionStorage.setItem('portfolio-assets-warmed', '1')
      setProgress(100)
      setStageText('SYSTEMS ONLINE')
      window.setTimeout(() => {
        if (!cancelled) {
          setVisible(false)
          onReady?.()
        }
      }, 240)
    })

    return () => {
      cancelled = true
    }
  }, [onReady])

  return (
    <AnimatePresence>
      {visible && (
        <Motion.div
          key="portfolio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -24,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="preloader-curtain"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio assets"
        >
          <div className="preloader-grid-bg" aria-hidden="true" />
          <div className="preloader-glow-cyan" aria-hidden="true" />
          <div className="preloader-glow-coral" aria-hidden="true" />

          <div className="preloader-center-stage">
            <Motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="preloader-brand-wrap"
            >
              <picture>
                <source srcSet="/images/mufassir-logo.webp" type="image/webp" />
                <img
                  src="/images/mufassir-logo.png"
                  alt="MUFASSIR.dev"
                  className="preloader-logo"
                />
              </picture>
              <span className="preloader-subtitle">
                EMBEDDED SYSTEMS • ROBOTICS • FULL-STACK SOFTWARE
              </span>
            </Motion.div>

            <div className="preloader-meter-block">
              <div className="preloader-meter-meta">
                <span className="preloader-stage-label">
                  <span className="preloader-pulse-dot" aria-hidden="true" />
                  {stageText}
                </span>
                <span className="preloader-pct-num">{progress}%</span>
              </div>

              <div className="preloader-bar-track" aria-hidden="true">
                <Motion.div
                  className="preloader-bar-fill"
                  initial={{ width: '8%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  )
}
