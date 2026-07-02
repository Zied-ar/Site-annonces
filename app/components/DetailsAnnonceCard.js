"use client";

export default function DetailsAnnonceCard({ annonce }) {
  function handleCommander() {
    alert("Commande confirmée");
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-3xl mx-auto">
      <img
        src={annonce.image}
        alt={annonce.nom}
        className="w-full h-80 object-cover"
      />

      <div className="p-8">
        <span className="inline-block bg-secondary text-white text-xs font-montserrat font-semibold px-3 py-1 rounded-full mb-3">
          {annonce.categorie}
        </span>

        <h1 className="font-itim text-3xl text-gray-800">{annonce.nom}</h1>

        <p className="font-montserrat text-2xl font-bold text-primary mt-3">
          {annonce.prix} DT
        </p>

        <p className="font-montserrat text-gray-600 mt-4 leading-relaxed">
          {annonce.description}
        </p>

        <button
          onClick={handleCommander}
          className="mt-8 bg-primary hover:bg-primary/90 text-white font-montserrat font-medium px-8 py-3 rounded-md transition-colors duration-300"
        >
          Commander
        </button>
      </div>
    </div>
  );
}