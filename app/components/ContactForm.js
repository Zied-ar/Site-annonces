"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),
  email: yup
    .string()
    .email("Email invalide")
    .required("Email obligatoire"),
  telephone: yup
    .string()
    .required("Numéro de téléphone obligatoire")
    .length(8, "Le numéro doit contenir exactement 8 chiffres"),
  message: yup
    .string()
    .required("Message est obligatoire")
    .max(30, "Le message ne doit pas dépasser 30 caractères"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  function onSubmit(data) {
    console.log("Formulaire envoyé :", data);
    alert("Message envoyé avec succès !");
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-lg shadow-md p-6 space-y-4 font-montserrat"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nom
        </label>
        <input
          {...register("name")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Votre nom"
        />
        {errors.name && (
          <p className="text-secondary text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          {...register("email")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="votre@email.com"
        />
        {errors.email && (
          <p className="text-secondary text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Téléphone
        </label>
        <input
          {...register("telephone")}
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="12345678"
        />
        {errors.telephone && (
          <p className="text-secondary text-sm mt-1">
            {errors.telephone.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          {...register("message")}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Votre message"
        />
        {errors.message && (
          <p className="text-secondary text-sm mt-1">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2.5 rounded-md transition-colors duration-300"
      >
        Envoyer
      </button>
    </form>
  );
}