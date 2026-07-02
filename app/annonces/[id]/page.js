import annonces from "../../data/annonces";
import DetailsAnnonceCard from "../../components/DetailsAnnonceCard";
import Link from "next/link";

export default async function AnnonceDetailsPage({ params }) {
  const { id } = await params;
  const annonce = annonces.find((a) => a.id === Number(id));

  if (!annonce) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="font-itim text-2xl text-gray-800">
          Annonce introuvable
        </h1>
        <Link
          href="/annonces"
          className="inline-block mt-6 text-primary font-montserrat hover:underline"
        >
          Retour aux annonces
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <DetailsAnnonceCard annonce={annonce} />

      <div className="text-center mt-8">
        <Link
          href="/annonces"
          className="text-primary font-montserrat text-sm hover:underline"
        >
          ← Retour aux annonces
        </Link>
      </div>
    </div>
  );
}