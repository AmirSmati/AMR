import { Hero } from "@/components/home/Hero"
import { FounderProof } from "@/components/home/FounderProof"
import { ServicesWithPricing } from "@/components/home/ServicesWithPricing"
import { JourneyTimeline } from "@/components/home/JourneyTimeline"
import { WhyGermany } from "@/components/home/WhyGermany"
import { SoftCTA } from "@/components/home/SoftCTA"

export default function HomePage() {
  return (
    <>
      <Hero />
      <FounderProof />
      <ServicesWithPricing />
      <JourneyTimeline />
      <WhyGermany />
      <SoftCTA />
    </>
  )
}