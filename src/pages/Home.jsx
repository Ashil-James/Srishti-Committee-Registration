import PageTransition from '../components/common/PageTransition';
import Hero from '../components/home/Hero';
import FeaturedCommittees from '../components/home/FeaturedCommittees';
import FAQPreview from '../components/home/FAQPreview';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <FeaturedCommittees />
      <FAQPreview />
    </PageTransition>
  );
}
