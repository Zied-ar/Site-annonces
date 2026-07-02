import Link from "next/link";

export default function AnnonceCard({ annonce }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={annonce.image}
          alt={annonce.nom}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-3 right-3 bg-secondary text-white text-xs font-montserrat font-semibold px-2.5 py-1 rounded-full">
          {annonce.categorie}
        </span>
      </div>

      <div className="p-5 text-center">
        <h3 className="font-itim text-xl text-gray-800">{annonce.nom}</h3>
        <p className="font-montserrat text-sm text-gray-500 mt-2 line-clamp-2">
          {annonce.description}
        </p>
        <p className="font-montserrat font-bold text-primary mt-3">
          {annonce.prix} DT
        </p>

        <Link
          href={`/annonces/${annonce.id}`}
          className="inline-block mt-4 bg-primary hover:bg-primary/90 text-white font-montserrat text-sm font-medium px-5 py-2 rounded-md transition-colors duration-300"
        >
          VOIR PLUS
        </Link>
      </div>
    </div>
  );
}