import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Bannière */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative max-w-4xl mx-auto px-6 py-28 text-center">
          <h2 className="font-itim text-4xl sm:text-5xl text-white leading-tight">
            Trouvez ce que vous cherchez, <br /> près de chez vous
          </h2>
          <p className="font-montserrat text-white/85 mt-4 text-lg max-w-xl mx-auto">
            Des milliers d&apos;annonces vérifiées : électronique, immobilier,
            véhicules et plus encore.
          </p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Link
              href="/annonces"
              className="bg-primary hover:bg-primary/90 text-white font-montserrat font-medium px-6 py-3 rounded-md transition-colors duration-300"
            >
              Annonces
            </Link>
            <Link
              href="/publier"
              className="bg-secondary hover:bg-secondary/90 text-white font-montserrat font-medium px-6 py-3 rounded-md transition-colors duration-300"
            >
              Publier
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}