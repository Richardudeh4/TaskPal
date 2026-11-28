import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { FAQ } from '../sections/FAQ'
import { Features } from '../sections/Features'
import { FinalCTA } from '../sections/FinalCTA'
import { Hero } from '../sections/Hero'
import { HowItWorks } from '../sections/HowItWorks'
import { Pricing } from '../sections/Pricing'
import { Privacy } from '../sections/Privacy'
import { SafetyNet } from '../sections/SafetyNet'
import { scrollToTarget } from '../lib/lenis'

export function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => scrollToTarget(hash, true), 60)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <SafetyNet />
      <Privacy />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  )
}
