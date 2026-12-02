import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Conditions Générales de Vente",
};

export default function CGVPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24">
        <section className="max-w-[800px] mx-auto px-4 md:px-6 py-12 md:py-16 prose-invert">
          <h1 className="heading-lg mb-8">
            CONDITIONS GÉNÉRALES DE VENTE
          </h1>
          <div className="space-y-6 text-forge-silver text-sm leading-relaxed">
            <h2 className="text-forge-white text-lg font-bold mt-8">1. Objet</h2>
            <p>
              Les présentes conditions générales de vente régissent les relations
              contractuelles entre la marque ESPRIT DE FER et tout client
              effectuant un achat sur le site espritdefer.sn.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">2. Produits</h2>
            <p>
              Les produits proposés à la vente sont ceux figurant sur le site au
              jour de la consultation. Les photographies et descriptions sont
              fournies à titre indicatif et peuvent varier légèrement du produit
              réel.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">3. Prix</h2>
            <p>
              Les prix sont indiqués en Francs CFA (FCFA) toutes taxes comprises.
              ESPRIT DE FER se réserve le droit de modifier ses prix à tout
              moment. Le prix applicable est celui affiché au moment de la
              validation de la commande.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">4. Paiement</h2>
            <p>
              Le paiement s&apos;effectue par Wave, Orange Money, carte bancaire
              (Visa / Mastercard) ou paiement à la livraison (Dakar uniquement).
              Le paiement est exigible à la commande.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">5. Livraison</h2>
            <p>
              La livraison est assurée à l&apos;adresse indiquée par le client.
              Les délais sont estimatifs : Dakar 24-48h, régions 3-7 jours,
              international 7-15 jours. ESPRIT DE FER ne saurait être tenu
              responsable des retards imputables au transporteur.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">6. Retours</h2>
            <p>
              Le client dispose d&apos;un délai de 14 jours à compter de la
              réception pour retourner un produit non porté, non lavé, avec ses
              étiquettes. Les frais de retour sont à la charge du client sauf en
              cas de défaut avéré.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">7. Responsabilité</h2>
            <p>
              ESPRIT DE FER ne saurait être tenu responsable des dommages
              résultant d&apos;une utilisation non conforme des produits. La
              responsabilité est limitée au montant de la commande.
            </p>

            <h2 className="text-forge-white text-lg font-bold mt-8">8. Droit applicable</h2>
            <p>
              Les présentes CGV sont soumises au droit sénégalais. En cas de
              litige, les parties s&apos;engagent à rechercher une solution
              amiable avant toute action judiciaire.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}