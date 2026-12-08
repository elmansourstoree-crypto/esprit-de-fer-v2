import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import CollectionsShowcase from "@/components/CollectionsShowcase";
import ManifestSection from "@/components/ManifestSection";
import ReviewsSection from "@/components/ReviewsSection";
import LookbookSection from "@/components/LookbookSection";
import NewsletterSection from "@/components/NewsletterSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import CartDrawer from "@/components/CartDrawer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <FeaturedProducts />
        <CollectionsShowcase />
        <LookbookSection />
        <ManifestSection />
        <ReviewsSection />
        <NewsletterSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}