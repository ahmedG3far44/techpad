
import SEO from "../components/SEO";
import FeaturedProducts from "../components/landing/FeaturedProducts";
import StoreExperience from "../components/landing/Testimonials";
import Footer from "../components/landing/Footer";
import Header from "../components/landing/Header";
import Hero from "../components/landing/Hero";

function Home() {
  return (
    <div className="landing-shell flex min-h-[100dvh] flex-col bg-surface-50 text-surface-900">
      <SEO title="Home" description="Premium PC accessories and tech peripherals. Shop keyboards, mice, headsets, monitors, and more." />
      <Header />
      <main id="main-content" className="overflow-hidden">
        <Hero />
        <FeaturedProducts />
        <StoreExperience />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
