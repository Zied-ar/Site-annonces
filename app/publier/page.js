import AnnonceForm from "../components/AnnonceForm";

export default function PublierPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-itim text-3xl text-gray-800 text-center mb-10">
        Publier une annonce
      </h1>
      <AnnonceForm />
    </div>
  );
}