import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-itim text-3xl text-gray-800 text-center mb-10">
        Contactez-nous
      </h1>

      <div className="grid sm:grid-cols-2 gap-8">
        <ContactForm />

        <div className="bg-white rounded-lg shadow-md p-6 font-montserrat text-sm text-gray-600 space-y-4">
          <div>
            <p className="font-semibold text-gray-800">Adresse</p>
            <p>15 Avenue Habib Bourguiba, Tunis, Tunisie</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Téléphone</p>
            <p>+216 71 234 567</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Email</p>
            <p>contact@ballouchi.tn</p>
          </div>
        </div>
      </div>
    </div>
  );
}