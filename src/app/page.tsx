import Hero from '@/components/Hero'
import MissionSection from '@/components/MissionSection'
import TogetherWeCan from '@/components/TogetherWeCan'
import FeaturedMerch from '@/components/FeaturedMerch'
import NewsletterSignup from '@/components/NewsletterSignup'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionSection />
      <TogetherWeCan />
      <FeaturedMerch />
      <NewsletterSignup />
    </>
  )
}
