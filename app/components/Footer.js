import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-montserrat text-sm text-gray-300">
          BALLOUCHI © 2025
        </p>
        <Link
          href="/contact"
          className="font-montserrat text-sm text-primary hover:text-white transition-colors duration-300"
        >
          Contactez-nous
        </Link>
      </div>
    </footer>
  );
}