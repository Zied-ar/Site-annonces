import AnnonceList from "../components/AnnonceList";

export default function AnnoncesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="font-itim text-3xl text-gray-800 text-center mb-10">
        Toutes les annonces
      </h1>
      <AnnonceList />
    </div>
  );
}