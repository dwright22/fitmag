import Navigation from "@/components/Navigation";
import CollectionHero from "@/components/CollectionHero";
import CollectionContent from "@/components/CollectionContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "The Collection | ARCVS",
  description: "Timepieces, straps, and the craft of wearing well.",
};

export default function CollectionPage() {
  return (
    <main>
      <Navigation />
      <CollectionHero />
      <CollectionContent />
      <Footer />
    </main>
  );
}
