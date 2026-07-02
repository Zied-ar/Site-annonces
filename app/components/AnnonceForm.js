"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),
  prix: yup
    .string()
    .required("Numéro de téléphone obligatoire")
    .length(8, "Le numéro doit contenir exactement 8 chiffres"),
  description: yup
    .string()
    .required("Message est obligatoire")
    .max(30, "La description ne doit pas dépasser 30 caractères"),
  image: yup.string(),
  categorie: yup.string(),
});

export default function AnnonceForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  function onSubmit(data) {
    console.log("Annonce publiée :", data);
    alert("Annonce publiée avec succès !");
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-lg shadow-md p-6 space-y-4 font-montserrat max-w-xl mx-auto"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nom de l&apos;annonce
        </label>
        <input
          {...register("nom")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Ex: iPhone 13 Pro"
        />
        {errors.nom && (
          <p className="text-secondary text-sm mt-1">{errors.nom.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image (URL)
        </label>
        <input
          {...register("image")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="https://..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Prix (numéro, 8 chiffres — selon consigne de l&apos;examen)
        </label>
        <input
          {...register("prix")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="12345678"
        />
        {errors.prix && (
          <p className="text-secondary text-sm mt-1">{errors.prix.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Description courte (30 caractères max)"
        />
        {errors.description && (
          <p className="text-secondary text-sm mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Catégorie
        </label>
        <input
          {...register("categorie")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Ex: Électronique"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium py-2.5 rounded-md transition-colors duration-300"
      >
        Publier
      </button>
    </form>
  );
}