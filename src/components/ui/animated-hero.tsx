import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { MoveRight, PhoneCall } from 'lucide-react'
import { Button } from './button'

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0)
  const titles = useMemo(() => ['professional', 'mobile', 'discreet', 'reliable', 'on-site'], [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0)
      } else {
        setTitleNumber(titleNumber + 1)
      }
    }, 2200)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, titles])

  return (
    <div className="animated-hero-shell">
      <div className="animated-hero-actions-top">
        <Button variant="secondary" size="sm" className="animated-chip">
          Metro Detroit mobile notary <MoveRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="animated-hero-copy">
        <h1 className="animated-hero-title">
          <span className="animated-hero-title-static">Hall Mobile Notary is</span>
          <span className="animated-word-viewport">
            {titles.map((title, index) => (
              <motion.span
                key={title}
                className="animated-word"
                initial={{ opacity: 0, y: '-100%' }}
                transition={{ type: 'spring', stiffness: 50 }}
                animate={
                  titleNumber === index
                    ? { y: 0, opacity: 1 }
                    : { y: titleNumber > index ? -120 : 120, opacity: 0 }
                }
              >
                {title}
              </motion.span>
            ))}
          </span>
        </h1>

        <p className="animated-hero-description">
          Professional mobile notarization for personal, legal, medical, and business documents, delivered with clear communication and dependable scheduling.
        </p>
      </div>

      <div className="animated-hero-actions">
        <Button size="lg" variant="outline" onClick={() => window.location.href = 'tel:+15862981223'}>
          Call now <PhoneCall className="h-4 w-4" />
        </Button>
        <Button size="lg" onClick={() => window.location.href = 'sms:+15862981223'}>
          Text to book <MoveRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export { Hero }
