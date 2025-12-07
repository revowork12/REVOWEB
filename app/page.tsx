import Hero from '@/components/Hero';
import Challenges from '@/components/Challenges';
import Solution from '@/components/Solution';
import Benefits from '@/components/Benefits';
import Results from '@/components/Results';
import Pricing from '@/components/Pricing';
import CallToAction from '@/components/CallToAction';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Challenges />
      <Solution />
      <Benefits />
      <Results />
      <Pricing />
      <CallToAction />
    </main>
  );
}
