import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Politique de Confidentialité",
};

export default function ConfidentialitePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24">
        <section className="max-w-[800px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="heading-lg mb-8">POLITIQUE DE CONFIDENTIALITÉ</h1>
          <div className="space-y-6 text-forge-silver text-sm leading-relaxed">
            <h2 className="text-forge-white text-lg font-bold mt-8">
              1. Collecte des données
            </h2>
            <p>
              Nous collectons les informations que tu nous fournies
              volontairement : nom, email, téléphone, adresse de livraison, et
              données de paiement (gérées par nos prestataires sécurisés).
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">
              2. Utilisation
            </h2>
            <p>
              Tes données sont utilisées uniquement pour le traitement de tes
              commandes, la communication liée à tes achats, et (avec ton accord)
              l&apos;envoi de nos newsletters.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">
              3. Protection
            </h2>
            <p>
              Nous mettons en œuvre des mesures de sécurité appropriées pour
              protéger tes données. Les paiements sont traités par des
              agrégateurs certifiés PCI-DSS.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">
              4. Tes droits
            </h2>
            <p>
              Tu peux à tout moment demander l&apos;accès, la rectification ou
              la suppression de tes données personnelles en nous contactant à
              contact@espritdefer.sn.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">
              5. Cookies
            </h2>
            <p>
              Nous utilisons des cookies essentiels au fonctionnement du site.
              Aucun cookie publicitaire tiers n&apos;est utilisé sans ton
              consentement explicite.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}